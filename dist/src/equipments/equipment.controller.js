var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Query, } from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { EquipmentService } from './equipment.service.js';
import { CreateEquipmentSchema, EquipmentIdSchema, QueryEquipmentsSchema, SearchEquipmentsSchema, UpdateEquipmentSchema, } from './schemas/equipment.schema.js';
let EquipmentController = class EquipmentController {
    equipmentService;
    constructor(equipmentService) {
        this.equipmentService = equipmentService;
    }
    findAll(query) {
        return this.equipmentService.findAll(query);
    }
    async search({ q }) {
        return { data: await this.equipmentService.search(q) };
    }
    findOne({ id }) {
        return this.equipmentService.findOne(id);
    }
    create(dto) {
        return this.equipmentService.create(dto);
    }
    borrow({ id }) {
        return this.equipmentService.borrow(id);
    }
    update({ id }, dto) {
        return this.equipmentService.update(id, dto);
    }
    async remove({ id }) {
        await this.equipmentService.remove(id);
    }
};
__decorate([
    Get(),
    __param(0, Query(new ZodValidationPipe(QueryEquipmentsSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], EquipmentController.prototype, "findAll", null);
__decorate([
    Get('search'),
    __param(0, Query(new ZodValidationPipe(SearchEquipmentsSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], EquipmentController.prototype, "search", null);
__decorate([
    Get(':id'),
    __param(0, Param(new ZodValidationPipe(EquipmentIdSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], EquipmentController.prototype, "findOne", null);
__decorate([
    Post(),
    __param(0, Body(new ZodValidationPipe(CreateEquipmentSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], EquipmentController.prototype, "create", null);
__decorate([
    Post(':id/borrow'),
    HttpCode(200),
    __param(0, Param(new ZodValidationPipe(EquipmentIdSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], EquipmentController.prototype, "borrow", null);
__decorate([
    Patch(':id'),
    __param(0, Param(new ZodValidationPipe(EquipmentIdSchema))),
    __param(1, Body(new ZodValidationPipe(UpdateEquipmentSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], EquipmentController.prototype, "update", null);
__decorate([
    Delete(':id'),
    HttpCode(204),
    __param(0, Param(new ZodValidationPipe(EquipmentIdSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], EquipmentController.prototype, "remove", null);
EquipmentController = __decorate([
    Controller({ path: 'equipments', version: '1' }),
    __metadata("design:paramtypes", [EquipmentService])
], EquipmentController);
export { EquipmentController };
//# sourceMappingURL=equipment.controller.js.map