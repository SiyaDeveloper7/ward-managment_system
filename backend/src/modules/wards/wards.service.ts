import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ward } from './entities/ward.entity';
import { CreateWardDto } from './dto/create-ward.dto';
import { UpdateWardDto } from './dto/update-ward.dto';

@Injectable()
export class WardsService {
  constructor(
    @InjectRepository(Ward)
    private wardsRepository: Repository<Ward>,
  ) {}

  async findAll(): Promise<Ward[]> {
    return this.wardsRepository.find({
      where: { isActive: true },
      relations: ['beds', 'nurses'],
    });
  }

  async findOne(id: number): Promise<Ward> {
    const ward = await this.wardsRepository.findOne({
      where: { id },
      relations: ['beds', 'nurses'],
    });
    if (!ward) {
      throw new NotFoundException(`Ward with ID ${id} not found`);
    }
    return ward;
  }

  async create(createWardDto: CreateWardDto): Promise<Ward> {
    const ward = this.wardsRepository.create(createWardDto);
    return this.wardsRepository.save(ward);
  }

  async update(id: number, updateWardDto: UpdateWardDto): Promise<Ward> {
    const ward = await this.findOne(id);
    Object.assign(ward, updateWardDto);
    return this.wardsRepository.save(ward);
  }

  async remove(id: number): Promise<void> {
    const ward = await this.findOne(id);
    ward.isActive = false;
    await this.wardsRepository.save(ward);
  }

  async getWardStatistics() {
    const wards = await this.wardsRepository.find({
      where: { isActive: true },
      relations: ['beds'],
    });

    return wards.map(ward => ({
      id: ward.id,
      name: ward.name,
      type: ward.type,
      capacity: ward.capacity,
      totalBeds: ward.beds.length,
      occupiedBeds: ward.beds.filter(bed => bed.isOccupied).length,
      availableBeds: ward.beds.filter(bed => !bed.isOccupied).length,
      occupancyRate: ward.beds.length > 0 
        ? Math.round((ward.beds.filter(bed => bed.isOccupied).length / ward.beds.length) * 100) 
        : 0,
    }));
  }
}