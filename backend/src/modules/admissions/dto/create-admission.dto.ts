import { IsInt, IsNotEmpty, IsString, IsOptional, IsEnum } from 'class-validator';
import { AdmissionStatus } from '../entities/admission.entity';

export class CreateAdmissionDto {
  @IsInt()
  @IsNotEmpty()
  patientId: number;

  @IsInt()
  @IsNotEmpty()
  bedId: number;

  @IsInt()
  @IsNotEmpty()
  doctorId: number;

  @IsString()
  @IsOptional()
  reasonForAdmission?: string;

  @IsEnum(AdmissionStatus)
  @IsOptional()
  status?: AdmissionStatus;
}