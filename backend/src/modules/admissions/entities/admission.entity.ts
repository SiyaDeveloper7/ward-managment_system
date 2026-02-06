import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Patient } from '../../patients/entities/patient.entity';
import { Bed } from '../../beds/entities/bed.entity';
import { Doctor } from '../../doctors/entities/doctor.entity';

export enum AdmissionStatus {
  ADMITTED = 'ADMITTED',
  DISCHARGED = 'DISCHARGED',
  TRANSFERRED = 'TRANSFERRED',
}

@Entity('admissions')
export class Admission {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'patient_id' })
  patientId: number;

  @Column({ name: 'bed_id' })
  bedId: number;

  @Column({ name: 'doctor_id' })
  doctorId: number;

  @Column({ name: 'admission_date', type: 'datetime' })
  admissionDate: Date;

  @Column({ name: 'discharge_date', type: 'datetime', nullable: true })
  dischargeDate?: Date;

  @Column({
    type: 'enum',
    enum: AdmissionStatus,
    default: AdmissionStatus.ADMITTED,
  })
  status: AdmissionStatus;

  @Column({ name: 'reason_for_admission', type: 'text', nullable: true })
  reasonForAdmission?: string;

  @Column({ name: 'discharge_notes', type: 'text', nullable: true })
  dischargeNotes?: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @ManyToOne(() => Patient, (patient) => patient.admissions)
  @JoinColumn({ name: 'patient_id' })
  patient: Patient;

  @ManyToOne(() => Bed, (bed) => bed.admissions)
  @JoinColumn({ name: 'bed_id' })
  bed: Bed;

  @ManyToOne(() => Doctor, (doctor) => doctor.admissions)
  @JoinColumn({ name: 'doctor_id' })
  doctor: Doctor;
}