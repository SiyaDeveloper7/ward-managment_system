import { PartialType } from '@nestjs/mapped-types';
import { IsString, IsEnum, IsOptional } from 'class-validator';
import { CreateAdmissionDto } from './create-admission.dto';
import { AdmissionStatus } from '../entities/admission.entity';

export class UpdateAdmissionDto extends PartialType(CreateAdmissionDto) {
  @IsString()
  @IsOptional()
  reasonForAdmission?: string;

  @IsEnum(AdmissionStatus)
  @IsOptional()
  status?: AdmissionStatus;

  @IsString()
  @IsOptional()
  dischargeNotes?: string;
}