import { IsInt, IsNotEmpty, IsString, IsBoolean, IsOptional } from 'class-validator';

export class CreateBedDto {
  @IsInt()
  @IsNotEmpty()
  wardId: number;

  @IsString()
  @IsNotEmpty()
  bedNumber: string;

  @IsBoolean()
  @IsOptional()
  isOccupied?: boolean;
}