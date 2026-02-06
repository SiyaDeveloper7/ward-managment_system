import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { PatientVisitsService } from './patient-visits.service';
import { CreatePatientVisitDto } from './dto/create-patient-visit.dto';
import { UpdatePatientVisitDto } from './dto/update-patient-visit.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';

@Controller('patient-visits')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PatientVisitsController {
  constructor(private readonly patientVisitsService: PatientVisitsService) {}

  @Get()
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  findAll(@Query('patientId') patientId?: string, @Query('doctorId') doctorId?: string) {
    return this.patientVisitsService.findAll(
      patientId ? +patientId : undefined,
      doctorId ? +doctorId : undefined,
    );
  }

  @Get('history/:patientId')
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  getHistory(@Param('patientId') patientId: string) {
    return this.patientVisitsService.getPatientHistory(+patientId);
  }

  @Get('follow-up')
  @Roles('ADMIN', 'DOCTOR')
  getFollowUps(@Query('doctorId') doctorId?: string) {
    return this.patientVisitsService.getVisitsNeedingFollowUp(
      doctorId ? +doctorId : undefined,
    );
  }

  @Get(':id')
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  findOne(@Param('id') id: string) {
    return this.patientVisitsService.findOne(+id);
  }

  @Post()
  @Roles('ADMIN', 'DOCTOR')
  create(@Body() createPatientVisitDto: CreatePatientVisitDto) {
    return this.patientVisitsService.create(createPatientVisitDto);
  }

  @Put(':id')
  @Roles('ADMIN', 'DOCTOR')
  update(@Param('id') id: string, @Body() updatePatientVisitDto: UpdatePatientVisitDto) {
    return this.patientVisitsService.update(+id, updatePatientVisitDto);
  }

  @Delete(':id')
  @Roles('ADMIN', 'DOCTOR')
  remove(@Param('id') id: string) {
    return this.patientVisitsService.remove(+id);
  }
}