import { PartialType } from '@nestjs/mapped-types';
import { IsString, IsInt, IsNumber, IsOptional, IsPositive, Min } from 'class-validator';
import { CreateConsumableDto } from './create-consumable.dto';

export class UpdateConsumableDto extends PartialType(CreateConsumableDto) {
  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsInt()
  @Min(0)
  @IsOptional()
  quantity?: number;

  @IsString()
  @IsOptional()
  unit?: string;

  @IsInt()
  @Min(0)
  @IsOptional()
  minimumStockLevel?: number;

  @IsString()
  @IsOptional()
  category?: string;

  @IsString()
  @IsOptional()
  supplier?: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  @IsOptional()
  unitPrice?: number;
}