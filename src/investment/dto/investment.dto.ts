// import { ApiProperty } from '@nestjs/swagger';
// import { Type } from 'class-transformer';
// import { 
//   IsNotEmpty, 
//   IsString, 
//   IsUUID, 
//   IsArray, 
//   ValidateNested, 
//   IsNumber, 
//   IsIn,
//   IsOptional,
// } from 'class-validator';

// /* ==========================================================================
//    SHARED NESTED STRUCTURES
//    ========================================================================== */

// export class PhaseDataDto {
//   @ApiProperty({ example: 'C2' })
//   @IsNotEmpty()
//   @IsString()
//   phase_name: string;

//   @ApiProperty({ example: 296 })
//   @IsNotEmpty()
//   @IsNumber()
//   value: number;

//   @ApiProperty({ example: 'calculated', enum: ['manual', 'calculated'] })
//   @IsNotEmpty()
//   @IsString()
//   @IsIn(['manual', 'calculated'])
//   calculation_mode: string;

//   @ApiProperty({ 
//     example: 25, 
//     required: false,
//     description: 'Percentage value (only required when calculation_mode is "calculated")'
//   })
//   @IsOptional()
//   @IsNumber()
//   percentage?: number;
// }

// export class InputNodeDto {
//   @ApiProperty({ example: 'Manpower' })
//   @IsNotEmpty()
//   @IsString()
//   node_name: string;

//   @ApiProperty({ example: 37 })
//   @IsNotEmpty()
//   @IsNumber()
//   value: number;
// }

// /* ==========================================================================
//    1. CREATE PAYLOAD STRUCTURE (No IDs allowed)
//    ========================================================================== */

// export class CreateCostItemDto {
//   @ApiProperty({ example: 'For Executives' })
//   @IsNotEmpty()
//   @IsString()
//   name: string;

//   @ApiProperty({ type: [InputNodeDto] })
//   @IsArray()
//   @ValidateNested({ each: true })
//   @Type(() => InputNodeDto)
//   inputs: InputNodeDto[];

//   @ApiProperty({ example: 1480 })
//   @IsNotEmpty()
//   @IsNumber()
//   amount_value: number;

//   @ApiProperty({ type: [PhaseDataDto] })
//   @IsArray()
//   @ValidateNested({ each: true })
//   @Type(() => PhaseDataDto)
//   phasing: PhaseDataDto[];
// }

// export class CreateEntityGroupDto {
//   @ApiProperty({ example: 'ECL' })
//   @IsNotEmpty()
//   @IsString()
//   entity_name: string;

//   @ApiProperty({ type: [CreateCostItemDto] })
//   @IsArray()
//   @ValidateNested({ each: true })
//   @Type(() => CreateCostItemDto)
//   costItems: CreateCostItemDto[];
// }

// export class CreateBulkInvestmentDto {
//   @ApiProperty({ example: 'Chuperbhita Simlong OCP' })
//   @IsNotEmpty()
//   @IsString()
//   mine_name: string;

//   @ApiProperty({ example: 'e292ba94-1a22-441d-b8bc-fc6392019baa' })
//   @IsNotEmpty()
//   @IsUUID('4')
//   function_master_id: string;

//   @ApiProperty({ example: 'Residential buildings' })
//   @IsNotEmpty()
//   @IsString()
//   function_name: string;

//   @ApiProperty({ type: [CreateEntityGroupDto] })
//   @IsArray()
//   @ValidateNested({ each: true })
//   @Type(() => CreateEntityGroupDto)
//   entities: CreateEntityGroupDto[];
// }

// /* ==========================================================================
//    2. UPDATE PAYLOAD STRUCTURE (IDs are strictly REQUIRED)
//    ========================================================================== */

// export class UpdateCostItemDto {
//   @ApiProperty({ example: 'e39cb40d-d922-48a0-9750-cf91e5285741' })
//   @IsNotEmpty()
//   @IsUUID('4')
//   id: string;

//   @ApiProperty({ example: 'For Executives' })
//   @IsNotEmpty()
//   @IsString()
//   name: string;

//   @ApiProperty({ type: [InputNodeDto] })
//   @IsArray()
//   @ValidateNested({ each: true })
//   @Type(() => InputNodeDto)
//   inputs: InputNodeDto[];

//   @ApiProperty({ example: 1480 })
//   @IsNotEmpty()
//   @IsNumber()
//   amount_value: number;

//   @ApiProperty({ type: [PhaseDataDto] })
//   @IsArray()
//   @ValidateNested({ each: true })
//   @Type(() => PhaseDataDto)
//   phasing: PhaseDataDto[];
// }

