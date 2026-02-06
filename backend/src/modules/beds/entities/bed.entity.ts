import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Ward } from '../../wards/entities/ward.entity';
import { Patient } from '../../patients/entities/patient.entity';
import { Admission } from '../../admissions/entities/admission.entity';

@Entity('beds')
export class Bed {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'ward_id' })
  wardId: number;

  @Column({ name: 'bed_number', type: 'varchar', length: 10 })
  bedNumber: string;

  @Column({ name: 'is_occupied', type: 'boolean', default: false })
  isOccupied: boolean;

  @Column({ name: 'patient_id', nullable: true })
  patientId?: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @ManyToOne(() => Ward, (ward) => ward.beds)
  @JoinColumn({ name: 'ward_id' })
  ward: Ward;

  @ManyToOne(() => Patient, { nullable: true })
  @JoinColumn({ name: 'patient_id' })
  patient?: Patient;

  @OneToMany(() => Admission, (admission) => admission.bed)
  admissions: Admission[];
}