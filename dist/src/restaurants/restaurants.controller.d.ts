import { RestaurantsService } from './restaurants.service.js';
import type { QueryRestaurantDto, RestaurantIdParamDto } from './restaurant.schema.js';
export declare class RestaurantsController {
    private readonly restaurantsService;
    constructor(restaurantsService: RestaurantsService);
    findAll(query: QueryRestaurantDto): Promise<{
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
    findOne({ id }: RestaurantIdParamDto): Promise<{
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
}
