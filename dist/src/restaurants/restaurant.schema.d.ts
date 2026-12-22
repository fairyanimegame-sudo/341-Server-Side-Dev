import { z } from 'zod';
export declare const QueryRestaurantSchema: z.ZodObject<{
    page: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    province: z.ZodOptional<z.ZodString>;
    foodType: z.ZodOptional<z.ZodString>;
    q: z.ZodOptional<z.ZodString>;
    michelinOnly: z.ZodPipe<z.ZodDefault<z.ZodEnum<{
        true: "true";
        false: "false";
    }>>, z.ZodTransform<boolean, "true" | "false">>;
}, z.core.$strip>;
export declare const RestaurantIdParamSchema: z.ZodObject<{
    id: z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<number, string>>, z.ZodNumber>;
}, z.core.$strip>;
export type QueryRestaurantDto = z.infer<typeof QueryRestaurantSchema>;
export type RestaurantIdParamDto = z.infer<typeof RestaurantIdParamSchema>;
