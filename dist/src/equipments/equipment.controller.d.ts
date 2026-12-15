import { EquipmentService } from './equipment.service.js';
import { type CreateEquipmentDto, type QueryEquipmentsDto, type SearchEquipmentsDto, type UpdateEquipmentDto } from './schemas/equipment.schema.js';
export declare class EquipmentController {
    private readonly equipmentService;
    constructor(equipmentService: EquipmentService);
    findAll(query: QueryEquipmentsDto): {
        data: import("./equipment.data.js").Equipment[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(query: SearchEquipmentsDto): {
        data: import("./equipment.data.js").Equipment[];
    };
    findOne(id: number): import("./equipment.data.js").Equipment;
    create(dto: CreateEquipmentDto): import("./equipment.data.js").Equipment;
    update(id: number, dto: UpdateEquipmentDto): import("./equipment.data.js").Equipment;
    remove(id: number): void;
}
