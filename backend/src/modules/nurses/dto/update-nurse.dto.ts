import { PartialType } from '@nestjs/mapped-types';
import { IsString, IsBoolean, IsOptional, IsInt, IsEmail } from 'class-validator';
import { CreateNurseDto } from './create-nurse.dto';

export class UpdateNurseDto extends PartialType(CreateNurseDto) {
  @IsString()
  @IsOptional()
  firstName?: string;

  @IsString()
  @IsOptional()
  lastName?: string;

  @IsString()
  @IsOptional()
  contactNumber?: string;

  @IsString()
  @IsEmail()
  @IsOptional()
  email?: string;

  @IsInt()
  @IsOptional()
  assignedWardId?: number;

  @IsBoolean()
  @IsOptional()
  isAvailable?: boolean;
}