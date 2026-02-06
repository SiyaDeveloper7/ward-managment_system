import { Controller, Get, Post, Body, Param, Query, UseGuards, Request } from '@nestjs/common';
import { ConsumableUsageService } from './consumable-usage.service';
import { CreateConsumableUsageDto } from './dto/create-consumable-usage.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';

@Controller('consumable-usage')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ConsumableUsageController {
  constructor(private readonly consumableUsageService: ConsumableUsageService) {}

  @Get()
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  findAll(@Query('patientId') patientId?: string, @Query('consumableId') consumableId?: string) {
    return this.consumableUsageService.findAll(
      patientId ? +patientId : undefined,
      consumableId ? +consumableId : undefined,
    );
  }

  @Get('patient/:patientId')
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  getPatientHistory(@Param('patientId') patientId: string) {
    return this.consumableUsageService.getPatientUsageHistory(+patientId);
  }

  @Get('consumable/:consumableId/report')
  @Roles('ADMIN', 'NURSE')
  getConsumableReport(
    @Param('consumableId') consumableId: string,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
  ) {
    return this.consumableUsageService.getConsumableUsageReport(
      +consumableId,
      new Date(startDate),
      new Date(endDate),
    );
  }

  @Get(':id')
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  findOne(@Param('id') id: string) {
    return this.consumableUsageService.findOne(+id);
  }

  @Post()
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  create(@Body() createConsumableUsageDto: CreateConsumableUsageDto, @Request() req) {
    return this.consumableUsageService.create({
      ...createConsumableUsageDto,
      usedBy: req.user.id,
    });
  }
}