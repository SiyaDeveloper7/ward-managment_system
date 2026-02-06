import { IsString, IsNotEmpty, IsEmail, IsInt, IsOptional, IsBoolean } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  username: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  passwordHash: string;

  @IsInt()
  @IsNotEmpty()
  roleId: number;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}