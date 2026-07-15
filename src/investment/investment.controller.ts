import { Controller, Post, Put, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { InvestmentService } from './investment.service';
import { BulkInvestmentPayloadDto } from './dto/investment.dto';

@ApiTags('Investments Grid Operations')
@Controller('investments')
export class InvestmentController {
  constructor(private readonly investmentService: InvestmentService) {}

  @Post('create')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Bulk CREATE new cost items under their matching entity blocks' })
  @ApiResponse({ status: 201, description: 'Spreadsheet rows initialized successfully.' })
  async createBulk(@Body() dto: BulkInvestmentPayloadDto) {
    return this.investmentService.createBulkInvestment(dto);
  }

  @Put('update')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Bulk UPDATE existing cost items, inputs, and phases using cost_item_id' })
  @ApiResponse({ status: 200, description: 'Spreadsheet metrics synchronized cleanly.' })
  async updateBulk(@Body() dto: BulkInvestmentPayloadDto) {
    return this.investmentService.updateBulkInvestment(dto);
  }
}