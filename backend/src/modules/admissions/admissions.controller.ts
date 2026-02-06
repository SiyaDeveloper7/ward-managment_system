import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { AdmissionsService } from './admissions.service';
import { CreateAdmissionDto } from './dto/create-admission.dto';
import { UpdateAdmissionDto } from './dto/update-admission.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';

@Controller('admissions')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AdmissionsController {
  constructor(private readonly admissionsService: AdmissionsService) {}

  @Get()
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  findAll(
    @Query('patientId') patientId?: string,
    @Query('wardId') wardId?: string,
    @Query('status') status?: string,
  ) {
    return this.admissionsService.findAll(
      patientId ? +patientId : undefined,
      wardId ? +wardId : undefined,
      status,
    );
  }

  @Get('active')
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  getActive() {
    return this.admissionsService.getActiveAdmissions();
  }

  @Get('ward/:wardId/occupancy')
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  getWardOccupancy(@Param('wardId') wardId: string) {
    return this.admissionsService.getWardOccupancy(+wardId);
  }

  @Get(':id')
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  findOne(@Param('id') id: string) {
    return this.admissionsService.findOne(+id);
  }

  @Post()
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  create(@Body() createAdmissionDto: CreateAdmissionDto) {
    return this.admissionsService.create(createAdmissionDto);
  }

  @Put(':id')
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  update(@Param('id') id: string, @Body() updateAdmissionDto: UpdateAdmissionDto) {
    return this.admissionsService.update(+id, updateAdmissionDto);
  }

  @Put(':id/discharge')
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  discharge(@Param('id') id: string, @Body('dischargeNotes') dischargeNotes?: string) {
    return this.admissionsService.dischargePatient(+id, dischargeNotes);
  }

  @Delete(':id')
  @Roles('ADMIN')
  remove(@Param('id') id: string) {
    return this.admissionsService.remove(+id);
  }
}