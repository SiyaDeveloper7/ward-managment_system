import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConsumableUsage } from './entities/consumable-usage.entity';
import { CreateConsumableUsageDto } from './dto/create-consumable-usage.dto';

@Injectable()
export class ConsumableUsageService {
  constructor(
    @InjectRepository(ConsumableUsage)
    private consumableUsageRepository: Repository<ConsumableUsage>,
  ) {}

  async findAll(patientId?: number, consumableId?: number): Promise<ConsumableUsage[]> {
    const where: any = {};
    if (patientId) where.patientId = patientId;
    if (consumableId) where.consumableId = consumableId;

    return this.consumableUsageRepository.find({
      where,
      relations: ['consumable', 'patient', 'user'],
      order: { usageDate: 'DESC' },
    });
  }

  async findOne(id: number): Promise<ConsumableUsage> {
    const usage = await this.consumableUsageRepository.findOne({
      where: { id },
      relations: ['consumable', 'patient', 'user'],
    });
    if (!usage) {
      throw new NotFoundException(`Consumable usage with ID ${id} not found`);
    }
    return usage;
  }

  async create(createConsumableUsageDto: CreateConsumableUsageDto): Promise<ConsumableUsage> {
    const usage = this.consumableUsageRepository.create({
      ...createConsumableUsageDto,
      usageDate: new Date(),
    });
    return this.consumableUsageRepository.save(usage);
  }

  async getPatientUsageHistory(patientId: number): Promise<ConsumableUsage[]> {
    return this.consumableUsageRepository.find({
      where: { patientId },
      relations: ['consumable', 'user'],
      order: { usageDate: 'DESC' },
    });
  }

  async getConsumableUsageReport(consumableId: number, startDate: Date, endDate: Date): Promise<ConsumableUsage[]> {
    return this.consumableUsageRepository.find({
      where: {
        consumableId,
        usageDate: {
          $gte: startDate,
          $lte: endDate,
        } as any,
      },
      relations: ['patient', 'user'],
      order: { usageDate: 'DESC' },
    });
  }
}