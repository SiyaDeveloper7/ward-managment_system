import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Admission, AdmissionStatus } from './entities/admission.entity';
import { CreateAdmissionDto } from './dto/create-admission.dto';
import { UpdateAdmissionDto } from './dto/update-admission.dto';

@Injectable()
export class AdmissionsService {
  constructor(
    @InjectRepository(Admission)
    private admissionsRepository: Repository<Admission>,
  ) {}

  async findAll(patientId?: number, wardId?: number, status?: string): Promise<Admission[]> {
    const where: any = {};
    if (patientId) where.patientId = patientId;
    if (status) where.status = status;

    const admissions = await this.admissionsRepository.find({
      where,
      relations: ['patient', 'bed', 'bed.ward', 'doctor'],
      order: { admissionDate: 'DESC' },
    });

    if (wardId) {
      return admissions.filter(admission => admission.bed.wardId === wardId);
    }

    return admissions;
  }

  async findOne(id: number): Promise<Admission> {
    const admission = await this.admissionsRepository.findOne({
      where: { id },
      relations: ['patient', 'bed', 'bed.ward', 'doctor'],
    });
    if (!admission) {
      throw new NotFoundException(`Admission with ID ${id} not found`);
    }
    return admission;
  }

  async create(createAdmissionDto: CreateAdmissionDto): Promise<Admission> {
    const admission = this.admissionsRepository.create({
      ...createAdmissionDto,
      admissionDate: new Date(),
    });
    return this.admissionsRepository.save(admission);
  }

  async update(id: number, updateAdmissionDto: UpdateAdmissionDto): Promise<Admission> {
    const admission = await this.findOne(id);
    Object.assign(admission, updateAdmissionDto);
    
    if (updateAdmissionDto.status === 'DISCHARGED' && !admission.dischargeDate) {
      admission.dischargeDate = new Date();
    }
    
    return this.admissionsRepository.save(admission);
  }

  async remove(id: number): Promise<void> {
    const admission = await this.findOne(id);
    await this.admissionsRepository.remove(admission);
  }

  async dischargePatient(id: number, dischargeNotes?: string): Promise<Admission> {
    const admission = await this.findOne(id);
    admission.status = AdmissionStatus.DISCHARGED;
    admission.dischargeDate = new Date();
    if (dischargeNotes) {
      admission.dischargeNotes = dischargeNotes;
    }
    return this.admissionsRepository.save(admission);
  }

  async getActiveAdmissions(): Promise<Admission[]> {
    return this.admissionsRepository.find({
      where: { status: AdmissionStatus.ADMITTED },
      relations: ['patient', 'bed', 'bed.ward', 'doctor'],
      order: { admissionDate: 'DESC' },
    });
  }

  async getWardOccupancy(wardId: number): Promise<any> {
    const admissions = await this.admissionsRepository.find({
      where: { status: AdmissionStatus.ADMITTED },
      relations: ['bed', 'bed.ward'],
    });

    const wardAdmissions = admissions.filter(a => a.bed.wardId === wardId);

    return {
      wardId,
      occupiedBeds: wardAdmissions.length,
      admissions: wardAdmissions,
    };
  }
}