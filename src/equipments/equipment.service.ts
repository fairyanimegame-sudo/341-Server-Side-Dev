import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Equipment, equipments } from './equipment.data.js';
import type { QueryEquipmentsDto } from './schemas/equipment.schema.js';

@Injectable()
export class EquipmentService {
  private items: Equipment[] = equipments.map((e) => ({ ...e }));
  private nextId = 11;

  findAll({ type, status, page, limit }: QueryEquipmentsDto) {
    const filtered = this.items.filter(
      (e) => (type === undefined || e.type === type) && (status === undefined || e.status === status),
    );
    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: { page, limit, total: filtered.length, totalPages: Math.ceil(filtered.length / limit) },
    };
  }

  search(keyword: string): Equipment[] {
    const k = keyword.toLowerCase();
    return this.items.filter((e) => e.name.toLowerCase().includes(k));
  }

  findOne(id: number): Equipment {
    const equipment = this.items.find((e) => e.id === id);
    if (!equipment) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }
    return equipment;
  }

  create(input: Omit<Equipment, 'id'>): Equipment {
    const equipment: Equipment = { id: this.nextId++, ...input };
    this.items.push(equipment);
    return equipment;
  }

  update(id: number, changes: Partial<Omit<Equipment, 'id'>>): Equipment {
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

  remove(id: number): void {
    const equipment = this.findOne(id);
    this.items.splice(this.items.indexOf(equipment), 1);
  }
}
