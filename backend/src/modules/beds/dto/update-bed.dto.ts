import { PartialType } from '@nestjs/mapped-types';
import { IsInt, IsString, IsBoolean, IsOptional } from 'class-validator';
import { CreateBedDto } from './create-bed.dto';

export class UpdateBedDto extends PartialType(CreateBedDto) {
  @IsString()
  @IsOptional()
  bedNumber?: string;

  @IsBoolean()
  @IsOptional()
  isOccupied?: boolean;
}