// export class UpdateEntityGroupDto {
//   @ApiProperty({ example: 'ECL' })
//   @IsNotEmpty()
//   @IsString()
//   entity_name: string;

//   @ApiProperty({ type: [UpdateCostItemDto] })
//   @IsArray()
//   @ValidateNested({ each: true })
//   @Type(() => UpdateCostItemDto)
//   costItems: UpdateCostItemDto[];
// }

// export class UpdateBulkInvestmentDto {
//   @ApiProperty({ example: '83b9cfd4-6291-4cf5-9988-fa11cbe2d0bb' })
//   @IsNotEmpty()
//   @IsUUID('4')
//   mine_id: string;

//   @ApiProperty({ example: 'Chuperbhita Simlong OCP' })
//   @IsNotEmpty()
//   @IsString()
//   mine_name: string;

//   @ApiProperty({ example: 'e292ba94-1a22-441d-b8bc-fc6392019baa' })
//   @IsNotEmpty()
//   @IsUUID('4')
//   function_master_id: string;

//   @ApiProperty({ example: 'Residential buildings' })
//   @IsNotEmpty()
//   @IsString()
//   function_name: string;

//   @ApiProperty({ type: [UpdateEntityGroupDto] })
//   @IsArray()
//   @ValidateNested({ each: true })
//   @Type(() => UpdateEntityGroupDto)
//   entities: UpdateEntityGroupDto[];
// }

// /* ==========================================================================
//    3. DELETE PAYLOAD STRUCTURES
//    ========================================================================== */

// export class DeleteMineDto {
//   @ApiProperty({ 
//     example: '83b9cfd4-6291-4cf5-9988-fa11cbe2d0bb',
//     description: 'The UUID of the mine to delete'
//   })
//   @IsNotEmpty()
//   @IsUUID('4')
//   mine_id: string;
// }

// export class DeleteCostItemDto {
//   @ApiProperty({ 
//     example: 'e39cb40d-d922-48a0-9750-cf91e5285741',
//     description: 'The UUID of the cost item to delete'
//   })
//   @IsNotEmpty()
//   @IsUUID('4')
//   cost_item_id: string;

//   @ApiProperty({ 
//     example: '83b9cfd4-6291-4cf5-9988-fa11cbe2d0bb',
//     description: 'The UUID of the mine that the cost item belongs to'
//   })
//   @IsNotEmpty()
//   @IsUUID('4')
//   mine_id: string;
// }

// export class DownloadExcelDto {
//   @ApiProperty({ example: '1ccb745f-8591-4600-af8d-b76105b1366e' })
//   @IsNotEmpty()
//   @IsUUID('4')
//   mine_id: string;
// }


import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { 
  IsNotEmpty, 
  IsString, 
  IsUUID, 
  IsArray, 
  ValidateNested, 
  IsNumber, 
  IsIn,
  IsOptional,
} from 'class-validator';

/* ==========================================================================
   SHARED NESTED STRUCTURES
   ========================================================================== */

export class PhaseDataDto {
  @ApiProperty({ example: 'C2' })
  @IsNotEmpty()
  @IsString()
  phase_name: string;

  @ApiProperty({ example: 296 })
  @IsNotEmpty()
  @IsNumber()
  value: number;

  @ApiProperty({ example: 'calculated', enum: ['manual', 'calculated'] })
  @IsNotEmpty()
  @IsString()
  @IsIn(['manual', 'calculated'])
  calculation_mode: string;

  @ApiProperty({ 
    example: 25, 
    required: false,
    description: 'Percentage value (only required when calculation_mode is "calculated")'
  })
  @IsOptional()
  @IsNumber()
  percentage?: number;
}

export class InputNodeDto {
  @ApiProperty({ example: 'Manpower' })
  @IsNotEmpty()
  @IsString()
  node_name: string;

  @ApiProperty({ example: 37 })
  @IsNotEmpty()
  @IsNumber()
  value: number;
}

/* ==========================================================================
   1. CREATE PAYLOAD STRUCTURE (No IDs allowed)
   ========================================================================== */

