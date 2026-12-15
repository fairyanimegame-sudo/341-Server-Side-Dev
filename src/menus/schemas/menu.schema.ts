import { max } from 'rxjs';
import { z } from 'zod';

export const MenuCategorySchema = z.enum(['rice', 'noodle', 'drink', 'dessert']);

const MenuBaseSchema = z.object({
    name: z.string().trim().min(1, 'name ต้องไม่เป็นค่าว่าง').max(120),
    shop: z.string().trim().min(1, 'shop ต้องไม่เป็นค่าว่าง').max(60),
    category: MenuCategorySchema,
    price: z.number().int().min(11, 'price ต้องมากกว่า 10').max(500),
    spicyLevel: z.number().int().min(0, 'spicyLevel ต้องมากกว่าหรือเท่ากับ 0').max(5),
});

export const CreateMenuSchema = MenuBaseSchema.refine(
    (data) => data.spicyLevel === 0 || (data.category !== 'drink' && data.category !== 'dessert'), {
    message: 'spicyLevel ต้องเป็น 0 หาก category เป็น drink และ dessert',
},
);

export const UpdateMenuSchema = MenuBaseSchema.partial().strict().refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องมีข้อมูลอย่างน้อย 1 field',
});

export const QueryMenusSchema = z.object({
    category: MenuCategorySchema.optional(),
    page: z.coerce.number().int().min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป').default(1),
    limit: z.coerce.number().int().min(1, 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป').max(50, 'limit ต้องเป็นจำนวนเต็มไม่เกิน 50').default(10),
    shop: z.string().trim().min(1, 'shop ต้องไม่เป็นค่าว่าง').max(60).optional(),
    maxPrice: z.preprocess((val) => (val === '' ? undefined : val), z.coerce.number().int().min(0, 'maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป').optional(),),
});

export const SearchMenusSchema = z.object({
    q: z.string().trim().min(1, 'keyword ต้องไม่เป็นค่าว่าง'),
});

export type CreateMenuDto = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuDto = z.infer<typeof UpdateMenuSchema>;
export type QueryMenusDto = z.infer<typeof QueryMenusSchema>;
export type SearchMenusDto = z.infer<typeof SearchMenusSchema>;
