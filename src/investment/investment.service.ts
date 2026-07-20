import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import {
  CreateBulkInvestmentDto,
  UpdateBulkInvestmentDto,
  DeleteMineDto,
  DeleteCostItemDto,
} from './dto/investment.dto';

@Injectable()
export class InvestmentService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * 1. BULK CREATE
   */
  async createBulkInvestment(dto: CreateBulkInvestmentDto) {
    const { v4: uuidv4 } = await import('uuid');
    const existingMine = await this.prisma.mine.findFirst({
      where: { name: dto.mine_name },
    });

    if (existingMine) {
      return {
        success: false,
        statusCode: 409,
        error: 'Conflict',
        message: `A mine profile with the name "${dto.mine_name}" already exists.`,
      };
    }

    try {
      return await this.prisma.$transaction(async (tx) => {
        const recordsCreated: any[] = [];
        let duplicateFoundMsg: string | null = null;

        const mine = await tx.mine.create({
          data: {
            name: dto.mine_name,
            type: 'UG',
            location: 'Default',
          },
        });

        const targetedMineId = mine.mine_id;

        for (const group of dto.entities) {
          if (duplicateFoundMsg) break;

          let entity;

          if (group.entity_id) {
            entity = await tx.entityMaster.findFirst({
              where: {
                entity_master_id: group.entity_id,
                mine_id: targetedMineId,
              },
            });
          }

          if (!entity) {
            entity = await tx.entityMaster.findFirst({
              where: {
                entity_name: group.entity_name,
                mine_id: targetedMineId,
              },
            });
          }

          if (!entity) {
            entity = await tx.entityMaster.create({
              data: {
                entity_name: group.entity_name,
                mine_id: targetedMineId,
              },
            });
          }

          const sheet = await tx.functionMaster.upsert({
            where: { function_master_id: dto.function_master_id },
            update: { function_name: dto.function_name },
            create: {
              function_master_id: dto.function_master_id,
              function_name: dto.function_name,
            },
          });

          await tx.entityFunction.upsert({
            where: {
              entity_id_function_master_id: {
                entity_id: entity.entity_master_id,
                function_master_id: sheet.function_master_id,
              },
            },
            update: {},
            create: {
              entity_id: entity.entity_master_id,
              function_master_id: sheet.function_master_id,
            },
          });

          const entityId = entity.entity_master_id;

          for (const item of group.costItems) {
            const duplicateCostItem = await tx.costItem.findFirst({
              where: {
                name: item.name,
                mine_id: targetedMineId,
              },
            });

            if (duplicateCostItem) {
              duplicateFoundMsg = `The cost item row named "${item.name}" already exists under this mine setup.`;
              break;
            }

            const costItem = await tx.costItem.create({
              data: {
                name: item.name,
                mine_id: targetedMineId,
                entity_id: entityId,
                function_master_id: sheet.function_master_id,
              },
            });

            for (const input of item.inputs) {
              let node = await tx.calculationNode.findFirst({
                where: {
                  name: input.node_name,
                  cost_item_id: costItem.cost_item_id,
                },
              });

              if (!node) {
                node = await tx.calculationNode.create({
                  data: {
                    node_id: uuidv4(),
                    name: input.node_name,
                    node_type: 'INPUT',
                    cost_item_id: costItem.cost_item_id,
                  },
                });
              }

              await tx.calculationInput.create({
                data: {
                  cost_item_id: costItem.cost_item_id,
                  node_id: node.node_id,
                  input_value: input.value,
                },
              });
            }

            let amountNode = await tx.calculationNode.findFirst({
              where: {
                name: 'Amount',
                cost_item_id: costItem.cost_item_id,
              },
            });

            if (!amountNode) {
              amountNode = await tx.calculationNode.create({
                data: {
                  node_id: uuidv4(),
                  name: 'Amount',
                  node_type: 'CALCULATED',
                  cost_item_id: costItem.cost_item_id,
                },
              });
            }

            await tx.phaseFormula.create({
              data: {
                year: null,
                dsl_expression: 'Qrts * Unit Cost',
                percentage: null,
                version: null,
                CostItem: {
                  connect: { cost_item_id: costItem.cost_item_id },
                },
                CalculationNode: {
                  connect: { node_id: amountNode.node_id },
                },
              },
            });

            await tx.calculationResult.create({
              data: {
                id: uuidv4(),
                cost_item_id: costItem.cost_item_id,
                node_id: amountNode.node_id,
                result_value: item.amount_value,
                phase_master_id: null,
                type: 'calculated',
              },
            });

            for (const phase of item.phasing) {
              let phaseMaster = await tx.phaseMaster.findFirst({
                where: { phase_name: phase.phase_name },
              });

              if (!phaseMaster) {
                phaseMaster = await tx.phaseMaster.create({
                  data: { phase_name: phase.phase_name },
                });
              }

              if (phase.calculation_mode === 'calculated') {
                await tx.phaseFormula.create({
                  data: {
                    year: null,
                    dsl_expression: 'Amount * percentage',
                    percentage: phase.percentage || null,
                    version: null,
                    CostItem: {
                      connect: {
                        cost_item_id: costItem.cost_item_id,
                      },
                    },
                    CalculationNode: {
                      connect: {
                        node_id: amountNode.node_id,
                      },
                    },
                    PhaseMaster: {
                      connect: {
                        phase_master_id: phaseMaster.phase_master_id,
                      },
                    },
                  },
                });
              }

              await tx.calculationResult.create({
                data: {
                  id: uuidv4(),
                  cost_item_id: costItem.cost_item_id,
                  node_id: amountNode.node_id,
                  result_value: phase.value,
                  phase_master_id: phaseMaster.phase_master_id,
                  type: phase.calculation_mode,
                },
              });
            }
            recordsCreated.push(costItem);
          }
        }

        if (duplicateFoundMsg) {
          return {
            success: false,
            statusCode: 409,
            error: 'Conflict',
            message: duplicateFoundMsg,
          };
        }

        return {
          success: true,
          statusCode: 201,
          message: `Successfully created mine matrix setup with ${recordsCreated.length} cost rows.`,
          count: recordsCreated.length,
          data: recordsCreated,
        };
      });
    } catch (dbError: any) {
      console.error('Create error:', dbError);
      return {
        success: false,
        statusCode: 500,
        error: 'Internal Server Error',
        message: `Database write operation failed: ${dbError.message || 'Transaction aborted.'}`,
      };
    }
  }

  /**
   * 2. BULK UPDATE
   */
  async updateBulkInvestment(dto: UpdateBulkInvestmentDto) {
    const { v4: uuidv4 } = await import('uuid');
    const targetMine = await this.prisma.mine.findFirst({
      where: { mine_id: dto.mine_id },
    });

    if (!targetMine) {
      return {
        success: false,
        statusCode: 404,
        error: 'Not Found',
        message: `Target mine with ID "${dto.mine_id}" could not be found.`,
      };
    }

    if (targetMine.name !== dto.mine_name) {
      const nameConflict = await this.prisma.mine.findFirst({
        where: { name: dto.mine_name },
      });
      if (nameConflict) {
        return {
          success: false,
          statusCode: 409,
          error: 'Conflict',
          message: `The name "${dto.mine_name}" is already taken by another mine profile.`,
        };
      }
    }

    try {
      return await this.prisma.$transaction(async (tx) => {
        const recordsUpdated: any[] = [];
        let duplicateFoundMsg: string | null = null;
        const targetedId = targetMine.mine_id;

        const mine = await tx.mine.update({
          where: { mine_id: targetedId },
          data: { name: dto.mine_name },
        });

        if (!dto.entities || dto.entities.length === 0) {
          await tx.costItem.deleteMany({
            where: { mine_id: targetedId },
          });

          return {
            success: true,
            statusCode: 200,
            message: `Mine name updated successfully to "${dto.mine_name}" and all cost items removed.`,
            count: 0,
          };
        }

        const existingCostItems = await tx.costItem.findMany({
          where: { mine_id: targetedId },
          select: { cost_item_id: true },
        });

        const payloadCostItemIds = dto.entities
          .flatMap((group) => group.costItems)
          .map((item) => item.id)
          .filter((id) => id !== undefined && id !== null);

        const idsToDelete = existingCostItems
          .map((item) => item.cost_item_id)
          .filter((id) => !payloadCostItemIds.includes(id));

        if (idsToDelete.length > 0) {
          await tx.costItem.deleteMany({
            where: {
              cost_item_id: { in: idsToDelete },
            },
          });
        }

        for (const group of dto.entities) {
          if (duplicateFoundMsg) break;

          let entity;

          if (group.entity_id) {
            entity = await tx.entityMaster.findFirst({
              where: {
                entity_master_id: group.entity_id,
                mine_id: targetedId,
              },
            });
          }

          if (!entity) {
            entity = await tx.entityMaster.findFirst({
              where: {
                entity_name: group.entity_name,
                mine_id: targetedId,
              },
            });
          }

          if (!entity) {
            entity = await tx.entityMaster.create({
              data: {
                entity_name: group.entity_name,
                mine_id: targetedId,
              },
            });
          }

          const sheet = await tx.functionMaster.upsert({
            where: { function_master_id: dto.function_master_id },
            update: { function_name: dto.function_name },
            create: {
              function_master_id: dto.function_master_id,
              function_name: dto.function_name,
            },
          });

          await tx.entityFunction.upsert({
            where: {
              entity_id_function_master_id: {
                entity_id: entity.entity_master_id,
                function_master_id: sheet.function_master_id,
              },
            },
            update: {},
            create: {
              entity_id: entity.entity_master_id,
              function_master_id: sheet.function_master_id,
            },
          });

          const entityId = entity.entity_master_id;

          for (const item of group.costItems) {
            let costItem;

            const existingCostItem = await tx.costItem.findFirst({
              where: {
                name: item.name,
                mine_id: targetedId,
              },
            });

            if (item.id) {
              const recordExists = await tx.costItem.findFirst({
                where: { cost_item_id: item.id },
              });

              if (recordExists) {
                costItem = await tx.costItem.update({
                  where: { cost_item_id: item.id },
                  data: {
                    name: item.name,
                    entity_id: entityId,
                    function_master_id: sheet.function_master_id,
                  },
                });
              } else {
                costItem = await tx.costItem.create({
                  data: {
                    cost_item_id: item.id,
                    name: item.name,
                    mine_id: targetedId,
                    entity_id: entityId,
                    function_master_id: sheet.function_master_id,
                  },
                });
              }
            } else {
              if (existingCostItem) {
                costItem = await tx.costItem.update({
                  where: { cost_item_id: existingCostItem.cost_item_id },
                  data: {
                    name: item.name,
                    entity_id: entityId,
                    function_master_id: sheet.function_master_id,
                  },
                });
              } else {
                costItem = await tx.costItem.create({
                  data: {
                    cost_item_id: uuidv4(),
                    name: item.name,
                    mine_id: targetedId,
                    entity_id: entityId,
                    function_master_id: sheet.function_master_id,
                  },
                });
              }
            }

            await tx.calculationInput.deleteMany({
              where: { cost_item_id: costItem.cost_item_id },
            });
            await tx.calculationResult.deleteMany({
              where: { cost_item_id: costItem.cost_item_id },
            });
            await tx.calculationNode.deleteMany({
              where: { cost_item_id: costItem.cost_item_id },
            });
            await tx.phaseFormula.deleteMany({
              where: { cost_item_id: costItem.cost_item_id },
            });

            for (const input of item.inputs) {
              let node = await tx.calculationNode.findFirst({
                where: {
                  name: input.node_name,
                  cost_item_id: costItem.cost_item_id,
                },
              });

              if (!node) {
                node = await tx.calculationNode.create({
                  data: {
                    node_id: uuidv4(),
                    name: input.node_name,
                    node_type: 'INPUT',
                    cost_item_id: costItem.cost_item_id,
                  },
                });
              }

              await tx.calculationInput.create({
                data: {
                  cost_item_id: costItem.cost_item_id,
                  node_id: node.node_id,
                  input_value: input.value,
                },
              });
            }

            let amountNode = await tx.calculationNode.findFirst({
              where: {
                name: 'Amount',
                cost_item_id: costItem.cost_item_id,
              },
            });

            if (!amountNode) {
              amountNode = await tx.calculationNode.create({
                data: {
                  node_id: uuidv4(),
                  name: 'Amount',
                  node_type: 'CALCULATED',
                  cost_item_id: costItem.cost_item_id,
                },
              });
            }

            await tx.phaseFormula.create({
              data: {
                year: null,
                dsl_expression: 'Qrts * Unit Cost',
                percentage: null,
                version: null,
                CostItem: {
                  connect: {
                    cost_item_id: costItem.cost_item_id,
                  },
                },
                CalculationNode: {
                  connect: {
                    node_id: amountNode.node_id,
                  },
                },
              },
            });

            await tx.calculationResult.create({
              data: {
                id: uuidv4(),
                cost_item_id: costItem.cost_item_id,
                node_id: amountNode.node_id,
                result_value: item.amount_value,
                phase_master_id: null,
                type: 'calculated',
              },
            });

            for (const phase of item.phasing) {
              let phaseMaster = await tx.phaseMaster.findFirst({
                where: { phase_name: phase.phase_name },
              });

              if (!phaseMaster) {
                phaseMaster = await tx.phaseMaster.create({
                  data: { phase_name: phase.phase_name },
                });
              }

              if (phase.calculation_mode === 'calculated') {
                await tx.phaseFormula.create({
                  data: {
                    year: null,
                    dsl_expression: 'Amount * percentage',
                    percentage: phase.percentage || null,
                    version: null,
                    CostItem: {
                      connect: {
                        cost_item_id: costItem.cost_item_id,
                      },
                    },
                    CalculationNode: {
                      connect: {
                        node_id: amountNode.node_id,
                      },
                    },
                    PhaseMaster: {
                      connect: {
                        phase_master_id: phaseMaster.phase_master_id,
                      },
                    },
                  },
                });
              }

              await tx.calculationResult.create({
                data: {
                  id: uuidv4(),
                  cost_item_id: costItem.cost_item_id,
                  node_id: amountNode.node_id,
                  result_value: phase.value,
                  phase_master_id: phaseMaster.phase_master_id,
                  type: phase.calculation_mode,
                },
              });
            }
            recordsUpdated.push(costItem);
          }
        }

        if (duplicateFoundMsg) {
          return {
            success: false,
            statusCode: 409,
            error: 'Conflict',
            message: duplicateFoundMsg,
          };
        }

        return {
          success: true,
          statusCode: 200,
          message: `Successfully synchronized updates across ${recordsUpdated.length} matrix elements.`,
          count: recordsUpdated.length,
          data: recordsUpdated,
        };
      });
    } catch (updateError: any) {
      console.error('Update error:', updateError);
      return {
        success: false,
        statusCode: 500,
        error: 'Internal Server Error',
        message: `Matrix update failed: ${updateError.message || 'Transaction aborted.'}`,
      };
    }
  }

  /**
   * 3. GET ALL PHASES
   */
  async getPhaseList() {
    try {
      const phases = await this.prisma.phaseMaster.findMany({
        select: {
          phase_name: true,
        },
        orderBy: {
          phase_name: 'asc',
        },
      });

      return {
        success: true,
        statusCode: 200,
        data: phases.map((p) => p.phase_name),
      };
    } catch (error: any) {
      console.error('Failed to fetch phase master list:', error);
      return {
        success: false,
        statusCode: 500,
        error: 'Internal Server Error',
        message: `Failed to retrieve phases: ${error.message || 'Unknown database issue.'}`,
      };
    }
  }

  /**
   * 4. DELETE MINE
   */
  async deleteMine(dto: DeleteMineDto) {
    try {
      const existingMine = await this.prisma.mine.findFirst({
        where: { mine_id: dto.mine_id },
        include: {
          costItems: {
            include: {
              CalculationInput: true,
              CalculationResult: true,
              CalculationNode: true,
            },
          },
          operationalYears: true,
          entities: {
            include: {
              entity_functions: true,
            },
          },
        },
      });

      if (!existingMine) {
        return {
          success: false,
          statusCode: 404,
          error: 'Not Found',
          message: `Mine with ID "${dto.mine_id}" not found.`,
        };
      }

      let totalInputs = 0;
      let totalResults = 0;
      let totalNodes = 0;
      let totalEntityFunctions = 0;
      const costItemCount = existingMine.costItems.length;
      const entityCount = existingMine.entities?.length || 0;

      existingMine.entities?.forEach((entity) => {
        totalEntityFunctions += entity.entity_functions?.length || 0;
      });

      existingMine.costItems.forEach((item) => {
        totalInputs += item.CalculationInput?.length || 0;
        totalResults += item.CalculationResult?.length || 0;
        totalNodes += item.CalculationNode?.length || 0;
      });

      await this.prisma.$transaction(async (tx) => {
        for (const costItem of existingMine.costItems) {
          await tx.calculationInput.deleteMany({
            where: { cost_item_id: costItem.cost_item_id },
          });
          await tx.calculationResult.deleteMany({
            where: { cost_item_id: costItem.cost_item_id },
          });
          await tx.calculationDependency.deleteMany({
            where: { cost_item_id: costItem.cost_item_id },
          });
          await tx.phaseFormula.deleteMany({
            where: { cost_item_id: costItem.cost_item_id },
          });
          await tx.calculationNode.deleteMany({
            where: { cost_item_id: costItem.cost_item_id },
          });
        }

        await tx.costItem.deleteMany({
          where: { mine_id: dto.mine_id },
        });

        const entityIds =
          existingMine.entities?.map((e) => e.entity_master_id) || [];

        if (entityIds.length > 0) {
          await tx.entityFunction.deleteMany({
            where: {
              entity_id: { in: entityIds },
            },
          });
        }

        await tx.entityMaster.deleteMany({
          where: { mine_id: dto.mine_id },
        });

        await tx.mineOperationalYear.deleteMany({
          where: { mineId: dto.mine_id },
        });

        await tx.mine.delete({
          where: { mine_id: dto.mine_id },
        });
      });

      return {
        success: true,
        statusCode: 200,
        message: `Mine "${existingMine.name}" deleted successfully.`,
        data: {
          mine_id: dto.mine_id,
          mine_name: existingMine.name,
          deleted_records: {
            cost_items: costItemCount,
            entities: entityCount,
            entity_functions: totalEntityFunctions,
            calculation_inputs: totalInputs,
            calculation_results: totalResults,
            calculation_nodes: totalNodes,
            operational_years: existingMine.operationalYears.length,
          },
        },
      };
    } catch (error: any) {
      console.error('Delete mine error:', error);
      return {
        success: false,
        statusCode: 500,
        error: 'Internal Server Error',
        message: `Failed to delete mine: ${error.message || 'Unknown error.'}`,
      };
    }
  }

  /**
   * 5. DELETE COST ITEM
   */
  async deleteCostItem(dto: DeleteCostItemDto) {
    try {
      const existingCostItem = await this.prisma.costItem.findFirst({
        where: {
          cost_item_id: dto.cost_item_id,
          mine_id: dto.mine_id,
        },
        include: {
          mine: true,
          CalculationInput: true,
          CalculationResult: true,
          CalculationNode: true,
        },
      });

      if (!existingCostItem) {
        return {
          success: false,
          statusCode: 404,
          error: 'Not Found',
          message: `Cost item with ID "${dto.cost_item_id}" not found in the specified mine.`,
        };
      }

      const inputCount = existingCostItem.CalculationInput?.length || 0;
      const resultCount = existingCostItem.CalculationResult?.length || 0;
      const nodeCount = existingCostItem.CalculationNode?.length || 0;

      await this.prisma.$transaction(async (tx) => {
        await tx.calculationInput.deleteMany({
          where: { cost_item_id: dto.cost_item_id },
        });
        await tx.calculationResult.deleteMany({
          where: { cost_item_id: dto.cost_item_id },
        });
        await tx.calculationDependency.deleteMany({
          where: { cost_item_id: dto.cost_item_id },
        });
        await tx.phaseFormula.deleteMany({
          where: { cost_item_id: dto.cost_item_id },
        });
        await tx.calculationNode.deleteMany({
          where: { cost_item_id: dto.cost_item_id },
        });
        await tx.costItem.delete({
          where: { cost_item_id: dto.cost_item_id },
        });
      });

      return {
        success: true,
        statusCode: 200,
        message: `Cost item "${existingCostItem.name}" deleted successfully.`,
        data: {
          cost_item_id: dto.cost_item_id,
          cost_item_name: existingCostItem.name,
          mine_id: dto.mine_id,
          mine_name: existingCostItem.mine.name,
          deleted_records: {
            calculation_inputs: inputCount,
            calculation_results: resultCount,
            calculation_nodes: nodeCount,
          },
        },
      };
    } catch (error: any) {
      console.error('Delete cost item error:', error);
      return {
        success: false,
        statusCode: 500,
        error: 'Internal Server Error',
        message: `Failed to delete cost item: ${error.message || 'Unknown error.'}`,
      };
    }
  }

  /**
   * 6. GET ALL INVESTMENTS LIST
   * Fetches all mines with their complete investment data
   */
  async getAllInvestmentsList() {
    try {
      const mines = await this.prisma.mine.findMany({
        include: {
          costItems: {
            include: {
              entity: true,
              FunctionMaster: true,
              CalculationInput: {
                include: {
                  node: true,
                },
              },
              CalculationResult: {
                include: {
                  node: true,
                  phase: true,
                },
              },
            },
          },
          entities: {
            include: {
              entity_functions: {
                include: {
                  function_master: true,
                },
              },
            },
          },
        },
        orderBy: {
          name: 'asc',
        },
      });

      const formattedData = mines.map((mine) => {
        const entityMap = new Map();

        mine.costItems.forEach((costItem) => {
          const entityName = costItem.entity?.entity_name || 'Unknown';
          const entityId = costItem.entity_id || entityName;

          if (!entityMap.has(entityId)) {
            entityMap.set(entityId, {
              entity_id: entityId,
              entity_name: entityName,
              costItems: [],
            });
          }

          const inputs = costItem.CalculationInput.map((input) => ({
            node_name: input.node?.name || '',
            value: input.input_value || 0,
          }));

          const amountResult = costItem.CalculationResult.find(
            (cr) => cr.node?.name === 'Amount' && cr.phase_master_id === null,
          );

          const phasing = costItem.CalculationResult.filter(
            (cr) => cr.node?.name === 'Amount' && cr.phase_master_id !== null,
          ).map((cr) => ({
            phase_name: cr.phase?.phase_name || '',
            value: cr.result_value || 0,
            calculation_mode: cr.type || 'manual',
          }));

          entityMap.get(entityId).costItems.push({
            cost_item_id: costItem.cost_item_id,
            name: costItem.name,
            inputs: inputs,
            amount_value: amountResult?.result_value || 0,
            phasing: phasing,
          });
        });

        const firstCostItem = mine.costItems[0];
        const functionMaster = firstCostItem?.FunctionMaster;

        return {
          mine_id: mine.mine_id,
          mine_name: mine.name,
          appendix_label: 'APPENDIX A 2.2',
          function_master_id: functionMaster?.function_master_id || '',
          function_name: functionMaster?.function_name || '',
          entities: Array.from(entityMap.values()),
        };
      });

      return {
        success: true,
        statusCode: 200,
        data: formattedData,
        count: formattedData.length,
      };
    } catch (error: any) {
      console.error('Failed to fetch investments list:', error);
      return {
        success: false,
        statusCode: 500,
        error: 'Internal Server Error',
        message: `Failed to retrieve investments: ${error.message || 'Unknown database issue.'}`,
      };
    }
  }
}