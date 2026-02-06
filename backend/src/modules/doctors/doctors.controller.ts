import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { DoctorsService } from './doctors.service';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';

@Controller('doctors')
@UseGuards(JwtAuthGuard, RolesGuard)
export class DoctorsController {
  constructor(private readonly doctorsService: DoctorsService) {}

  @Get()
  @Roles('ADMIN', 'DOCTOR', 'NURSE', 'RECEPTIONIST')
  findAll(@Query('search') search?: string, @Query('specialization') specialization?: string) {
    return this.doctorsService.findAll(search, specialization);
  }

  @Get(':id')
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  findOne(@Param('id') id: string) {
    return this.doctorsService.findOne(+id);
  }

  @Get('available/all')
  @Roles('ADMIN', 'DOCTOR', 'NURSE', 'RECEPTIONIST')
  getAvailable() {
    return this.doctorsService.getAvailableDoctors();
  }

  @Get('specialization/:specialization')
  @Roles('ADMIN', 'DOCTOR', 'NURSE', 'RECEPTIONIST')
  getBySpecialization(@Param('specialization') specialization: string) {
    return this.doctorsService.getDoctorsBySpecialization(specialization);
  }

  @Post()
  @Roles('ADMIN')
  create(@Body() createDoctorDto: CreateDoctorDto) {
    return this.doctorsService.create(createDoctorDto);
  }

  @Put(':id')
  @Roles('ADMIN')
  update(@Param('id') id: string, @Body() updateDoctorDto: UpdateDoctorDto) {
    return this.doctorsService.update(+id, updateDoctorDto);
  }

  @Delete(':id')
  @Roles('ADMIN')
  remove(@Param('id') id: string) {
    return this.doctorsService.remove(+id);
  }
}