var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, ConflictException, Injectable, NotFoundException, } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
let EquipmentService = class EquipmentService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll({ category, page, limit }) {
        const where = category ? { category } : {};
        return this.prisma.$transaction(async (tx) => {
            const total = await tx.equipment.count({ where });
            const totalPages = Math.ceil(total / limit);
            const data = page > totalPages ? [] : await tx.equipment.findMany({
                where, skip: (page - 1) * limit, take: limit, orderBy: { id: 'asc' },
            });
            return {
                data: data.map((e) => this.toResponse(e)),
                meta: { page, limit, total, totalPages },
            };
        });
    }
    async search(keyword) {
        const needle = keyword.toLowerCase();
        const rows = await this.prisma.$queryRaw `
      SELECT id, name, assetCode, category, pricePerDay, stock, createdAt
      FROM equipments
      WHERE LOCATE(CAST(${needle} AS BINARY), CAST(LOWER(name) AS BINARY)) > 0
      ORDER BY id ASC
    `;
        return rows.map((e) => this.toResponse(e));
    }
    async findOne(id) {
        const equipment = await this.prisma.equipment.findUnique({ where: { id } });
        if (!equipment)
            throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
        return this.toResponse(equipment);
    }
    async create(data) {
        try {
            return this.toResponse(await this.prisma.equipment.create({ data }));
        }
        catch (error) {
            throw this.toHttpError(error);
        }
    }
    async update(id, data) {
        try {
            return this.toResponse(await this.prisma.equipment.update({ where: { id }, data }));
        }
        catch (error) {
            throw this.toHttpError(error, id);
        }
    }
    async remove(id) {
        try {
            await this.prisma.equipment.delete({ where: { id } });
        }
        catch (error) {
            throw this.toHttpError(error, id);
        }
    }
    async borrow(id) {
        const { count } = await this.prisma.equipment.updateMany({
            where: { id, stock: { gt: 0 } },
            data: { stock: { decrement: 1 } },
        });
        if (count === 0) {
            await this.findOne(id);
            throw new BadRequestException({
                statusCode: 400,
                message: 'ไม่สามารถยืมอุปกรณ์ได้',
                errors: [{ field: 'stock', message: 'อุปกรณ์หมดสต็อก (stock เป็น 0)' }],
            });
        }
        return this.findOne(id);
    }
    toResponse(e) {
        return { ...e, pricePerDay: e.pricePerDay.toNumber() };
    }
    toHttpError(error, id) {
        if (!(error instanceof Prisma.PrismaClientKnownRequestError))
            return error;
        if (error.code === 'P2025' && id !== undefined) {
            return new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
        }
        if (error.code === 'P2002') {
            return new ConflictException({
                statusCode: 409,
                message: 'ข้อมูลซ้ำกับรายการที่มีอยู่แล้ว',
                errors: [{ field: 'assetCode', message: 'assetCode นี้ถูกใช้ไปแล้ว' }],
            });
        }
        if (error.code === 'P2000') {
            const details = error.meta?.driverAdapterError;
            const column = details?.cause?.column ?? error.meta?.column_name;
            return new BadRequestException({
                statusCode: 400,
                message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
                errors: [{
                        field: typeof column === 'string' ? column : 'body',
                        message: 'ข้อความยาวเกินขนาดที่ฐานข้อมูลรับได้',
                    }],
            });
        }
        return error;
    }
};
EquipmentService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], EquipmentService);
export { EquipmentService };
//# sourceMappingURL=equipment.service.js.map