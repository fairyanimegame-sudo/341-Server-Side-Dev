import { Module } from '@nestjs/common'
import { EquipmentService } from './equipment.service.js';
import { EquipmentController } from './equipment.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [EquipmentController],
  providers: [EquipmentService],
})
export class EquipmentModule {}
