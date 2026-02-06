import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThrottlerModule } from '@nestjs/throttler';

// Modules
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { RolesModule } from './modules/roles/roles.module';
import { PatientsModule } from './modules/patients/patients.module';
import { DoctorsModule } from './modules/doctors/doctors.module';
import { NursesModule } from './modules/nurses/nurses.module';
import { WardsModule } from './modules/wards/wards.module';
import { BedsModule } from './modules/beds/beds.module';
import { AppointmentsModule } from './modules/appointments/appointments.module';
import { PatientVisitsModule } from './modules/patient-visits/patient-visits.module';
import { PrescriptionsModule } from './modules/prescriptions/prescriptions.module';
import { ConsumablesModule } from './modules/consumables/consumables.module';
import { ConsumableUsageModule } from './modules/consumable-usage/consumable-usage.module';
import { AdmissionsModule } from './modules/admissions/admissions.module';

// Entities
import { Role } from './modules/roles/entities/role.entity';
import { User } from './modules/users/entities/user.entity';
import { Patient } from './modules/patients/entities/patient.entity';
import { Doctor } from './modules/doctors/entities/doctor.entity';
import { Nurse } from './modules/nurses/entities/nurse.entity';
import { Ward } from './modules/wards/entities/ward.entity';
import { Bed } from './modules/beds/entities/bed.entity';
import { Appointment } from './modules/appointments/entities/appointment.entity';
import { PatientVisit } from './modules/patient-visits/entities/patient-visit.entity';
import { Prescription } from './modules/prescriptions/entities/prescription.entity';
import { Consumable } from './modules/consumables/entities/consumable.entity';
import { ConsumableUsage } from './modules/consumable-usage/entities/consumable-usage.entity';
import { Admission } from './modules/admissions/entities/admission.entity';

@Module({
  imports: [
    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // TypeORM Database Configuration
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_DATABASE'),
        entities: [
          Role,
          User,
          Patient,
          Doctor,
          Nurse,
          Ward,
          Bed,
          Appointment,
          PatientVisit,
          Prescription,
          Consumable,
          ConsumableUsage,
          Admission,
        ],
        synchronize: configService.get<string>('NODE_ENV') === 'development',
        logging: configService.get<string>('NODE_ENV') === 'development',
        timezone: '+00:00',
        charset: 'utf8mb4',
      }),
      inject: [ConfigService],
    }),

    // Rate Limiting
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => [
        {
          ttl: configService.get<number>('THROTTLE_TTL') || 60,
          limit: configService.get<number>('THROTTLE_LIMIT') || 100,
        },
      ],
      inject: [ConfigService],
    }),

    // Feature Modules
    AuthModule,
    UsersModule,
    RolesModule,
    PatientsModule,
    DoctorsModule,
    NursesModule,
    WardsModule,
    BedsModule,
    AppointmentsModule,
    PatientVisitsModule,
    PrescriptionsModule,
    ConsumablesModule,
    ConsumableUsageModule,
    AdmissionsModule,
  ],
})
export class AppModule {}