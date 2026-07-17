import {
  Controller,
  Post,
  Put,
  Body,
  HttpCode,
  HttpStatus,
  Get,
  Delete,
  Res,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import type { Response } from 'express';
import { InvestmentService } from './investment.service';
import { ExcelService } from './excel.service';
import {
  CreateBulkInvestmentDto,
  UpdateBulkInvestmentDto,
  DeleteMineDto,
  DeleteCostItemDto,
  DownloadExcelDto,
} from './dto/investment.dto';

@ApiTags('Investments Grid Operations')
@Controller('investments')
export class InvestmentController {
  constructor(
    private readonly investmentService: InvestmentService,
    private readonly excelService: ExcelService,
  ) {}

  @Post('create')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Bulk CREATE new cost items under their matching entity blocks',
  })
  @ApiResponse({
    status: 201,
    description: 'Spreadsheet rows initialized successfully.',
  })
  async createBulk(@Body() dto: CreateBulkInvestmentDto) {
    return this.investmentService.createBulkInvestment(dto);
  }

  @Put('update')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary:
      'Bulk UPDATE existing cost items, inputs, and phases using cost_item_id',
  })
  @ApiResponse({
    status: 200,
    description: 'Spreadsheet metrics synchronized cleanly.',
  })
  async updateBulk(@Body() dto: UpdateBulkInvestmentDto) {
    return this.investmentService.updateBulkInvestment(dto);
  }

  @Get('phases-list')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get a list of all unique phase names' })
  @ApiResponse({
    status: 200,
    description: 'Phase configuration list retrieved successfully.',
  })
  async getPhases() {
    return this.investmentService.getPhaseList();
  }

  @Delete('mine-delete')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete a mine and all its related data' })
  @ApiResponse({ status: 200, description: 'Mine deleted successfully.' })
  @ApiResponse({ status: 404, description: 'Mine not found.' })
  async deleteMine(@Body() dto: DeleteMineDto) {
    return this.investmentService.deleteMine(dto);
  }

  @Delete('cost-item-delete')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Delete a specific cost item and all its related data',
  })
  @ApiResponse({ status: 200, description: 'Cost item deleted successfully.' })
  @ApiResponse({ status: 404, description: 'Cost item not found.' })
  async deleteCostItem(@Body() dto: DeleteCostItemDto) {
    return this.investmentService.deleteCostItem(dto);
  }

  @Post('download-excel')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Download investment data as Excel file' })
  @ApiResponse({
    status: 200,
    description: 'Excel file downloaded successfully.',
  })
  async downloadExcel(@Body() dto: DownloadExcelDto, @Res() res: Response) {
    try {
      const buffer = await this.excelService.generateInvestmentExcel(
        dto.mine_id,
      );

      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      );
      res.setHeader(
        'Content-Disposition',
        'attachment; filename=investment_report.xlsx',
      );
      res.send(buffer);
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        statusCode: 500,
        error: 'Internal Server Error',
        message: error.message,
      });
    }
  }

  @Get('get-all-list')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get all investments with complete data' })
  @ApiResponse({
    status: 200,
    description: 'All investments retrieved successfully.',
  })
  async getAllInvestmentsList() {
    return this.investmentService.getAllInvestmentsList();
  }
}

