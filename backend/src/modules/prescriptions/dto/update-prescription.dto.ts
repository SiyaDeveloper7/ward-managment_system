import { PartialType } from '@nestjs/mapped-types';
import { IsString, IsDateString, IsBoolean, IsOptional } from 'class-validator';
import { CreatePrescriptionDto } from './create-prescription.dto';

export class UpdatePrescriptionDto extends PartialType(CreatePrescriptionDto) {
  @IsString()
  @IsOptional()
  medication?: string;

  @IsString()
  @IsOptional()
  dosage?: string;

  @IsString()
  @IsOptional()
  frequency?: string;

  @IsString()
  @IsOptional()
  duration?: string;

  @IsString()
  @IsOptional()
  instructions?: string;

  @IsDateString()
  @IsOptional()
  prescribedDate?: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}