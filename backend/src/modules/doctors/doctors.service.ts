import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Doctor } from './entities/doctor.entity';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';

@Injectable()
export class DoctorsService {
  constructor(
    @InjectRepository(Doctor)
    private doctorsRepository: Repository<Doctor>,
  ) {}

  async findAll(search?: string, specialization?: string): Promise<Doctor[]> {
    const where: any = {};
    
    if (search) {
      where.firstName = Like(`%${search}%`);
    }
    
    if (specialization) {
      where.specialization = specialization;
    }

    return this.doctorsRepository.find({
      where,
      relations: ['user'],
    });
  }

  async findOne(id: number): Promise<Doctor> {
    const doctor = await this.doctorsRepository.findOne({
      where: { id },
      relations: ['user', 'appointments', 'visits', 'prescriptions', 'admissions'],
    });
    if (!doctor) {
      throw new NotFoundException(`Doctor with ID ${id} not found`);
    }
    return doctor;
  }

  async create(createDoctorDto: CreateDoctorDto): Promise<Doctor> {
    const doctor = this.doctorsRepository.create(createDoctorDto);
    return this.doctorsRepository.save(doctor);
  }

  async update(id: number, updateDoctorDto: UpdateDoctorDto): Promise<Doctor> {
    const doctor = await this.findOne(id);
    Object.assign(doctor, updateDoctorDto);
    return this.doctorsRepository.save(doctor);
  }

  async remove(id: number): Promise<void> {
    const doctor = await this.findOne(id);
    await this.doctorsRepository.remove(doctor);
  }

  async getAvailableDoctors(): Promise<Doctor[]> {
    return this.doctorsRepository.find({
      where: { isAvailable: true },
      relations: ['user'],
    });
  }

  async getDoctorsBySpecialization(specialization: string): Promise<Doctor[]> {
    return this.doctorsRepository.find({
      where: { specialization, isAvailable: true },
      relations: ['user'],
    });
  }
}