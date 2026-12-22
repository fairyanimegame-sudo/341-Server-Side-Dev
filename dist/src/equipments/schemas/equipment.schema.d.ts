import { z } from 'zod';
export declare const CreateEquipmentSchema: z.ZodObject<{
    name: z.ZodString;
    assetCode: z.ZodString;
    category: z.ZodString;
    pricePerDay: z.ZodNumber;
    stock: z.ZodNumber;
}, z.core.$strip>;
export declare const UpdateEquipmentSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    assetCode: z.ZodOptional<z.ZodString>;
    category: z.ZodOptional<z.ZodString>;
    pricePerDay: z.ZodOptional<z.ZodNumber>;
    stock: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>;
export declare const EquipmentIdSchema: z.ZodObject<{
    id: z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<number, string>>, z.ZodNumber>;
}, z.core.$strip>;
export declare const QueryEquipmentsSchema: z.ZodObject<{
    category: z.ZodOptional<z.ZodString>;
    page: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
export declare const SearchEquipmentsSchema: z.ZodObject<{
    q: z.ZodString;
}, z.core.$strip>;
export type CreateEquipmentDto = z.infer<typeof CreateEquipmentSchema>;
export type UpdateEquipmentDto = z.infer<typeof UpdateEquipmentSchema>;
export type EquipmentIdDto = z.infer<typeof EquipmentIdSchema>;
export type QueryEquipmentsDto = z.infer<typeof QueryEquipmentsSchema>;
export type SearchEquipmentsDto = z.infer<typeof SearchEquipmentsSchema>;
