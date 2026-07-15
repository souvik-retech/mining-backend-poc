import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { BulkInvestmentPayloadDto } from './dto/investment.dto';

@Injectable()
export class InvestmentService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * 🟢 1. SEPARATE BULK CREATE (POST)
   */
  async createBulkInvestment(dto: BulkInvestmentPayloadDto) {
    return this.prisma.$transaction(async (tx) => {
      const recordsCreated: any[] = [];

      const mine = await tx.mine.upsert({
        where: { mine_id: dto.mine_id },
        update: { name: dto.mine_name },
        create: { mine_id: dto.mine_id, name: dto.mine_name },
      });

      for (const group of dto.entities) {
        // 🟢 FIX: Look up by regular field name since it's not unique, fallback to creation
        let entity = await tx.entityMaster.findFirst({
          where: { name: group.entity_name },
        });

        if (!entity) {
          entity = await tx.entityMaster.create({
            data: { name: group.entity_name },
          });
        }

        const sheet = await tx.functionMaster.upsert({
          where: { function_master_id: dto.function_master_id },
          update: { function_name: dto.function_name },
          create: {
            function_master_id: dto.function_master_id,
            function_name: dto.function_name,
            entity_master_id: entity.entity_master_id,
          },
        });

        for (const item of group.costItems) {
          const costItem = await tx.costItem.create({
            data: {
              name: item.name, // Matches 'name' from schema runtime model log
              mine_id: mine.mine_id,
              function_master_id: sheet.function_master_id,
            },
          });

          // Seed column input blocks
          for (const input of item.inputs) {
            let node = await tx.calculationNode.findFirst({ where: { name: input.node_name } });
            if (!node) {
              node = await tx.calculationNode.create({
                data: { name: input.node_name, node_type: 'INPUT' },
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

          // Seed primary calculated total block ("Amount")
          let amountNode = await tx.calculationNode.findFirst({ where: { name: 'Amount' } });
          if (!amountNode) {
            amountNode = await tx.calculationNode.create({
              data: { name: 'Amount', node_type: 'CALCULATED' },
            });
          }
          await tx.calculationResult.create({
            data: {
              cost_item_id: costItem.cost_item_id,
              node_id: amountNode.node_id,
              result_value: item.amount_value,
              phase_master_id: null, // Matches 'phase_master_id' from your actual database log
              type: 'calculated',
            },
          });

          // Seed horizontal distribution phases
          for (const phase of item.phasing) {
            let phaseMaster = await tx.phaseMaster.findFirst({ where: { name: phase.phase_name } });
            if (!phaseMaster) {
              phaseMaster = await tx.phaseMaster.create({ data: { name: phase.phase_name } });
            }
            await tx.calculationResult.create({
              data: {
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

      return {
        status: 'success',
        message: 'Initialized and saved spreadsheet rows successfully.',
        count: recordsCreated.length,
      };
    });
  }

  /**
   * 🔵 2. SEPARATE BULK UPDATE (PUT)
   */
  async updateBulkInvestment(dto: BulkInvestmentPayloadDto) {
    return this.prisma.$transaction(async (tx) => {
      const recordsUpdated: any[] = [];

      const mine = await tx.mine.upsert({
        where: { mine_id: dto.mine_id },
        update: { name: dto.mine_name },
        create: { mine_id: dto.mine_id, name: dto.mine_name },
      });

      let amountNode = await tx.calculationNode.findFirst({ where: { name: 'Amount' } });
      if (!amountNode) {
        amountNode = await tx.calculationNode.create({
          data: { name: 'Amount', node_type: 'CALCULATED' },
        });
      }

      for (const group of dto.entities) {
        // 🟢 FIX: Look up by regular field name here too
        let entity = await tx.entityMaster.findFirst({
          where: { name: group.entity_name },
        });

        if (!entity) {
          entity = await tx.entityMaster.create({
            data: { name: group.entity_name },
          });
        }

        const sheet = await tx.functionMaster.upsert({
          where: { function_master_id: dto.function_master_id },
          update: { function_name: dto.function_name },
          create: {
            function_master_id: dto.function_master_id,
            function_name: dto.function_name,
            entity_master_id: entity.entity_master_id,
          },
        });

        for (const item of group.costItems) {
          if (!item.id) {
            throw new NotFoundException(`Cannot perform row update because target cost_item_id is missing.`);
          }

          const costItem = await tx.costItem.update({
            where: { cost_item_id: item.id },
            data: {
              name: item.name,
              mine_id: mine.mine_id,
              function_master_id: sheet.function_master_id,
            },
          });

          await tx.calculationInput.deleteMany({ where: { cost_item_id: costItem.cost_item_id } });
          await tx.calculationResult.deleteMany({ where: { cost_item_id: costItem.cost_item_id } });

          for (const input of item.inputs) {
            let node = await tx.calculationNode.findFirst({ where: { name: input.node_name } });
            if (!node) {
              node = await tx.calculationNode.create({
                data: { name: input.node_name, node_type: 'INPUT' },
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

          await tx.calculationResult.create({
            data: {
              cost_item_id: costItem.cost_item_id,
              node_id: amountNode.node_id,
              result_value: item.amount_value,
              phase_master_id: null,
              type: 'calculated',
            },
          });

          for (const phase of item.phasing) {
            let phaseMaster = await tx.phaseMaster.findFirst({ where: { name: phase.phase_name } });
            if (!phaseMaster) {
              phaseMaster = await tx.phaseMaster.create({ data: { name: phase.phase_name } });
            }
            await tx.calculationResult.create({
              data: {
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

      return {
        status: 'success',
        message: 'Spreadsheet rows and relational values synchronized successfully.',
        count: recordsUpdated.length,
      };
    });
  }
}