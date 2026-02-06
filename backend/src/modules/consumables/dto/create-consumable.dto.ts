import { IsString, IsNotEmpty, IsInt, IsNumber, IsBoolean, IsOptional, IsPositive, Min } from 'class-validator';

export class CreateConsumableDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsInt()
  @Min(0)
  @IsOptional()
  quantity?: number;

  @IsString()
  @IsNotEmpty()
  unit: string;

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