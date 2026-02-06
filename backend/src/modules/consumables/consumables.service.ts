import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Consumable } from './entities/consumable.entity';
import { CreateConsumableDto } from './dto/create-consumable.dto';
import { UpdateConsumableDto } from './dto/update-consumable.dto';

@Injectable()
export class ConsumablesService {
  constructor(
    @InjectRepository(Consumable)
    private consumablesRepository: Repository<Consumable>,
  ) {}

  async findAll(category?: string, lowStock?: boolean): Promise<Consumable[]> {
    const query = this.consumablesRepository.createQueryBuilder('consumable');

    if (category) {
      query.andWhere('consumable.category = :category', { category });
    }

    if (lowStock) {
      query.andWhere('consumable.quantity <= consumable.minimumStockLevel');
    }

    return query.orderBy('consumable.name', 'ASC').getMany();
  }

  async findOne(id: number): Promise<Consumable> {
    const consumable = await this.consumablesRepository.findOne({
      where: { id },
    });
    if (!consumable) {
      throw new NotFoundException(`Consumable with ID ${id} not found`);
    }
    return consumable;
  }

  async create(createConsumableDto: CreateConsumableDto): Promise<Consumable> {
    const consumable = this.consumablesRepository.create(createConsumableDto);
    return this.consumablesRepository.save(consumable);
  }

  async update(id: number, updateConsumableDto: UpdateConsumableDto): Promise<Consumable> {
    const consumable = await this.findOne(id);
    Object.assign(consumable, updateConsumableDto);
    return this.consumablesRepository.save(consumable);
  }

  async remove(id: number): Promise<void> {
    const consumable = await this.findOne(id);
    consumable.isActive = false;
    await this.consumablesRepository.save(consumable);
  }

  async updateStock(id: number, quantityChange: number): Promise<Consumable> {
    const consumable = await this.findOne(id);
    consumable.quantity += quantityChange;
    if (consumable.quantity < 0) {
      throw new NotFoundException(`Insufficient stock for ${consumable.name}`);
    }
    return this.consumablesRepository.save(consumable);
  }

  async getLowStockItems(): Promise<Consumable[]> {
    return this.consumablesRepository.find({
      where: {
        isActive: true,
      },
    }).then(items => 
      items.filter(item => item.quantity <= item.minimumStockLevel)
    );
  }

  async getCategoryStatistics(): Promise<any[]> {
    const items = await this.consumablesRepository.find({
      where: { isActive: true },
    });

    const categoryStats = new Map<string, { count: number; totalValue: number; totalQuantity: number }>();

    items.forEach(item => {
      const category = item.category || 'Uncategorized';
      const existing = categoryStats.get(category) || { count: 0, totalValue: 0, totalQuantity: 0 };
      existing.count++;
      existing.totalValue += item.quantity * item.unitPrice;
      existing.totalQuantity += item.quantity;
      categoryStats.set(category, existing);
    });

    return Array.from(categoryStats.entries()).map(([category, stats]) => ({
      category,
      itemCount: stats.count,
      totalValue: stats.totalValue,
      totalQuantity: stats.totalQuantity,
    }));
  }
}