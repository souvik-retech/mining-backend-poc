import { Injectable } from '@nestjs/common';
import * as ExcelJS from 'exceljs';
import { PrismaService } from '../prisma.service';

@Injectable()
export class ExcelService {
  constructor(private readonly prisma: PrismaService) {}

  async generateInvestmentExcel(mineId: string): Promise<Buffer> {
    // Fetch all data for the mine with complete relations
    const mineData = await this.prisma.mine.findFirst({
      where: { mine_id: mineId },
      include: {
        costItems: {
          include: {
            FunctionMaster: {
              include: {
                entity_master: true,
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
      },
    });

    if (!mineData) {
      throw new Error('Mine not found');
    }

    // Get all phases dynamically from PhaseMaster table
    const allPhases = await this.prisma.phaseMaster.findMany({
      orderBy: {
        phase_name: 'asc',
      },
    });
    
    const phaseNames = allPhases.map(p => p.phase_name);
    const totalColumns = 6 + phaseNames.length; // Sl no, Details, Manpower, Qrts, Unit cost, Amount + phases

    // Group cost items by entity (from entity_master)
    const entityGroups: { [key: string]: any[] } = {};
    mineData.costItems.forEach(item => {
      const entityName = item.FunctionMaster?.entity_master?.entity_name || 'Unknown';
      if (!entityGroups[entityName]) {
        entityGroups[entityName] = [];
      }
      entityGroups[entityName].push(item);
    });

    // Get the function name (sheet name)
    const functionName = mineData.costItems[0]?.FunctionMaster?.function_name || 'Investment Report';

    // Create workbook
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet(functionName);

    // Set column widths dynamically
    const columns = [
      { header: 'Sl no', key: 'slNo', width: 8 },
      { header: 'Details', key: 'details', width: 50 },
      { header: 'Manpower', key: 'manpower', width: 12 },
      { header: 'Qrts', key: 'qrts', width: 12 },
      { header: 'Unit cost', key: 'unitCost', width: 12 },
      { header: 'Amount', key: 'amount', width: 15 },
    ];
    
    // Add phase columns dynamically
    phaseNames.forEach(phase => {
      columns.push({ header: phase, key: phase, width: 12 });
    });
    
    worksheet.columns = columns;

    // Get column letters for merging (A, B, C, ...)
    const getColumnLetter = (index: number): string => {
      let letter = '';
      while (index >= 0) {
        letter = String.fromCharCode(65 + (index % 26)) + letter;
        index = Math.floor(index / 26) - 1;
      }
      return letter;
    };

    const lastColLetter = getColumnLetter(totalColumns - 1);

    // Title Row
    worksheet.mergeCells(`A1:${lastColLetter}1`);
    const titleCell = worksheet.getCell('A1');
    titleCell.value = mineData.name.toUpperCase();
    titleCell.font = { size: 16, bold: true };
    titleCell.alignment = { horizontal: 'center' };

    // Subtitle Row
    worksheet.mergeCells(`A2:${lastColLetter}2`);
    const subtitleCell = worksheet.getCell('A2');
    subtitleCell.value = `Estimated investment on ${functionName}`;
    subtitleCell.font = { size: 12, bold: true };
    subtitleCell.alignment = { horizontal: 'center' };

    // Currency Row
    worksheet.mergeCells(`A3:${lastColLetter}3`);
    const currencyCell = worksheet.getCell('A3');
    currencyCell.value = 'Rs lakh';
    currencyCell.font = { size: 12 };
    currencyCell.alignment = { horizontal: 'right' };

    // Header Row
    const headerRow = worksheet.getRow(4);
    const headers = ['Sl no', 'Details', 'Manpower', 'Qrts', 'Unit cost', 'Amount', ...phaseNames];
    headers.forEach((h, i) => {
      const cell = headerRow.getCell(i + 1);
      cell.value = h;
      cell.font = { bold: true };
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFE0E0E0' },
      };
      cell.alignment = { horizontal: 'center', vertical: 'middle' };
      cell.border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' },
      };
    });

    let currentRow = 5;
    const grandTotals: { [key: string]: number } = {};
    const grandPhaseTotals: { [key: string]: number } = {};
    
    // Initialize grand totals
    phaseNames.forEach(p => {
      grandPhaseTotals[p] = 0;
    });

    // Process each entity group (dynamically)
    const entityNames = Object.keys(entityGroups);
    const entityTotals: { [key: string]: any } = {};

    for (const entityName of entityNames) {
      const items = entityGroups[entityName];
      
      // Entity Header
      const entityHeaderRow = worksheet.getRow(currentRow);
      entityHeaderRow.getCell(1).value = `FOR ${entityName}`;
      entityHeaderRow.getCell(1).font = { bold: true, size: 12 };
      worksheet.mergeCells(`A${currentRow}:${lastColLetter}${currentRow}`);
      currentRow++;

      let entityTotal = 0;
      let slNo = 1;
      let totalManpower = 0;
      let totalQrts = 0;
      const entityPhaseTotals: { [key: string]: number } = {};
      phaseNames.forEach(p => {
        entityPhaseTotals[p] = 0;
      });

      // Cost items for this entity
      for (const item of items) {
        // Get inputs dynamically
        const manpowerInput = item.CalculationInput?.find((ci: any) => ci.node.name === 'Manpower');
        const qrtsInput = item.CalculationInput?.find((ci: any) => ci.node.name === 'Qrts');
        const unitCostInput = item.CalculationInput?.find((ci: any) => ci.node.name === 'Unit cost');

        const manpower = manpowerInput?.input_value || 0;
        const qrts = qrtsInput?.input_value || 0;
        const unitCost = unitCostInput?.input_value || 0;
        const amount = item.CalculationResult?.find((cr: any) => cr.node.name === 'Amount')?.result_value || 0;

        // Get phase values dynamically
        const phaseValues: { [key: string]: number } = {};
        phaseNames.forEach(p => {
          const phaseResult = item.CalculationResult?.find((cr: any) => cr.phase?.phase_name === p);
          phaseValues[p] = phaseResult?.result_value || 0;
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
        
        // Write phase values dynamically
        phaseNames.forEach((p, index) => {
          row.getCell(7 + index).value = phaseValues[p] || 0;
        });

        // Apply borders and formatting
        row.eachCell((cell) => {
          cell.border = {
            top: { style: 'thin' },
            left: { style: 'thin' },
            bottom: { style: 'thin' },
            right: { style: 'thin' },
          };
          if (typeof cell.value === 'number') {
            cell.numFmt = '#,##0.00';
          }
        });

        totalManpower += manpower;
        totalQrts += qrts;
        entityTotal += amount;
        slNo++;
        currentRow++;
      }

      // Store entity totals for grand total
      entityTotals[entityName] = {
        total: entityTotal,
        manpower: totalManpower,
        qrts: totalQrts,
        phases: { ...entityPhaseTotals }
      };

      // Sub-total row
      const subTotalRow = worksheet.getRow(currentRow);
      subTotalRow.getCell(1).value = 'Sub-total';
      subTotalRow.getCell(1).font = { bold: true };
      subTotalRow.getCell(3).value = totalManpower;
      subTotalRow.getCell(4).value = totalQrts;
      subTotalRow.getCell(6).value = entityTotal;
      phaseNames.forEach((p, index) => {
        subTotalRow.getCell(7 + index).value = entityPhaseTotals[p] || 0;
      });
      subTotalRow.eachCell((cell) => {
        cell.border = {
          top: { style: 'thin' },
          left: { style: 'thin' },
          bottom: { style: 'thin' },
          right: { style: 'thin' },
        };
        if (typeof cell.value === 'number') {
          cell.numFmt = '#,##0.00';
        }
      });
      currentRow++;

      // 10% Design, electrification etc
      const designTotal = entityTotal * 0.1;
      const designRow = worksheet.getRow(currentRow);
      designRow.getCell(1).value = 'Design,electrification etc @10%';
      designRow.getCell(6).value = designTotal;
      phaseNames.forEach((p, index) => {
        const val = (entityPhaseTotals[p] || 0) * 0.1;
        designRow.getCell(7 + index).value = val;
      });
      designRow.eachCell((cell) => {
        cell.border = {
          top: { style: 'thin' },
          left: { style: 'thin' },
          bottom: { style: 'thin' },
          right: { style: 'thin' },
        };
        if (typeof cell.value === 'number') {
          cell.numFmt = '#,##0.00';
        }
      });
      currentRow++;

      // Total for entity
      const totalAmount = entityTotal + designTotal;
      const totalRow = worksheet.getRow(currentRow);
      totalRow.getCell(1).value = 'Total amount';
      totalRow.getCell(1).font = { bold: true };
      totalRow.getCell(6).value = totalAmount;
      phaseNames.forEach((p, index) => {
        const val = (entityPhaseTotals[p] || 0) + ((entityPhaseTotals[p] || 0) * 0.1);
        totalRow.getCell(7 + index).value = val;
        // Add to grand phase totals
        grandPhaseTotals[p] = (grandPhaseTotals[p] || 0) + val;
      });
      totalRow.eachCell((cell) => {
        cell.border = {
          top: { style: 'thin' },
          left: { style: 'thin' },
          bottom: { style: 'thin' },
          right: { style: 'thin' },
        };
        if (typeof cell.value === 'number') {
          cell.numFmt = '#,##0.00';
        }
        if (cell.font) {
          cell.font = { bold: true };
        }
      });

      // Add to grand total
      grandTotals[entityName] = totalAmount;
      currentRow++;
      
      // Blank row between entities
      currentRow++;
    }

    // Calculate grand total
    const grandTotalAmount = Object.values(grandTotals).reduce((sum, val) => sum + val, 0);

    // Grand Total Row
    const grandTotalRow = worksheet.getRow(currentRow);
    grandTotalRow.getCell(1).value = 'GRAND TOTAL';
    grandTotalRow.getCell(1).font = { bold: true, size: 12 };
    grandTotalRow.getCell(6).value = grandTotalAmount;
    phaseNames.forEach((p, index) => {
      grandTotalRow.getCell(7 + index).value = grandPhaseTotals[p] || 0;
    });
    grandTotalRow.eachCell((cell) => {
      cell.border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' },
      };
      if (typeof cell.value === 'number') {
        cell.numFmt = '#,##0.00';
      }
      if (cell.font) {
        cell.font = { bold: true };
      }
    });
    currentRow++;

    // TOTAL ECL+MDO Row (dynamic based on entities)
    const totalECLMDO = worksheet.getRow(currentRow);
    const entityNamesStr = entityNames.join('+');
    totalECLMDO.getCell(1).value = `TOTAL ${entityNamesStr}`;
    totalECLMDO.getCell(1).font = { bold: true };
    totalECLMDO.getCell(6).value = grandTotalAmount;
    phaseNames.forEach((p, index) => {
      totalECLMDO.getCell(7 + index).value = grandPhaseTotals[p] || 0;
    });
    totalECLMDO.eachCell((cell) => {
      if (typeof cell.value === 'number') {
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