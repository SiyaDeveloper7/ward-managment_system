import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ConsumablesService } from './consumables.service';
import { CreateConsumableDto } from './dto/create-consumable.dto';
import { UpdateConsumableDto } from './dto/update-consumable.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';

@Controller('consumables')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ConsumablesController {
  constructor(private readonly consumablesService: ConsumablesService) {}

  @Get()
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  findAll(@Query('category') category?: string, @Query('lowStock') lowStock?: string) {
    return this.consumablesService.findAll(
      category,
      lowStock === 'true',
    );
  }

  @Get('low-stock')
  @Roles('ADMIN', 'NURSE')
  getLowStock() {
    return this.consumablesService.getLowStockItems();
  }

  @Get('statistics')
  @Roles('ADMIN')
  getStatistics() {
    return this.consumablesService.getCategoryStatistics();
  }

  @Get(':id')
  @Roles('ADMIN', 'DOCTOR', 'NURSE')
  findOne(@Param('id') id: string) {
    return this.consumablesService.findOne(+id);
  }

  @Post()
  @Roles('ADMIN')
  create(@Body() createConsumableDto: CreateConsumableDto) {
    return this.consumablesService.create(createConsumableDto);
  }

  @Put(':id')
  @Roles('ADMIN')
  update(@Param('id') id: string, @Body() updateConsumableDto: UpdateConsumableDto) {
    return this.consumablesService.update(+id, updateConsumableDto);
  }

  @Put(':id/stock/:quantity')
  @Roles('ADMIN', 'NURSE')
  updateStock(@Param('id') id: string, @Param('quantity') quantity: string) {
    return this.consumablesService.updateStock(+id, +quantity);
  }

  @Delete(':id')
  @Roles('ADMIN')
  remove(@Param('id') id: string) {
    return this.consumablesService.remove(+id);
  }
}