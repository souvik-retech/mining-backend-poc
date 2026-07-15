import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { 
  IsNotEmpty, 
  IsString, 
  IsUUID, 
  IsArray, 
  ValidateNested, 
  IsNumber, 
  IsOptional, 
  IsIn 
} from 'class-validator';

/**
 * 📊 Phase Timeline Validation & Swagger Examples
 */
export class PhaseDataDto {
  @ApiProperty({ example: 'C2', description: 'Name of the timeline phase column' })
  @IsNotEmpty({ message: 'phase_name is required' })
  @IsString()
  phase_name: string;

  @ApiProperty({ example: 296, description: 'Calculated or manual distribution value' })
  @IsNotEmpty({ message: 'phase value is required' })
  @IsNumber({}, { message: 'phase value must be a valid number' })
  value: number;

  @ApiProperty({ example: 'calculated', enum: ['manual', 'calculated'] })
  @IsNotEmpty()
  @IsString()
  @IsIn(['manual', 'calculated'], { message: 'calculation_mode must be either manual or calculated' })
  calculation_mode: string;
}

/**
 * 📊 Vertical Column Inputs Validation & Swagger Examples
 */
export class InputNodeDto {
  @ApiProperty({ example: 'Manpower', description: 'Name of the calculation input column' })
  @IsNotEmpty({ message: 'node_name is required' })
  @IsString()
  node_name: string;

  @ApiProperty({ example: 37, description: 'Raw scalar cell entry value' })
  @IsNotEmpty({ message: 'input value is required' })
  @IsNumber({}, { message: 'input value must be a valid number' })
  value: number;
}

/**
 * 📊 Individual Cost Item Row Validation & Swagger Examples
 */
export class CostItemDto {
  @ApiProperty({ 
    example: 'e39cb40d-d922-48a0-9750-cf91e5285741', 
    required: false, 
    description: 'Leave blank for CREATE, pass valid UUID for UPDATE' 
  })
  @IsOptional()
  @IsUUID('4', { message: 'Provided cost item ID must be a valid UUID' })
  id?: string;

  @ApiProperty({ example: 'For Executives', description: 'Name/Description of the spreadsheet row' })
  @IsNotEmpty({ message: 'cost_item name is a required field' })
  @IsString()
  name: string;

  @ApiProperty({ 
    type: [InputNodeDto],
    example: [
      { "node_name": "Manpower", "value": 37 },
      { "node_name": "Qrts", "value": 37 },
      { "node_name": "Unit Cost", "value": 40 }
    ]
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => InputNodeDto)
  inputs: InputNodeDto[];

  @ApiProperty({ example: 1480, description: 'Total vertical calculated matrix value' })
  @IsNotEmpty({ message: 'amount_value total is required' })
  @IsNumber()
  amount_value: number;

  @ApiProperty({ 
    type: [PhaseDataDto],
    example: [
      { "phase_name": "C1", "value": 0, "calculation_mode": "manual" },
      { "phase_name": "C2", "value": 296, "calculation_mode": "calculated" }
    ]
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PhaseDataDto)
  phasing: PhaseDataDto[];
}

/**
 * 📊 Entity Group Block Validation & Swagger Examples
 */
export class EntityGroupDto {
  @ApiProperty({ example: 'ECL', description: 'Target reporting entity corporate master record' })
  @IsNotEmpty({ message: 'entity_name is required' })
  @IsString()
  entity_name: string;

  @ApiProperty({ type: [CostItemDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CostItemDto)
  costItems: CostItemDto[];
}

/**
 * 🔒 Master Controller Payload Entry-Point with Full Combined Example
 */
export class BulkInvestmentPayloadDto {
  @ApiProperty({ example: '83b9cfd4-6291-4cf5-9988-fa11cbe2d0bb', description: 'Valid reference UUID pointing to a Mine' })
  @IsNotEmpty({ message: 'mine_id is required' })
  @IsUUID('4', { message: 'mine_id must be a valid UUID string' })
  mine_id: string;

  @ApiProperty({ example: 'Chuperbhita Simlong OCP' })
  @IsNotEmpty({ message: 'mine_name is required' })
  @IsString()
  mine_name: string;

  @ApiProperty({ example: 'e292ba94-1a22-441d-b8bc-fc6392019baa', description: 'Valid reference UUID pointing to a Function Sheet' })
  @IsNotEmpty({ message: 'function_master_id is required' })
  @IsUUID('4', { message: 'function_master_id must be a valid UUID string' })
  function_master_id: string;

  @ApiProperty({ example: 'Residential buildings' })
  @IsNotEmpty({ message: 'function_name is required' })
  @IsString()
  function_name: string;

  @ApiProperty({ 
    type: [EntityGroupDto],
    example: [
      {
        "entity_name": "ECL",
        "costItems": [
          {
            "name": "For Executives",
            "inputs": [
              { "node_name": "Manpower", "value": 37 },
              { "node_name": "Qrts", "value": 37 },
              { "node_name": "Unit Cost", "value": 40 }
            ],
            "amount_value": 1480,
            "phasing": [
              { "phase_name": "C1", "value": 0, "calculation_mode": "manual" },
              { "phase_name": "C2", "value": 296, "calculation_mode": "calculated" }
            ]
          }
        ]
      }
    ]
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => EntityGroupDto)
  entities: EntityGroupDto[];
}