import { PartialType } from '@nestjs/mapped-types';
import { IsString, IsEnum, IsInt, IsOptional } from 'class-validator';
import { CreateWardDto } from './create-ward.dto';
import { WardType } from '../entities/ward.entity';

export class UpdateWardDto extends PartialType(CreateWardDto) {
  @IsString()
  @IsOptional()
  name?: string;

  @IsEnum(WardType)
  @IsOptional()
  type?: WardType;

  @IsInt()
  @IsOptional()
  capacity?: number;

  @IsInt()
  @IsOptional()
  floorNumber?: number;

  @IsString()
  @IsOptional()
  description?: string;
}