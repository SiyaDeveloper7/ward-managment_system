import { IsString, IsNotEmpty, IsEnum, IsInt, IsOptional } from 'class-validator';
import { WardType } from '../entities/ward.entity';

export class CreateWardDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEnum(WardType)
  @IsNotEmpty()
  type: WardType;

  @IsInt()
  @IsNotEmpty()
  capacity: number;

  @IsInt()
  @IsNotEmpty()
  floorNumber: number;

  @IsString()
  @IsOptional()
  description?: string;
}