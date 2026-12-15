import { z } from 'zod';

export const EquipmentTypeSchema = z.enum(['camera', 'laptop', 'sensor', 'projector']);
export const EquipmentStatusSchema = z.enum(['available', 'borrowed', 'repair']);

const EquipmentBaseSchema = z.object({
  name: z.string().trim().min(1, 'ต้องระบุชื่ออุปกรณ์').max(120),
  type: EquipmentTypeSchema,
  status: EquipmentStatusSchema,
  pricePerDay: z.number().int().min(0, 'pricePerDay ต้องไม่ติดลบ').max(5000),
  year: z.number().int().min(2550).max(2569),
});

// POST: ตรวจกฎข้ามเขตข้อมูลได้ทันที เพราะมีข้อมูลครบ
export const CreateEquipmentSchema = EquipmentBaseSchema.refine(
  (data) => data.status !== 'repair' || data.pricePerDay === 0,
  { message: 'อุปกรณ์ที่กำลังซ่อมต้องมี pricePerDay เป็น 0', path: ['pricePerDay'] },
);

// PATCH: กฎข้ามเขตข้อมูลตรวจใน Service หลังรวมกับข้อมูลเดิม
export const UpdateEquipmentSchema = EquipmentBaseSchema.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  });

export const QueryEquipmentsSchema = z.object({
  type: EquipmentTypeSchema.optional(),
  status: EquipmentStatusSchema.optional(),
  page: z.coerce.number().int().min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป').default(1),
  limit: z.coerce
    .number()
    .int()
    .min(1, 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .max(50, 'limit ต้องไม่เกิน 50')
    .default(10),
});

export const SearchEquipmentsSchema = z.object({
  q: z.string({ error: 'ต้องระบุคำค้น q' }).trim().min(1, 'ต้องระบุคำค้น q'),
});

export type CreateEquipmentDto = z.infer<typeof CreateEquipmentSchema>;
export type UpdateEquipmentDto = z.infer<typeof UpdateEquipmentSchema>;
export type QueryEquipmentsDto = z.infer<typeof QueryEquipmentsSchema>;
export type SearchEquipmentsDto = z.infer<typeof SearchEquipmentsSchema>;
