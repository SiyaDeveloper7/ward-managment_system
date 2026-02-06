import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { ConsumableUsage } from '../../consumable-usage/entities/consumable-usage.entity';

@Entity('consumables')
export class Consumable {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ type: 'int', default: 0 })
  quantity: number;

  @Column({ type: 'varchar', length: 50 })
  unit: string;

  @Column({ name: 'minimum_stock_level', type: 'int', default: 10 })
  minimumStockLevel: number;

  @Column({ type: 'varchar', length: 100, nullable: true })
  category?: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  supplier?: string;

  @Column({ name: 'unit_price', type: 'decimal', precision: 10, scale: 2, default: 0.00 })
  unitPrice: number;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @OneToMany(() => ConsumableUsage, (usage) => usage.consumable)
  usages: ConsumableUsage[];
}