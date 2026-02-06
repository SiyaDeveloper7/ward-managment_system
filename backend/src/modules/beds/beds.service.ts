import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Bed } from './entities/bed.entity';
import { CreateBedDto } from './dto/create-bed.dto';
import { UpdateBedDto } from './dto/update-bed.dto';

@Injectable()
export class BedsService {
  constructor(
    @InjectRepository(Bed)
    private bedsRepository: Repository<Bed>,
  ) {}

  async findAll(wardId?: number): Promise<Bed[]> {
    const where: any = {};
    if (wardId) {
      where.wardId = wardId;
    }
    return this.bedsRepository.find({
      where,
      relations: ['ward', 'patient'],
    });
  }

  async findOne(id: number): Promise<Bed> {
    const bed = await this.bedsRepository.findOne({
      where: { id },
      relations: ['ward', 'patient'],
    });
    if (!bed) {
      throw new NotFoundException(`Bed with ID ${id} not found`);
    }
    return bed;
  }

  async create(createBedDto: CreateBedDto): Promise<Bed> {
    const bed = this.bedsRepository.create(createBedDto);
    return this.bedsRepository.save(bed);
  }

  async update(id: number, updateBedDto: UpdateBedDto): Promise<Bed> {
    const bed = await this.findOne(id);
    Object.assign(bed, updateBedDto);
    return this.bedsRepository.save(bed);
  }

  async remove(id: number): Promise<void> {
    const bed = await this.findOne(id);
    await this.bedsRepository.remove(bed);
  }

  async getAvailableBeds(wardId?: number): Promise<Bed[]> {
    const where: any = { isOccupied: false };
    if (wardId) {
      where.wardId = wardId;
    }
    return this.bedsRepository.find({
      where,
      relations: ['ward'],
    });
  }

  async getOccupiedBeds(wardId?: number): Promise<Bed[]> {
    const where: any = { isOccupied: true };
    if (wardId) {
      where.wardId = wardId;
    }
    return this.bedsRepository.find({
      where,
      relations: ['ward', 'patient'],
    });
  }

  async assignPatient(bedId: number, patientId: number): Promise<Bed> {
    const bed = await this.findOne(bedId);
    if (bed.isOccupied) {
      throw new NotFoundException(`Bed ${bedId} is already occupied`);
    }
    bed.isOccupied = true;
    bed.patientId = patientId;
    return this.bedsRepository.save(bed);
  }

  async releaseBed(bedId: number): Promise<Bed> {
    const bed = await this.findOne(bedId);
    bed.isOccupied = false;
    bed.patientId = null;
    return this.bedsRepository.save(bed);
  }
}