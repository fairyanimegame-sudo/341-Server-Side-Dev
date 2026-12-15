import { Equipment } from './equipment.data.js';
import type { QueryEquipmentsDto } from './schemas/equipment.schema.js';
export declare class EquipmentService {
    private items;
    private nextId;
    findAll({ type, status, page, limit }: QueryEquipmentsDto): {
        data: Equipment[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(keyword: string): Equipment[];
    findOne(id: number): Equipment;
    create(input: Omit<Equipment, 'id'>): Equipment;
    update(id: number, changes: Partial<Omit<Equipment, 'id'>>): Equipment;
    remove(id: number): void;
}
