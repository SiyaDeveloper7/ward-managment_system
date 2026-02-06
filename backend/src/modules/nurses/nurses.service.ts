import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Nurse } from './entities/nurse.entity';
import { CreateNurseDto } from './dto/create-nurse.dto';
import { UpdateNurseDto } from './dto/update-nurse.dto';

@Injectable()
export class NursesService {
  constructor(
    @InjectRepository(Nurse)
    private nursesRepository: Repository<Nurse>,
  ) {}

  async findAll(search?: string, wardId?: number): Promise<Nurse[]> {
    const where: any = {};
    
    if (search) {
      where.firstName = Like(`%${search}%`);
    }
    
    if (wardId) {
      where.assignedWardId = wardId;
    }

    return this.nursesRepository.find({
      where,
      relations: ['user', 'assignedWard'],
    });
  }

  async findOne(id: number): Promise<Nurse> {
    const nurse = await this.nursesRepository.findOne({
      where: { id },
      relations: ['user', 'assignedWard', 'consumableUsages'],
    });
    if (!nurse) {
      throw new NotFoundException(`Nurse with ID ${id} not found`);
    }
    return nurse;
  }

  async create(createNurseDto: CreateNurseDto): Promise<Nurse> {
    const nurse = this.nursesRepository.create(createNurseDto);
    return this.nursesRepository.save(nurse);
  }

  async update(id: number, updateNurseDto: UpdateNurseDto): Promise<Nurse> {
    const nurse = await this.findOne(id);
    Object.assign(nurse, updateNurseDto);
    return this.nursesRepository.save(nurse);
  }

  async remove(id: number): Promise<void> {
    const nurse = await this.findOne(id);
    await this.nursesRepository.remove(nurse);
  }

  async getAvailableNurses(): Promise<Nurse[]> {
    return this.nursesRepository.find({
      where: { isAvailable: true },
      relations: ['user', 'assignedWard'],
    });
  }

  async getNursesByWard(wardId: number): Promise<Nurse[]> {
    return this.nursesRepository.find({
      where: { assignedWardId: wardId },
      relations: ['user', 'assignedWard'],
    });
  }

  async assignToWard(nurseId: number, wardId: number): Promise<Nurse> {
    const nurse = await this.findOne(nurseId);
    nurse.assignedWardId = wardId;
    return this.nursesRepository.save(nurse);
  }
}