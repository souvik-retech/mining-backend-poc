import { Module } from '@nestjs/common';
import { InvestmentService } from './investment.service';
import { InvestmentController } from './investment.controller';
import { PrismaService } from '../prisma.service';
import { ExcelService } from './excel.service';

@Module({
  controllers: [InvestmentController],
  providers: [InvestmentService, ExcelService, PrismaService],
})
export class InvestmentModule {}