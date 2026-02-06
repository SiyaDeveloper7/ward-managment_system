import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { BedsService } from './beds.service';
import { CreateBedDto } from './dto/create-bed.dto';
import { UpdateBedDto } from './dto/update-bed.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';

@Controller('beds')
@UseGuards(JwtAuthGuard, RolesGuard)
export class BedsController {
  constructor(private readonly bedsService: BedsService) {}

  @Get()
  @Roles('ADMIN', 'DOCTOR', 'NURSE', 'RECEPTIONIST')
  findAll(@Query('wardId') wardId?: string) {
    return this.bedsService.findAll(wardId ? +wardId : undefined);
  }

  @Get('available')
  @Roles('ADMIN', 'DOCTOR', 'NURSE', 'RECEPTIONIST')
  getAvailable(@Query('wardId') wardId?: string) {
    return this.bedsService.getAvailableBeds(wardId ? +wardId : undefined);
  }

  @Get('occupied')
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  getOccupied(@Query('wardId') wardId?: string) {
    return this.bedsService.getOccupiedBeds(wardId ? +wardId : undefined);
  }

  @Get(':id')
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  findOne(@Param('id') id: string) {
    return this.bedsService.findOne(+id);
  }

  @Post()
  @Roles('ADMIN')
  create(@Body() createBedDto: CreateBedDto) {
    return this.bedsService.create(createBedDto);
  }

  @Put(':id')
  @Roles('ADMIN')
  update(@Param('id') id: string, @Body() updateBedDto: UpdateBedDto) {
    return this.bedsService.update(+id, updateBedDto);
  }

  @Put(':id/assign/:patientId')
  @Roles('ADMIN', 'NURSE')
  assignPatient(@Param('id') id: string, @Param('patientId') patientId: string) {
    return this.bedsService.assignPatient(+id, +patientId);
  }

  @Put(':id/release')
  @Roles('ADMIN', 'NURSE')
  releaseBed(@Param('id') id: string) {
    return this.bedsService.releaseBed(+id);
  }

  @Delete(':id')
  @Roles('ADMIN')
  remove(@Param('id') id: string) {
    return this.bedsService.remove(+id);
  }
}