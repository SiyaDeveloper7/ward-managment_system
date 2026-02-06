import { IsInt, IsNotEmpty, IsString, IsOptional, IsDateString } from 'class-validator';

export class CreateConsumableUsageDto {
  @IsInt()
  @IsNotEmpty()
  consumableId: number;

  @IsInt()
  @IsNotEmpty()
  patientId: number;

  @IsInt()
  @IsNotEmpty()
  quantity: number;

  @IsDateString()
  @IsOptional()
  usageDate?: string;

  @IsString()
  @IsOptional()
  notes?: string;

  @IsInt()
  @IsOptional()
  usedBy?: number;
}