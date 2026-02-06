import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';

@Controller('appointments')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AppointmentsController {
  constructor(private readonly appointmentsService: AppointmentsService) {}

  @Get()
  @Roles('ADMIN', 'DOCTOR', 'NURSE', 'RECEPTIONIST')
  findAll(
    @Query('patientId') patientId?: string,
    @Query('doctorId') doctorId?: string,
    @Query('status') status?: string,
  ) {
    return this.appointmentsService.findAll(
      patientId ? +patientId : undefined,
      doctorId ? +doctorId : undefined,
      status,
    );
  }

  @Get('upcoming')
  @Roles('ADMIN', 'DOCTOR', 'NURSE', 'RECEPTIONIST')
  getUpcoming(@Query('patientId') patientId?: string) {
    return this.appointmentsService.getUpcomingAppointments(
      patientId ? +patientId : undefined,
    );
  }

  @Get('doctor/:doctorId/schedule')
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  getDoctorSchedule(
    @Param('doctorId') doctorId: string,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
  ) {
    return this.appointmentsService.getDoctorSchedule(
      +doctorId,
      new Date(startDate),
      new Date(endDate),
    );
  }

  @Get(':id')
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  findOne(@Param('id') id: string) {
    return this.appointmentsService.findOne(+id);
  }

  @Post()
  @Roles('ADMIN', 'RECEPTIONIST')
  create(@Body() createAppointmentDto: CreateAppointmentDto) {
    return this.appointmentsService.create(createAppointmentDto);
  }

  @Put(':id')
  @Roles('ADMIN', 'RECEPTIONIST', 'DOCTOR')
  update(@Param('id') id: string, @Body() updateAppointmentDto: UpdateAppointmentDto) {
    return this.appointmentsService.update(+id, updateAppointmentDto);
  }

  @Delete(':id')
  @Roles('ADMIN', 'RECEPTIONIST')
  remove(@Param('id') id: string) {
    return this.appointmentsService.remove(+id);
  }
}