// src/investment/excel.service.ts
import { Injectable } from '@nestjs/common';
import * as ExcelJS from 'exceljs';
import { PrismaService } from '../prisma.service';

@Injectable()
export class ExcelService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Sanitize sheet name by removing invalid characters
   * Excel sheet names cannot contain: * ? : \\ / [ ]
   */
  private sanitizeSheetName(name: string): string {
    if (!name) return 'Sheet1';
    // Remove invalid characters: * ? : \ / [ ]
    let sanitized = name.replace(/[\\\/\?\*\[\]:]/g, '');
    // Trim to max 31 characters (Excel limit)
    if (sanitized.length > 31) {
      sanitized = sanitized.substring(0, 31);
    }
    return sanitized || 'Sheet1';
  }

  /**
   * Round number to 2 decimal places
   */
  private roundToTwoDecimals(value: number): number {
    return Math.round((value + Number.EPSILON) * 100) / 100;
  }

  async generateInvestmentExcel(mineId: string): Promise<Buffer> {
    // Fetch all data for the mine with complete relations
    const mineData = await this.prisma.mine.findFirst({
      where: { mine_id: mineId },
      include: {
        costItems: {
          include: {
            entity: true,
            FunctionMaster: {
              include: {
                entity_functions: {
                  include: {
                    entity: true,
                  },
                },
              },
            },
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
    });

    if (!mineData) {
      throw new Error('Mine not found');
    }

    // Define phase order - always C1, C2, P1, P2, P3, P4
    const phaseNames = ['C1', 'C2', 'P1', 'P2', 'P3', 'P4'];

    // Group cost items by entity (from entity direct relation)
    const entityGroups: { [key: string]: any[] } = {};
    mineData.costItems.forEach(item => {
      const entityName = item.entity?.entity_name || '';
      if (!entityGroups[entityName]) {
        entityGroups[entityName] = [];
      }
      entityGroups[entityName].push(item);
    });

    // Get all entity names dynamically from the groups
    const entityNames = Object.keys(entityGroups);

    // If no entities found, throw error
    if (entityNames.length === 0) {
      throw new Error('No cost items found for this mine');
    }

    // Get the function name (sheet name) and sanitize it
    const rawFunctionName = mineData.costItems[0]?.FunctionMaster?.function_name || 'Investment Report';
    const sheetName = this.sanitizeSheetName(rawFunctionName);

    // Create workbook
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet(sheetName);

    // Total columns: Sl no, Details, Manpower, Qrts, Unit cost, Amount + 6 phases
    const totalColumns = 6 + 6; // 6 fixed phases: C1, C2, P1, P2, P3, P4
    const getColumnLetter = (index: number): string => {
      let letter = '';
      while (index >= 0) {
        letter = String.fromCharCode(65 + (index % 26)) + letter;
        index = Math.floor(index / 26) - 1;
      }
      return letter;
    };
    const lastColLetter = getColumnLetter(totalColumns - 1);

    // Set column widths
    worksheet.getColumn(1).width = 8;   // Sl no
    worksheet.getColumn(2).width = 50;  // Details
    worksheet.getColumn(3).width = 12;  // Manpower
    worksheet.getColumn(4).width = 12;  // Qrts
    worksheet.getColumn(5).width = 12;  // Unit cost
    worksheet.getColumn(6).width = 15;  // Amount
    for (let i = 0; i < 6; i++) {
      worksheet.getColumn(7 + i).width = 12;
    }

    // ============ TITLE SECTION ============
    // Row 1: Mine Name (merged)
    worksheet.mergeCells(`A1:${lastColLetter}1`);
    const titleCell = worksheet.getCell('A1');
    titleCell.value = mineData.name.toUpperCase();
    titleCell.font = { size: 16, bold: true };
    titleCell.alignment = { horizontal: 'center' };

    // Row 2: Subtitle (merged)
    worksheet.mergeCells(`A2:${lastColLetter}2`);
    const subtitleCell = worksheet.getCell('A2');
    subtitleCell.value = `Estimated investment on ${rawFunctionName}`;
    subtitleCell.font = { size: 12, bold: true };
    subtitleCell.alignment = { horizontal: 'center' };

    // Row 3: Currency (right aligned, merged)
    worksheet.mergeCells(`A3:${lastColLetter}3`);
    const currencyCell = worksheet.getCell('A3');
    currencyCell.value = 'Rs lakh';
    currencyCell.font = { size: 12 };
    currencyCell.alignment = { horizontal: 'right' };

    // ============ HEADER SECTION ============
    // Row 4: Main Headers
    const headerRow = worksheet.getRow(4);
    headerRow.getCell(1).value = 'Sl no';
    headerRow.getCell(2).value = 'Details';
    headerRow.getCell(3).value = 'Manpower';
    headerRow.getCell(4).value = 'Qrts';
    headerRow.getCell(5).value = 'Unit cost';
    headerRow.getCell(6).value = 'Amount';
    // Merge "Phasing of investment" across phase columns
    worksheet.mergeCells(`G4:${lastColLetter}4`);
    headerRow.getCell(7).value = 'Phasing of investment';
    headerRow.getCell(7).alignment = { horizontal: 'center' };
    headerRow.getCell(7).font = { bold: true };

    // Row 5: Phase Names (sub-header)
    const phaseHeaderRow = worksheet.getRow(5);
    // For columns 1-6, leave empty (they are under main headers)
    phaseHeaderRow.getCell(1).value = '';
    phaseHeaderRow.getCell(2).value = '';
    phaseHeaderRow.getCell(3).value = '';
    phaseHeaderRow.getCell(4).value = '';
    phaseHeaderRow.getCell(5).value = '';
    phaseHeaderRow.getCell(6).value = '';
    // Phase names in columns 7 onwards - always C1, C2, P1, P2, P3, P4
    phaseNames.forEach((phase, index) => {
      phaseHeaderRow.getCell(7 + index).value = phase;
      phaseHeaderRow.getCell(7 + index).alignment = { horizontal: 'center' };
      phaseHeaderRow.getCell(7 + index).font = { bold: true };
    });

    // Apply borders and styles to header rows
    for (let row = 4; row <= 5; row++) {
      const currentRow = worksheet.getRow(row);
      currentRow.eachCell((cell) => {
        cell.border = {
          top: { style: 'thin' },
          left: { style: 'thin' },
          bottom: { style: 'thin' },
          right: { style: 'thin' },
        };
        if (row === 4) {
          cell.font = { bold: true };
          cell.alignment = { horizontal: 'center', vertical: 'middle' };
          cell.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FFE0E0E0' },
          };
        }
      });
    }

    let currentRow = 6;
    const entityGrandTotals: { [key: string]: number } = {};
    const entityGrandPhaseTotals: { [key: string]: { [phase: string]: number } } = {};
    
    // Initialize grand totals for all entities
    entityNames.forEach(entityName => {
      entityGrandTotals[entityName] = 0;
      entityGrandPhaseTotals[entityName] = {};
      phaseNames.forEach(p => {
        entityGrandPhaseTotals[entityName][p] = 0;
      });
    });

    // Track totals for final rows
    let grandTotalOverall = 0;
    const overallPhaseTotals: { [key: string]: number } = {};
    phaseNames.forEach(p => {
      overallPhaseTotals[p] = 0;
    });

    // ============ PROCESS ENTITIES (DYNAMIC) ============
    for (const entityName of entityNames) {
      const items = entityGroups[entityName];

      // ============ ENTITY HEADER ============
      const entityHeaderRow = worksheet.getRow(currentRow);
      entityHeaderRow.getCell(2).value = `FOR ${entityName}`;
      entityHeaderRow.getCell(2).font = { bold: true, size: 12 };
      // Merge entity header across all columns
      worksheet.mergeCells(`B${currentRow}:${lastColLetter}${currentRow}`);
      currentRow++;

      let entityTotal = 0;
      let slNo = 1;
      let totalManpower = 0;
      let totalQrts = 0;
      const entityPhaseTotals: { [key: string]: number } = {};
      phaseNames.forEach(p => {
        entityPhaseTotals[p] = 0;
      });

      // ============ COST ITEMS ============
      for (const item of items) {
        // Get inputs
        const manpowerInput = item.CalculationInput?.find((ci: any) => ci.node.name === 'Manpower');
        const qrtsInput = item.CalculationInput?.find((ci: any) => ci.node.name === 'Qrts');
        const unitCostInput = item.CalculationInput?.find((ci: any) => ci.node.name === 'Unit cost');

        const manpower = this.roundToTwoDecimals(manpowerInput?.input_value || 0);
        const qrts = this.roundToTwoDecimals(qrtsInput?.input_value || 0);
        const unitCost = this.roundToTwoDecimals(unitCostInput?.input_value || 0);
        const amount = this.roundToTwoDecimals(
          item.CalculationResult?.find((cr: any) => cr.node.name === 'Amount' && cr.phase_master_id === null)?.result_value || 0
        );

        // Get phase values - check against phaseNames array
        const phaseValues: { [key: string]: number } = {};
        phaseNames.forEach(p => {
          const phaseResult = item.CalculationResult?.find((cr: any) => cr.phase?.phase_name === p);
          phaseValues[p] = this.roundToTwoDecimals(phaseResult?.result_value || 0);
          entityPhaseTotals[p] += phaseValues[p];
        });

        // Write row
        const row = worksheet.getRow(currentRow);
        row.getCell(1).value = slNo;
        row.getCell(2).value = item.name;
        row.getCell(3).value = manpower;
        row.getCell(4).value = qrts;
        row.getCell(5).value = unitCost;
        row.getCell(6).value = amount;
        phaseNames.forEach((p, index) => {
          row.getCell(7 + index).value = this.roundToTwoDecimals(phaseValues[p] || 0);
        });

        // Apply borders and formatting
        row.eachCell((cell) => {
          cell.border = {
            top: { style: 'thin' },
            left: { style: 'thin' },
            bottom: { style: 'thin' },
            right: { style: 'thin' },
          };
          const colNumber = Number(cell.col);
          if (typeof cell.value === 'number' && colNumber >= 3) {
            cell.numFmt = '#,##0.00';
          }
        });

        totalManpower += manpower;
        totalQrts += qrts;
        entityTotal += amount;
        slNo++;
        currentRow++;
      }

      // Round entity totals
      totalManpower = this.roundToTwoDecimals(totalManpower);
      totalQrts = this.roundToTwoDecimals(totalQrts);
      entityTotal = this.roundToTwoDecimals(entityTotal);

      // ============ SUB-TOTAL ROW ============
      const subTotalRow = worksheet.getRow(currentRow);
      subTotalRow.getCell(1).value = 'Sub-total';
      subTotalRow.getCell(1).font = { bold: true };
      subTotalRow.getCell(3).value = totalManpower;
      subTotalRow.getCell(4).value = totalQrts;
      subTotalRow.getCell(6).value = entityTotal;
      phaseNames.forEach((p, index) => {
        subTotalRow.getCell(7 + index).value = this.roundToTwoDecimals(entityPhaseTotals[p] || 0);
      });
      subTotalRow.eachCell((cell) => {
        cell.border = {
          top: { style: 'thin' },
          left: { style: 'thin' },
          bottom: { style: 'thin' },
          right: { style: 'thin' },
        };
        const colNumber = Number(cell.col);
        if (typeof cell.value === 'number' && colNumber >= 3) {
          cell.numFmt = '#,##0.00';
        }
      });
      currentRow++;

      // ============ 10% DESIGN ROW ============
      const designTotal = this.roundToTwoDecimals(entityTotal * 0.1);
      const designRow = worksheet.getRow(currentRow);
      designRow.getCell(1).value = 'Design,electrification etc @10%';
      designRow.getCell(6).value = designTotal;
      phaseNames.forEach((p, index) => {
        const val = this.roundToTwoDecimals((entityPhaseTotals[p] || 0) * 0.1);
        designRow.getCell(7 + index).value = val;
      });
      designRow.eachCell((cell) => {
        cell.border = {
          top: { style: 'thin' },
          left: { style: 'thin' },
          bottom: { style: 'thin' },
          right: { style: 'thin' },
        };
        const colNumber = Number(cell.col);
        if (typeof cell.value === 'number' && colNumber >= 3) {
          cell.numFmt = '#,##0.00';
        }
      });
      currentRow++;

      // ============ TOTAL AMOUNT ROW ============
      const totalAmount = this.roundToTwoDecimals(entityTotal + designTotal);
      const totalRow = worksheet.getRow(currentRow);
      totalRow.getCell(1).value = 'Total amount';
      totalRow.getCell(1).font = { bold: true };
      totalRow.getCell(6).value = totalAmount;
      phaseNames.forEach((p, index) => {
        const val = this.roundToTwoDecimals(
          (entityPhaseTotals[p] || 0) + ((entityPhaseTotals[p] || 0) * 0.1)
        );
        totalRow.getCell(7 + index).value = val;
        // Add to overall phase totals
        overallPhaseTotals[p] = this.roundToTwoDecimals((overallPhaseTotals[p] || 0) + val);
      });
      totalRow.eachCell((cell) => {
        cell.border = {
          top: { style: 'thin' },
          left: { style: 'thin' },
          bottom: { style: 'thin' },
          right: { style: 'thin' },
        };
        const colNumber = Number(cell.col);
        if (typeof cell.value === 'number' && colNumber >= 3) {
          cell.numFmt = '#,##0.00';
        }
        if (cell.font) {
          cell.font = { bold: true };
        }
      });

      // Store entity totals
      entityGrandTotals[entityName] = totalAmount;
      phaseNames.forEach(p => {
        entityGrandPhaseTotals[entityName][p] = this.roundToTwoDecimals(
          (entityPhaseTotals[p] || 0) + ((entityPhaseTotals[p] || 0) * 0.1)
        );
      });

      grandTotalOverall = this.roundToTwoDecimals(grandTotalOverall + totalAmount);
      currentRow++;
      // Blank row between entities
      currentRow++;
    }

    // Round grand total
    grandTotalOverall = this.roundToTwoDecimals(grandTotalOverall);
    Object.keys(overallPhaseTotals).forEach(key => {
      overallPhaseTotals[key] = this.roundToTwoDecimals(overallPhaseTotals[key] || 0);
    });

    // ============ GRAND TOTAL ============
    const grandTotalRow = worksheet.getRow(currentRow);
    grandTotalRow.getCell(1).value = 'GRAND TOTAL';
    grandTotalRow.getCell(1).font = { bold: true, size: 12 };
    grandTotalRow.getCell(6).value = grandTotalOverall;
    phaseNames.forEach((p, index) => {
      grandTotalRow.getCell(7 + index).value = overallPhaseTotals[p] || 0;
    });
    grandTotalRow.eachCell((cell) => {
      cell.border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' },
      };
      const colNumber = Number(cell.col);
      if (typeof cell.value === 'number' && colNumber >= 3) {
        cell.numFmt = '#,##0.00';
      }
      if (cell.font) {
        cell.font = { bold: true };
      }
    });
    currentRow++;

    // ============ TOTAL ENTITIES ROW (Dynamic) ============
    const totalEntitiesRow = worksheet.getRow(currentRow);
    const entityNamesStr = entityNames.join('+');
    totalEntitiesRow.getCell(1).value = `TOTAL ${entityNamesStr}`;
    totalEntitiesRow.getCell(1).font = { bold: true };
    totalEntitiesRow.getCell(6).value = grandTotalOverall;
    phaseNames.forEach((p, index) => {
      totalEntitiesRow.getCell(7 + index).value = overallPhaseTotals[p] || 0;
    });
    totalEntitiesRow.eachCell((cell) => {
      const colNumber = Number(cell.col);
      if (typeof cell.value === 'number' && colNumber >= 3) {
        cell.numFmt = '#,##0.00';
      }
      if (cell.font) {
        cell.font = { bold: true };
      }
    });

    // Generate buffer
    const buffer = await workbook.xlsx.writeBuffer();
    return Buffer.from(buffer);
  }
}