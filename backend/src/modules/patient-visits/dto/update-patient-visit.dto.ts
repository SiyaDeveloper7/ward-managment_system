import { PartialType } from '@nestjs/mapped-types';
import { IsString, IsDateString, IsBoolean, IsOptional } from 'class-validator';
import { CreatePatientVisitDto } from './create-patient-visit.dto';

export class UpdatePatientVisitDto extends PartialType(CreatePatientVisitDto) {
  @IsDateString()
  @IsOptional()
  visitDate?: string;

  @IsString()
  @IsOptional()
  diagnosis?: string;

  @IsString()
  @IsOptional()
  symptoms?: string;

  @IsString()
  @IsOptional()
  notes?: string;

  @IsBoolean()
  @IsOptional()
  followUpRequired?: boolean;

  @IsDateString()
  @IsOptional()
  followUpDate?: string;
}