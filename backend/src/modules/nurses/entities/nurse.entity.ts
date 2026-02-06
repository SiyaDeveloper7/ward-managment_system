import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Ward } from '../../wards/entities/ward.entity';
import { ConsumableUsage } from '../../consumable-usage/entities/consumable-usage.entity';

@Entity('nurses')
export class Nurse {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'user_id' })
  userId: number;

  @Column({ type: 'varchar', length: 50 })
  firstName: string;

  @Column({ type: 'varchar', length: 50 })
  lastName: string;

  @Column({ name: 'license_number', type: 'varchar', length: 50, unique: true })
  licenseNumber: string;

  @Column({ name: 'contact_number', type: 'varchar', length: 20 })
  contactNumber: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  email?: string;

  @Column({ name: 'assigned_ward_id', nullable: true })
  assignedWardId?: number;

  @Column({ name: 'is_available', type: 'boolean', default: true })
  isAvailable: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Ward, { nullable: true })
  @JoinColumn({ name: 'assigned_ward_id' })
  assignedWard?: Ward;

  @OneToMany(() => ConsumableUsage, (usage) => usage.usedBy)
  consumableUsages: ConsumableUsage[];
}