import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { NursesService } from './nurses.service';
import { CreateNurseDto } from './dto/create-nurse.dto';
import { UpdateNurseDto } from './dto/update-nurse.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';

@Controller('nurses')
@UseGuards(JwtAuthGuard, RolesGuard)
export class NursesController {
  constructor(private readonly nursesService: NursesService) {}

  @Get()
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  findAll(@Query('search') search?: string, @Query('wardId') wardId?: string) {
    return this.nursesService.findAll(search, wardId ? +wardId : undefined);
  }

  @Get(':id')
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  findOne(@Param('id') id: string) {
    return this.nursesService.findOne(+id);
  }

  @Get('available/all')
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  getAvailable() {
    return this.nursesService.getAvailableNurses();
  }

  @Get('ward/:wardId')
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  getByWard(@Param('wardId') wardId: string) {
    return this.nursesService.getNursesByWard(+wardId);
  }

  @Post()
  @Roles('ADMIN')
  create(@Body() createNurseDto: CreateNurseDto) {
    return this.nursesService.create(createNurseDto);
  }

  @Put(':id')
  @Roles('ADMIN')
  update(@Param('id') id: string, @Body() updateNurseDto: UpdateNurseDto) {
    return this.nursesService.update(+id, updateNurseDto);
  }

  @Put(':id/assign-ward/:wardId')
  @Roles('ADMIN')
  assignToWard(@Param('id') id: string, @Param('wardId') wardId: string) {
    return this.nursesService.assignToWard(+id, +wardId);
  }

  @Delete(':id')
  @Roles('ADMIN')
  remove(@Param('id') id: string) {
    return this.nursesService.remove(+id);
  }
}