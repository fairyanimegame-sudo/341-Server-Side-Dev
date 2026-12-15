import { z } from 'zod';

export const BookCategorySchema = z.enum([
    'hardware',
  'system',
  'programming',
  'database',
  'network',
  'security',
  'ai',
]);

export const CreateBookSchema = z.object({
    title: z
    .string()
    .trim()
    .min(1, { message: 'title ต้องไม่เป็นค่าว่าง' })
    .max(150),

    author: z
    .string()
    .trim()
    .min(1, { message: 'author ต้องไม่เป็นค่าว่าง' })
    .max(100),

    category: BookCategorySchema,

    price: z
    .number()
    .int('price ต้องเป็นจำนวนเต็ม')
    .min(0, { message: 'price ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป' })
    .max(10000),

    year: z
     .number()
    .int()
    .min(2500)
    .max(2600),
});

export const UpdateBookSchema = CreateBookSchema
    .partial()
    .strict()
    .refine(
        (data) => Object.keys(data).length > 0,
        {
            message: 'ต้องมีข้อมูลอย่างน้อย 1 ฟิลด์',
        },
    );

export const QueryBooksSchema = z.object({
    category: BookCategorySchema.optional(),

    page: z.coerce
        .number()
        .int('page ต้องเป็นจำนวนเต็ม')
        .min(1, { message: 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป' })
        .default(1),

    limit: z.coerce
        .number()
        .int('limit ต้องเป็นจำนวนเต็ม')
        .min(1, { message: 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป' })
        .max(50, { message: `limit ต้องเป็นจำนวนเต็มไม่เกิน 50` })
        .default(10),
});

export const SearchBooksSchema = z.object({
    q: z
        .string({ error: 'q ต้องเป็นสตริง' })
        .trim()
        .min(1, { message: 'q ต้องมีความยาวอย่างน้อย 2 ตัวอักษร' })
})

export type CreateBookDto = z.infer<typeof CreateBookSchema>;
export type UpdateBookDto = z.infer<typeof UpdateBookSchema>;
export type QueryBooksDto = z.infer<typeof QueryBooksSchema>;
export type SearchBooksDto = z.infer<typeof SearchBooksSchema>;