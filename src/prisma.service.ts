import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '.prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

@Injectable()
export class PrismaService implements OnModuleInit, OnModuleDestroy {
  public readonly client: any;
  private readonly pool: Pool;

  constructor() {
    this.pool = new Pool({ 
      connectionString: process.env.DATABASE_URL 
    });
    
    const adapter = new PrismaPg(this.pool);
    this.client = new PrismaClient({ adapter });
  }

  get $transaction() {
    return this.client.$transaction.bind(this.client);
  }

  // Model accessors
  get mine() { return this.client.mine; }
  get mineOperationalYear() { return this.client.mineOperationalYear; }
  get entityMaster() { return this.client.entityMaster; }
  get functionMaster() { return this.client.functionMaster; }
  get costItem() { return this.client.costItem; }
  get calculationNode() { return this.client.calculationNode; }
  get calculationInput() { return this.client.calculationInput; }
  get phaseMaster() { return this.client.phaseMaster; }
  get calculationResult() { return this.client.calculationResult; }
  get calculationDependency() { return this.client.calculationDependency; }
  get calculationFormula() { return this.client.calculationFormula; }

  async onModuleInit() {
    await this.client.$connect();
  }

  async onModuleDestroy() {
    await this.client.$disconnect();
    await this.pool.end();
  }
}