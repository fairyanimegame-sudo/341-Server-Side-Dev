import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateEquipmentDto, QueryEquipmentsDto, UpdateEquipmentDto } from './schemas/equipment.schema.js';
export declare class EquipmentService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll({ category, page, limit }: QueryEquipmentsDto): Promise<{
        data: {
            pricePerDay: number;
            category: string;
            stock: number;
            id: number;
            createdAt: Date;
            name: string;
        }[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    }>;
    search(keyword: string): Promise<{
        pricePerDay: number;
        category: string;
        stock: number;
        id: number;
        createdAt: Date;
        name: string;
    }[]>;
    findOne(id: number): Promise<{
        pricePerDay: number;
        category: string;
        stock: number;
        id: number;
        createdAt: Date;
        name: string;
    }>;
    create(data: CreateEquipmentDto): Promise<{
        pricePerDay: number;
        category: string;
        stock: number;
        id: number;
        createdAt: Date;
        name: string;
    }>;
    update(id: number, data: UpdateEquipmentDto): Promise<{
        pricePerDay: number;
        category: string;
        stock: number;
        id: number;
        createdAt: Date;
        name: string;
    }>;
    remove(id: number): Promise<void>;
    borrow(id: number): Promise<{
        pricePerDay: number;
        category: string;
        stock: number;
        id: number;
        createdAt: Date;
        name: string;
    }>;
    private toResponse;
    private toHttpError;
}