export class CreateCostItemDto {
  @ApiProperty({ example: 'For Executives' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({ type: [InputNodeDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => InputNodeDto)
  inputs: InputNodeDto[];

  @ApiProperty({ example: 1480 })
  @IsNotEmpty()
  @IsNumber()
  amount_value: number;

  @ApiProperty({ type: [PhaseDataDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PhaseDataDto)
  phasing: PhaseDataDto[];
}

export class CreateEntityGroupDto {
  @ApiProperty({ example: 'ECL' })
  @IsNotEmpty()
  @IsString()
  entity_name: string;

  @ApiProperty({ 
    example: '8a6b192c-a75b-44c4-bc33-daf12804edad',
    required: false,
    description: 'Entity ID (optional for create, will be auto-generated if not provided)'
  })
  @IsOptional()
  @IsUUID('4')
  entity_id?: string;  // ← ADD THIS

  @ApiProperty({ type: [CreateCostItemDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateCostItemDto)
  costItems: CreateCostItemDto[];
}

export class CreateBulkInvestmentDto {
  @ApiProperty({ example: 'Chuperbhita Simlong OCP' })
  @IsNotEmpty()
  @IsString()
  mine_name: string;

  @ApiProperty({ example: 'e292ba94-1a22-441d-b8bc-fc6392019baa' })
  @IsNotEmpty()
  @IsUUID('4')
  function_master_id: string;

  @ApiProperty({ example: 'Residential buildings' })
  @IsNotEmpty()
  @IsString()
  function_name: string;

  @ApiProperty({ type: [CreateEntityGroupDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateEntityGroupDto)
  entities: CreateEntityGroupDto[];
}

/* ==========================================================================
   2. UPDATE PAYLOAD STRUCTURE (IDs are strictly REQUIRED)
   ========================================================================== */

export class UpdateCostItemDto {
  @ApiProperty({ example: 'e39cb40d-d922-48a0-9750-cf91e5285741' })
  @IsNotEmpty()
  @IsUUID('4')
  id: string;

  @ApiProperty({ example: 'For Executives' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({ type: [InputNodeDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => InputNodeDto)
  inputs: InputNodeDto[];

  @ApiProperty({ example: 1480 })
  @IsNotEmpty()
  @IsNumber()
  amount_value: number;

  @ApiProperty({ type: [PhaseDataDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PhaseDataDto)
  phasing: PhaseDataDto[];
}

export class UpdateEntityGroupDto {
  @ApiProperty({ example: 'ECL' })
  @IsNotEmpty()
  @IsString()
  entity_name: string;

  @ApiProperty({ 
    example: '8a6b192c-a75b-44c4-bc33-daf12804edad',
    required: false,
    description: 'Entity ID (required for update, optional for create)'
  })
  @IsOptional()
  @IsUUID('4')
  entity_id?: string;  // ← ADD THIS

  @ApiProperty({ type: [UpdateCostItemDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateCostItemDto)
  costItems: UpdateCostItemDto[];
}

export class UpdateBulkInvestmentDto {
  @ApiProperty({ example: '83b9cfd4-6291-4cf5-9988-fa11cbe2d0bb' })
  @IsNotEmpty()
  @IsUUID('4')
  mine_id: string;

  @ApiProperty({ example: 'Chuperbhita Simlong OCP' })
  @IsNotEmpty()
  @IsString()
  mine_name: string;

  @ApiProperty({ example: 'e292ba94-1a22-441d-b8bc-fc6392019baa' })
  @IsNotEmpty()
  @IsUUID('4')
  function_master_id: string;

  @ApiProperty({ example: 'Residential buildings' })
  @IsNotEmpty()
  @IsString()
  function_name: string;

  @ApiProperty({ type: [UpdateEntityGroupDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateEntityGroupDto)
  entities: UpdateEntityGroupDto[];
}

/* ==========================================================================
   3. DELETE PAYLOAD STRUCTURES
   ========================================================================== */

export class DeleteMineDto {
  @ApiProperty({ 
    example: '83b9cfd4-6291-4cf5-9988-fa11cbe2d0bb',
    description: 'The UUID of the mine to delete'
  })
  @IsNotEmpty()
  @IsUUID('4')
  mine_id: string;
}

export class DeleteCostItemDto {
  @ApiProperty({ 
    example: 'e39cb40d-d922-48a0-9750-cf91e5285741',
    description: 'The UUID of the cost item to delete'
  })
  @IsNotEmpty()
  @IsUUID('4')
  cost_item_id: string;

  @ApiProperty({ 
    example: '83b9cfd4-6291-4cf5-9988-fa11cbe2d0bb',
    description: 'The UUID of the mine that the cost item belongs to'
  })
  @IsNotEmpty()
  @IsUUID('4')
  mine_id: string;
}

export class DownloadExcelDto {
  @ApiProperty({ example: '1ccb745f-8591-4600-af8d-b76105b1366e' })
  @IsNotEmpty()
  @IsUUID('4')
  mine_id: string;
}