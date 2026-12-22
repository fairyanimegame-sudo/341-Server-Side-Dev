import { PrismaService } from '../prisma/prisma.service.js';
import type { QueryRestaurantDto } from './restaurant.schema.js';
export declare class RestaurantsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll({ page, limit, province, foodType }: QueryRestaurantDto): Promise<{
        data: {
            id: number;
            nameTh: string;
            nameEn: string | null;
            district: string;
            province: string;
            foodTypes: string[];
            michelinCount: number;
        }[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    }>;
    private buildWhere;
    findOne(id: number): Promise<{
        district: string;
        province: string;
        region: string;
        id: number;
        tatPlaceId: string;
        nameTh: string;
        nameEn: string | null;
        address: string | null;
        postcode: string | null;
        latitude: import("@prisma/client-runtime-utils").Decimal | null;
        longitude: import("@prisma/client-runtime-utils").Decimal | null;
        phone: string | null;
        email: string | null;
        website: string | null;
        facebook: string | null;
        highlight: string | null;
        recommendFood: string | null;
        openingNote: string | null;
        acceptsCredit: boolean;
        acceptsCash: boolean;
        districtId: number;
        createdAt: Date;
    }>;
    private toHttpException;
}
