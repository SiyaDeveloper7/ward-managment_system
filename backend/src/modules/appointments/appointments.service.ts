import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Appointment } from './entities/appointment.entity';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment)
    private appointmentsRepository: Repository<Appointment>,
  ) {}

  async findAll(patientId?: number, doctorId?: number, status?: string): Promise<Appointment[]> {
    const where: any = {};
    if (patientId) where.patientId = patientId;
    if (doctorId) where.doctorId = doctorId;
    if (status) where.status = status;

    return this.appointmentsRepository.find({
      where,
      relations: ['patient', 'doctor'],
      order: { appointmentDate: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Appointment> {
    const appointment = await this.appointmentsRepository.findOne({
      where: { id },
      relations: ['patient', 'doctor'],
    });
    if (!appointment) {
      throw new NotFoundException(`Appointment with ID ${id} not found`);
    }
    return appointment;
  }

  async create(createAppointmentDto: CreateAppointmentDto): Promise<Appointment> {
    const appointment = this.appointmentsRepository.create(createAppointmentDto);
    return this.appointmentsRepository.save(appointment);
  }

  async update(id: number, updateAppointmentDto: UpdateAppointmentDto): Promise<Appointment> {
    const appointment = await this.findOne(id);
    Object.assign(appointment, updateAppointmentDto);
    return this.appointmentsRepository.save(appointment);
  }

  async remove(id: number): Promise<void> {
    const appointment = await this.findOne(id);
    await this.appointmentsRepository.remove(appointment);
  }

  async getDoctorSchedule(doctorId: number, startDate: Date, endDate: Date): Promise<Appointment[]> {
    return this.appointmentsRepository.find({
      where: {
        doctorId,
        appointmentDate: Between(startDate, endDate),
      },
      relations: ['patient'],
      order: { appointmentDate: 'ASC' },
    });
  }

  async getUpcomingAppointments(patientId?: number): Promise<Appointment[]> {
    const where: any = {
      appointmentDate: new Date(),
      status: 'SCHEDULED',
    };
    if (patientId) where.patientId = patientId;

    return this.appointmentsRepository.find({
      where,
      relations: ['patient', 'doctor'],
      order: { appointmentDate: 'ASC' },
    });
  }
}