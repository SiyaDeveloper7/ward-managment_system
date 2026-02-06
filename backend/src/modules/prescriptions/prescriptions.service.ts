import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Prescription } from './entities/prescription.entity';
import { CreatePrescriptionDto } from './dto/create-prescription.dto';
import { UpdatePrescriptionDto } from './dto/update-prescription.dto';

@Injectable()
export class PrescriptionsService {
  constructor(
    @InjectRepository(Prescription)
    private prescriptionsRepository: Repository<Prescription>,
  ) {}

  async findAll(patientId?: number, doctorId?: number, activeOnly?: boolean): Promise<Prescription[]> {
    const where: any = {};
    if (patientId) where.patientId = patientId;
    if (doctorId) where.doctorId = doctorId;
    if (activeOnly) where.isActive = true;

    return this.prescriptionsRepository.find({
      where,
      relations: ['patient', 'doctor'],
      order: { prescribedDate: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Prescription> {
    const prescription = await this.prescriptionsRepository.findOne({
      where: { id },
      relations: ['patient', 'doctor'],
    });
    if (!prescription) {
      throw new NotFoundException(`Prescription with ID ${id} not found`);
    }
    return prescription;
  }

  async create(createPrescriptionDto: CreatePrescriptionDto): Promise<Prescription> {
    const prescription = this.prescriptionsRepository.create(createPrescriptionDto);
    return this.prescriptionsRepository.save(prescription);
  }

  async update(id: number, updatePrescriptionDto: UpdatePrescriptionDto): Promise<Prescription> {
    const prescription = await this.findOne(id);
    Object.assign(prescription, updatePrescriptionDto);
    return this.prescriptionsRepository.save(prescription);
  }

  async remove(id: number): Promise<void> {
    const prescription = await this.findOne(id);
    await this.prescriptionsRepository.remove(prescription);
  }

  async deactivate(id: number): Promise<Prescription> {
    const prescription = await this.findOne(id);
    prescription.isActive = false;
    return this.prescriptionsRepository.save(prescription);
  }

  async getPatientPrescriptions(patientId: number): Promise<Prescription[]> {
    return this.prescriptionsRepository.find({
      where: { patientId, isActive: true },
      relations: ['doctor'],
      order: { prescribedDate: 'DESC' },
    });
  }
}