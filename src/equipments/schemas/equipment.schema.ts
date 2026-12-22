import { z } from 'zod';

export const CreateEquipmentSchema = z.object({
  name: z.string().trim().min(1, 'ต้องระบุชื่ออุปกรณ์').max(120, 'name ต้องยาวไม่เกิน 120 อักขระ'),
  assetCode: z.string().trim().min(1, 'ต้องระบุ assetCode').max(20, 'assetCode ต้องยาวไม่เกิน 20 อักขระ'),
  category: z.string().trim().min(1, 'ต้องระบุ category').max(30, 'category ต้องยาวไม่เกิน 30 อักขระ'),
  pricePerDay: z.number('pricePerDay ต้องเป็นตัวเลข')
    .min(0, 'pricePerDay ต้องไม่ติดลบ')
    .max(99_999_999.99, 'pricePerDay เกินช่วงของ DECIMAL(10,2)'),
  stock: z.number('stock ต้องเป็นตัวเลข')
    .int('stock ต้องเป็นจำนวนเต็ม')
    .min(0, 'stock ต้องไม่ติดลบ')
    .max(2_147_483_647, 'stock เกินค่าสูงสุดของชนิด INT'),
});

export const UpdateEquipmentSchema = CreateEquipmentSchema.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  });

export const EquipmentIdSchema = z.object({
  id: z.string()
    .regex(/^-?\d+$/, 'id ต้องเป็นจำนวนเต็ม')
    .transform(Number)
    .pipe(z.number().int()
      .min(-2_147_483_648, 'id อยู่นอกช่วงของชนิด INT')
      .max(2_147_483_647, 'id อยู่นอกช่วงของชนิด INT')),
});

export const QueryEquipmentsSchema = z.object({
  category: z.string().trim().min(1, 'category ต้องไม่เป็นข้อความว่าง').optional(),
  page: z.coerce.number().int().min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป').default(1),
  limit: z.coerce.number().int()
    .min(1, 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .max(50, 'limit ต้องไม่เกิน 50').default(10),
});

export const SearchEquipmentsSchema = z.object({
  q: z.string({ error: 'ต้องระบุคำค้น q' }).trim().min(1, 'ต้องระบุคำค้น q'),
});

export type CreateEquipmentDto = z.infer<typeof CreateEquipmentSchema>;
export type UpdateEquipmentDto = z.infer<typeof UpdateEquipmentSchema>;
export type EquipmentIdDto = z.infer<typeof EquipmentIdSchema>;
export type QueryEquipmentsDto = z.infer<typeof QueryEquipmentsSchema>;
export type SearchEquipmentsDto = z.infer<typeof SearchEquipmentsSchema>;