import { IsString, IsNotEmpty, IsEnum, IsOptional } from 'class-validator';
import { UserRole } from '../entities/role.entity';

export class CreateRoleDto {
  @IsEnum(UserRole)
  @IsNotEmpty()
  name: UserRole;

  @IsString()
  @IsOptional()
  description?: string;
}