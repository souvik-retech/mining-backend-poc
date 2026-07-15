import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { InvestmentModule } from './investment/investment.module';

@Module({
  imports: [InvestmentModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
