var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
let RestaurantsService = class RestaurantsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll({ page, limit, province, foodType }) {
        const where = {
            ...(province ? { district: { province: { name: province } } } : {}),
            ...(foodType ? { foodTypes: { some: { foodType: { name: foodType } } } } : {}),
        };
        const total = await this.prisma.restaurant.count({ where });
        const totalPages = Math.ceil(total / limit);
        const data = page > totalPages ? [] : await this.prisma.restaurant.findMany({
            where,
            skip: (page - 1) * limit,
            take: limit,
            orderBy: { id: 'asc' },
            select: {
                id: true,
                nameTh: true,
                nameEn: true,
                district: { select: { name: true, province: { select: { name: true } } } },
                foodTypes: { select: { foodType: { select: { name: true } } } },
                _count: { select: { michelinAwards: true } },
            },
        });
        return {
            data: data.map((r) => ({
                id: r.id,
                nameTh: r.nameTh,
                nameEn: r.nameEn,
                district: r.district.name,
                province: r.district.province.name,
                foodTypes: r.foodTypes.map((f) => f.foodType.name),
                michelinCount: r._count.michelinAwards,
            })),
            meta: { page, limit, total, totalPages },
        };
    }
    buildWhere({ province, foodType, q, michelinOnly }) {
        return {
            ...(province ? { district: { province: { name: province } } } : {}),
            ...(foodType ? { foodTypes: { some: { foodType: { name: foodType } } } } : {}),
            ...(q ? { nameTh: { startsWith: q } } : {}),
            ...(michelinOnly ? { michelinAwards: { some: {} } } : {}),
        };
    }
    async findOne(id) {
        const restaurant = await this.prisma.restaurant.findUnique({
            where: { id },
            include: {
                district: {
                    select: {
                        name: true,
                        province: { select: { name: true, region: { select: { name: true } } } },
                    },
                },
            },
        });
        if (!restaurant)
            throw new NotFoundException(`ไม่พบร้านอาหารรหัส ${id}`);
        const { district, ...rest } = restaurant;
        return {
            ...rest,
            district: district.name,
            province: district.province.name,
            region: district.province.region.name,
        };
    }
    toHttpException(error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2003') {
            return new ConflictException({
                statusCode: 409,
                message: 'ลบไม่ได้เพราะมีข้อมูลอื่นอ้างถึงอยู่',
                errors: [{ field: 'id', message: 'ยังมีข้อมูลในตารางอื่นอ้างถึงแถวนี้' }],
            });
        }
        return error;
    }
};
RestaurantsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], RestaurantsService);
export { RestaurantsService };
//# sourceMappingURL=restaurants.service.js.map