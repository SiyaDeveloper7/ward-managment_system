import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PatientVisitsService } from './patient-visits.service';
import { PatientVisitsController } from './patient-visits.controller';
import { PatientVisit } from './entities/patient-visit.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PatientVisit])],
  controllers: [PatientVisitsController],
  providers: [PatientVisitsService],
  exports: [PatientVisitsService],
})
export class PatientVisitsModule {}