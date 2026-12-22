import {
  Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Query,
} from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { EquipmentService } from './equipment.service.js';
import {
  CreateEquipmentSchema, EquipmentIdSchema, QueryEquipmentsSchema,
  SearchEquipmentsSchema, UpdateEquipmentSchema,
  type CreateEquipmentDto, type EquipmentIdDto, type QueryEquipmentsDto,
  type SearchEquipmentsDto, type UpdateEquipmentDto,
} from './schemas/equipment.schema.js';

@Controller({ path: 'equipments', version: '1' })
export class EquipmentController {
  constructor(private readonly equipmentService: EquipmentService) {}

  @Get()
  findAll(@Query(new ZodValidationPipe(QueryEquipmentsSchema)) query: QueryEquipmentsDto) {
    return this.equipmentService.findAll(query);
  }

  @Get('search') // ต้องอยู่เหนือ :id
  async search(@Query(new ZodValidationPipe(SearchEquipmentsSchema)) { q }: SearchEquipmentsDto) {
    return { data: await this.equipmentService.search(q) };
  }

  @Get(':id')
  findOne(@Param(new ZodValidationPipe(EquipmentIdSchema)) { id }: EquipmentIdDto) {
    return this.equipmentService.findOne(id);
  }

  @Post()
  create(@Body(new ZodValidationPipe(CreateEquipmentSchema)) dto: CreateEquipmentDto) {
    return this.equipmentService.create(dto);
  }

  @Post(':id/borrow')
  @HttpCode(200)
  borrow(@Param(new ZodValidationPipe(EquipmentIdSchema)) { id }: EquipmentIdDto) {
    return this.equipmentService.borrow(id);
  }

  @Patch(':id')
  update(
    @Param(new ZodValidationPipe(EquipmentIdSchema)) { id }: EquipmentIdDto,
    @Body(new ZodValidationPipe(UpdateEquipmentSchema)) dto: UpdateEquipmentDto,
  ) {
    return this.equipmentService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(@Param(new ZodValidationPipe(EquipmentIdSchema)) { id }: EquipmentIdDto): Promise<void> {
    await this.equipmentService.remove(id);
  }
}