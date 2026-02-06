import { IsString, IsNotEmpty, IsBoolean, IsOptional, IsInt, IsEmail } from 'class-validator';

export class CreateNurseDto {
  @IsInt()
  @IsNotEmpty()
  userId: number;

  @IsString()
  @IsNotEmpty()
  firstName: string;

  @IsString()
  @IsNotEmpty()
  lastName: string;

  @IsString()
  @IsNotEmpty()
  licenseNumber: string;

  @IsString()
  @IsNotEmpty()
  contactNumber: string;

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