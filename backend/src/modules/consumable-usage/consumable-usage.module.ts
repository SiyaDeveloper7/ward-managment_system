import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConsumableUsageService } from './consumable-usage.service';
import { ConsumableUsageController } from './consumable-usage.controller';
import { ConsumableUsage } from './entities/consumable-usage.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ConsumableUsage])],
  controllers: [ConsumableUsageController],
  providers: [ConsumableUsageService],
  exports: [ConsumableUsageService],
})
export class ConsumableUsageModule {}