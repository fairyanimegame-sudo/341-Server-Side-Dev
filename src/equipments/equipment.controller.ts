import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { EquipmentService } from './equipment.service.js';
import {
  CreateEquipmentSchema,
  QueryEquipmentsSchema,
  SearchEquipmentsSchema,
  UpdateEquipmentSchema,
  type CreateEquipmentDto,
  type QueryEquipmentsDto,
  type SearchEquipmentsDto,
  type UpdateEquipmentDto,
} from './schemas/equipment.schema.js';

@Controller({ path: 'equipments', version: '1' })
export class EquipmentController {
  constructor(private readonly equipmentService: EquipmentService) {}

  @Get()
  findAll(@Query(new ZodValidationPipe(QueryEquipmentsSchema)) query: QueryEquipmentsDto) {
    return this.equipmentService.findAll(query);
  }

  @Get('search') // ต้องอยู่เหนือ :id
  search(@Query(new ZodValidationPipe(SearchEquipmentsSchema)) query: SearchEquipmentsDto) {
    return { data: this.equipmentService.search(query.q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentService.findOne(id);
  }

  @Post()
  create(@Body(new ZodValidationPipe(CreateEquipmentSchema)) dto: CreateEquipmentDto) {
    return this.equipmentService.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateEquipmentSchema)) dto: UpdateEquipmentDto,
  ) {
    return this.equipmentService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.equipmentService.remove(id);
  }
}
