import { EquipmentService } from './equipment.service.js';
import { type CreateEquipmentDto, type EquipmentIdDto, type QueryEquipmentsDto, type SearchEquipmentsDto, type UpdateEquipmentDto } from './schemas/equipment.schema.js';
export declare class EquipmentController {
    private readonly equipmentService;
    constructor(equipmentService: EquipmentService);
    findAll(query: QueryEquipmentsDto): Promise<{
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
    search({ q }: SearchEquipmentsDto): Promise<{
        data: {
            pricePerDay: number;
            category: string;
            stock: number;
            id: number;
            createdAt: Date;
            name: string;
        }[];
    }>;
    findOne({ id }: EquipmentIdDto): Promise<{
        pricePerDay: number;
        category: string;
        stock: number;
        id: number;
        createdAt: Date;
        name: string;
    }>;
    create(dto: CreateEquipmentDto): Promise<{
        pricePerDay: number;
        category: string;
        stock: number;
        id: number;
        createdAt: Date;
        name: string;
    }>;
    borrow({ id }: EquipmentIdDto): Promise<{
        pricePerDay: number;
        category: string;
        stock: number;
        id: number;
        createdAt: Date;
        name: string;
    }>;
    update({ id }: EquipmentIdDto, dto: UpdateEquipmentDto): Promise<{
        pricePerDay: number;
        category: string;
        stock: number;
        id: number;
        createdAt: Date;
        name: string;
    }>;
    remove({ id }: EquipmentIdDto): Promise<void>;
}
