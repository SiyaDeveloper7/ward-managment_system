import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Consumable } from '../../consumables/entities/consumable.entity';
import { Patient } from '../../patients/entities/patient.entity';
import { User } from '../../users/entities/user.entity';

@Entity('consumable_usage')
export class ConsumableUsage {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'consumable_id' })
  consumableId: number;

  @Column({ name: 'patient_id' })
  patientId: number;

  @Column({ type: 'int' })
  quantity: number;

  @Column({ name: 'usage_date', type: 'datetime' })
  usageDate: Date;

  @Column({ name: 'used_by' })
  usedBy: number;

  @Column({ type: 'text', nullable: true })
  notes?: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ManyToOne(() => Consumable, (consumable) => consumable.usages)
  @JoinColumn({ name: 'consumable_id' })
  consumable: Consumable;

  @ManyToOne(() => Patient)
  @JoinColumn({ name: 'patient_id' })
  patient: Patient;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'used_by' })
  user: User;
}