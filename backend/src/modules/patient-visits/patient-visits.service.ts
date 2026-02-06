import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PatientVisit } from './entities/patient-visit.entity';
import { CreatePatientVisitDto } from './dto/create-patient-visit.dto';
import { UpdatePatientVisitDto } from './dto/update-patient-visit.dto';

@Injectable()
export class PatientVisitsService {
  constructor(
    @InjectRepository(PatientVisit)
    private patientVisitsRepository: Repository<PatientVisit>,
  ) {}

  async findAll(patientId?: number, doctorId?: number): Promise<PatientVisit[]> {
    const where: any = {};
    if (patientId) where.patientId = patientId;
    if (doctorId) where.doctorId = doctorId;

    return this.patientVisitsRepository.find({
      where,
      relations: ['patient', 'doctor'],
      order: { visitDate: 'DESC' },
    });
  }

  async findOne(id: number): Promise<PatientVisit> {
    const visit = await this.patientVisitsRepository.findOne({
      where: { id },
      relations: ['patient', 'doctor'],
    });
    if (!visit) {
      throw new NotFoundException(`Patient visit with ID ${id} not found`);
    }
    return visit;
  }

  async create(createPatientVisitDto: CreatePatientVisitDto): Promise<PatientVisit> {
    const visit = this.patientVisitsRepository.create(createPatientVisitDto);
    return this.patientVisitsRepository.save(visit);
  }

  async update(id: number, updatePatientVisitDto: UpdatePatientVisitDto): Promise<PatientVisit> {
    const visit = await this.findOne(id);
    Object.assign(visit, updatePatientVisitDto);
    return this.patientVisitsRepository.save(visit);
  }

  async remove(id: number): Promise<void> {
    const visit = await this.findOne(id);
    await this.patientVisitsRepository.remove(visit);
  }

  async getPatientHistory(patientId: number): Promise<PatientVisit[]> {
    return this.patientVisitsRepository.find({
      where: { patientId },
      relations: ['doctor'],
      order: { visitDate: 'DESC' },
    });
  }

  async getVisitsNeedingFollowUp(doctorId?: number): Promise<PatientVisit[]> {
    const where: any = {
      followUpRequired: true,
      followUpDate: new Date(),
    };
    if (doctorId) where.doctorId = doctorId;

    return this.patientVisitsRepository.find({
      where,
      relations: ['patient', 'doctor'],
      order: { followUpDate: 'ASC' },
    });
  }
}