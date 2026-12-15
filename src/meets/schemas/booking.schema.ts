import { z } from 'zod';

export const BookingRoomSchema = z.enum(['R301', 'R302', 'R401', 'R402']);

// z.iso.date ตรวจทั้งรูปแบบ YYYY-MM-DD และว่ามีวันนั้นจริง
const DateSchema = z.iso.date({ error: 'date ต้องเป็น YYYY-MM-DD และมีอยู่จริงในปฏิทิน' });

const BookingBaseSchema = z.object({
  room: BookingRoomSchema,
  bookedBy: z.string().trim().min(1, 'ต้องระบุชื่อผู้จอง').max(80),
  date: DateSchema,
  startHour: z.number().int().min(8, 'startHour ต้องอยู่ระหว่าง 8 ถึง 18').max(18, 'startHour ต้องอยู่ระหว่าง 8 ถึง 18'),
  hours: z.number().int().min(1, 'hours ต้องอยู่ระหว่าง 1 ถึง 4').max(4, 'hours ต้องอยู่ระหว่าง 1 ถึง 4'),
});

export const CreateBookingSchema = BookingBaseSchema.refine(
  (data) => data.startHour + data.hours <= 20,
  { message: 'เวลาสิ้นสุดต้องไม่เกิน 20 นาฬิกา', path: ['hours'] },
);

export const UpdateBookingSchema = BookingBaseSchema.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  });

export const QueryBookingsSchema = z.object({
  room: BookingRoomSchema.optional(),
  date: DateSchema.optional(),
  page: z.coerce.number().int().min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป').default(1),
  limit: z.coerce
    .number()
    .int()
    .min(1, 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .max(50, 'limit ต้องไม่เกิน 50')
    .default(10),
});

export const SearchBookingsSchema = z.object({
  q: z.string({ error: 'ต้องระบุคำค้น q' }).trim().min(1, 'ต้องระบุคำค้น q'),
});

export type CreateBookingDto = z.infer<typeof CreateBookingSchema>;
export type UpdateBookingDto = z.infer<typeof UpdateBookingSchema>;
export type QueryBookingsDto = z.infer<typeof QueryBookingsSchema>;
export type SearchBookingsDto = z.infer<typeof SearchBookingsSchema>;
