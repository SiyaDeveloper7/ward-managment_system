import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { WardsService } from './wards.service';
import { CreateWardDto } from './dto/create-ward.dto';
import { UpdateWardDto } from './dto/update-ward.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';

@Controller('wards')
@UseGuards(JwtAuthGuard, RolesGuard)
export class WardsController {
  constructor(private readonly wardsService: WardsService) {}

  @Get()
  @Roles('ADMIN', 'DOCTOR', 'NURSE', 'RECEPTIONIST')
  findAll() {
    return this.wardsService.findAll();
  }

  @Get('statistics')
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  getStatistics() {
    return this.wardsService.getWardStatistics();
  }

  @Get(':id')
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  findOne(@Param('id') id: string) {
    return this.wardsService.findOne(+id);
  }

  @Post()
  @Roles('ADMIN')
  create(@Body() createWardDto: CreateWardDto) {
    return this.wardsService.create(createWardDto);
  }

  @Put(':id')
  @Roles('ADMIN')
  update(@Param('id') id: string, @Body() updateWardDto: UpdateWardDto) {
    return this.wardsService.update(+id, updateWardDto);
  }

  @Delete(':id')
  @Roles('ADMIN')
  remove(@Param('id') id: string) {
    return this.wardsService.remove(+id);
  }
}