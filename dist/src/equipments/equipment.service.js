var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { equipments } from './equipment.data.js';
let EquipmentService = class EquipmentService {
    items = equipments.map((e) => ({ ...e }));
    nextId = 11;
    findAll({ type, status, page, limit }) {
        const filtered = this.items.filter((e) => (type === undefined || e.type === type) && (status === undefined || e.status === status));
        const start = (page - 1) * limit;
        return {
            data: filtered.slice(start, start + limit),
            meta: { page, limit, total: filtered.length, totalPages: Math.ceil(filtered.length / limit) },
        };
    }
    search(keyword) {
        const k = keyword.toLowerCase();
        return this.items.filter((e) => e.name.toLowerCase().includes(k));
    }
    findOne(id) {
        const equipment = this.items.find((e) => e.id === id);
        if (!equipment) {
            throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
        }
        return equipment;
    }
    create(input) {
        const equipment = { id: this.nextId++, ...input };
        this.items.push(equipment);
        return equipment;
    }
    update(id, changes) {
        const equipment = this.findOne(id);
        const merged = { ...equipment, ...changes };
        if (merged.status === 'repair' && merged.pricePerDay !== 0) {
            throw new BadRequestException({
                statusCode: 400,
                message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
                errors: [{ field: 'pricePerDay', message: 'อุปกรณ์ที่กำลังซ่อมต้องมี pricePerDay เป็น 0' }],
            });
        }
        Object.assign(equipment, changes);
        return equipment;
    }
    remove(id) {
        const equipment = this.findOne(id);
        this.items.splice(this.items.indexOf(equipment), 1);
    }
};
EquipmentService = __decorate([
    Injectable()
], EquipmentService);
export { EquipmentService };
//# sourceMappingURL=equipment.service.js.map