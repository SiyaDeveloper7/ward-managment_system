import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Bed } from '../../beds/entities/bed.entity';
import { Nurse } from '../../nurses/entities/nurse.entity';

export enum WardType {
  GENERAL = 'GENERAL',
  ICU = 'ICU',
  EMERGENCY = 'EMERGENCY',
  PEDIATRIC = 'PEDIATRIC',
  MATERNITY = 'MATERNITY',
  SURGERY = 'SURGERY',
  ISOLATION = 'ISOLATION',
}

@Entity('wards')
export class Ward {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 50, unique: true })
  name: string;

  @Column({
    type: 'enum',
    enum: WardType,
  })
  type: WardType;

  @Column({ type: 'int' })
  capacity: number;

  @Column({ name: 'floor_number', type: 'int' })
  floorNumber: number;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @OneToMany(() => Bed, (bed) => bed.ward)
  beds: Bed[];

  @OneToMany(() => Nurse, (nurse) => nurse.assignedWard)
  nurses: Nurse[];
}