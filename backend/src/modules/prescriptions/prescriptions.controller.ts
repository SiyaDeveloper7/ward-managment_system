import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { PrescriptionsService } from './prescriptions.service';
import { CreatePrescriptionDto } from './dto/create-prescription.dto';
import { UpdatePrescriptionDto } from './dto/update-prescription.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';

@Controller('prescriptions')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PrescriptionsController {
  constructor(private readonly prescriptionsService: PrescriptionsService) {}

  @Get()
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  findAll(
    @Query('patientId') patientId?: string,
    @Query('doctorId') doctorId?: string,
    @Query('activeOnly') activeOnly?: string,
  ) {
    return this.prescriptionsService.findAll(
      patientId ? +patientId : undefined,
      doctorId ? +doctorId : undefined,
      activeOnly === 'true',
    );
  }

  @Get('patient/:patientId')
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  getPatientPrescriptions(@Param('patientId') patientId: string) {
    return this.prescriptionsService.getPatientPrescriptions(+patientId);
  }

  @Get(':id')
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  findOne(@Param('id') id: string) {
    return this.prescriptionsService.findOne(+id);
  }

  @Post()
  @Roles('ADMIN', 'DOCTOR')
  create(@Body() createPrescriptionDto: CreatePrescriptionDto) {
    return this.prescriptionsService.create(createPrescriptionDto);
  }

  @Put(':id')
  @Roles('ADMIN', 'DOCTOR')
  update(@Param('id') id: string, @Body() updatePrescriptionDto: UpdatePrescriptionDto) {
    return this.prescriptionsService.update(+id, updatePrescriptionDto);
  }

  @Put(':id/deactivate')
  @Roles('ADMIN', 'DOCTOR')
  deactivate(@Param('id') id: string) {
    return this.prescriptionsService.deactivate(+id);
  }

  @Delete(':id')
  @Roles('ADMIN', 'DOCTOR')
  remove(@Param('id') id: string) {
    return this.prescriptionsService.remove(+id);
  }
}