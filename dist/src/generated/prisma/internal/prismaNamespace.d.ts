import * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../models.js";
import { type PrismaClient } from "./class.js";
export type * from '../models.js';
export type DMMF = typeof runtime.DMMF;
export type PrismaPromise<T> = runtime.Types.Public.PrismaPromise<T>;
export declare const PrismaClientKnownRequestError: typeof runtime.PrismaClientKnownRequestError;
export type PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export declare const PrismaClientUnknownRequestError: typeof runtime.PrismaClientUnknownRequestError;
export type PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export declare const PrismaClientRustPanicError: typeof runtime.PrismaClientRustPanicError;
export type PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export declare const PrismaClientInitializationError: typeof runtime.PrismaClientInitializationError;
export type PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export declare const PrismaClientValidationError: typeof runtime.PrismaClientValidationError;
export type PrismaClientValidationError = runtime.PrismaClientValidationError;
export declare const sql: typeof runtime.sqltag;
export declare const empty: runtime.Sql;
export declare const join: typeof runtime.join;
export declare const raw: typeof runtime.raw;
export declare const Sql: typeof runtime.Sql;
export type Sql = runtime.Sql;
export declare const Decimal: typeof runtime.Decimal;
export type Decimal = runtime.Decimal;
export type DecimalJsLike = runtime.DecimalJsLike;
export type Extension = runtime.Types.Extensions.UserArgs;
export declare const getExtensionContext: typeof runtime.Extensions.getExtensionContext;
export type Args<T, F extends runtime.Operation> = runtime.Types.Public.Args<T, F>;
export type Payload<T, F extends runtime.Operation = never> = runtime.Types.Public.Payload<T, F>;
export type Result<T, A, F extends runtime.Operation> = runtime.Types.Public.Result<T, A, F>;
export type Exact<A, W> = runtime.Types.Public.Exact<A, W>;
export type PrismaVersion = {
    client: string;
    engine: string;
};
export declare const prismaVersion: PrismaVersion;
export type Bytes = runtime.Bytes;
export type JsonObject = runtime.JsonObject;
export type JsonArray = runtime.JsonArray;
export type JsonValue = runtime.JsonValue;
export type InputJsonObject = runtime.InputJsonObject;
export type InputJsonArray = runtime.InputJsonArray;
export type InputJsonValue = runtime.InputJsonValue;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: runtime.DbNullClass;
export declare const JsonNull: runtime.JsonNullClass;
export declare const AnyNull: runtime.AnyNullClass;
type SelectAndInclude = {
    select: any;
    include: any;
};
type SelectAndOmit = {
    select: any;
    omit: any;
};
type Prisma__Pick<T, K extends keyof T> = {
    [P in K]: T[P];
};
export type Enumerable<T> = T | Array<T>;
export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
};
export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> = [
    PrismaClientOptions
] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;
export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & (T extends SelectAndInclude ? 'Please either choose `select` or `include`.' : T extends SelectAndOmit ? 'Please either choose `select` or `omit`.' : {});
export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & K;
type Without<T, U> = {
    [P in Exclude<keyof T, keyof U>]?: never;
};
export type XOR<T, U> = T extends object ? U extends object ? ((Without<T, U> & U) | (Without<U, T> & T)) & object : U : T;
type IsObject<T extends any> = T extends Array<any> ? False : T extends Date ? False : T extends Uint8Array ? False : T extends BigInt ? False : T extends object ? True : False;
export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T;
type __Either<O extends object, K extends Key> = Omit<O, K> & {
    [P in K]: Prisma__Pick<O, P & keyof O>;
}[K];
type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>;
type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>;
type _Either<O extends object, K extends Key, strict extends Boolean> = {
    1: EitherStrict<O, K>;
    0: EitherLoose<O, K>;
}[strict];
export type Either<O extends object, K extends Key, strict extends Boolean = 1> = O extends unknown ? _Either<O, K, strict> : never;
export type Union = any;
export type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K];
} & {};
export type IntersectOf<U extends Union> = (U extends unknown ? (k: U) => void : never) extends (k: infer I) => void ? I : never;
export type Overwrite<O extends object, O1 extends object> = {
    [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
} & {};
type _Merge<U extends object> = IntersectOf<Overwrite<U, {
    [K in keyof U]-?: At<U, K>;
}>>;
type Key = string | number | symbol;
type AtStrict<O extends object, K extends Key> = O[K & keyof O];
type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
    1: AtStrict<O, K>;
    0: AtLoose<O, K>;
}[strict];
export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
} & {};
export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
} & {};
type _Record<K extends keyof any, T> = {
    [P in K]: T;
};
type NoExpand<T> = T extends unknown ? T : never;
export type AtLeast<O extends object, K extends string> = NoExpand<O extends unknown ? (K extends keyof O ? {
    [P in K]: O[P];
} & O : O) | {
    [P in keyof O as P extends K ? P : never]-?: O[P];
} & O : never>;
type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;
export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;
export type Boolean = True | False;
export type True = 1;
export type False = 0;
export type Not<B extends Boolean> = {
    0: 1;
    1: 0;
}[B];
export type Extends<A1 extends any, A2 extends any> = [A1] extends [never] ? 0 : A1 extends A2 ? 1 : 0;
export type Has<U extends Union, U1 extends Union> = Not<Extends<Exclude<U1, U>, U1>>;
export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
        0: 0;
        1: 1;
    };
    1: {
        0: 1;
        1: 1;
    };
}[B1][B2];
export type Keys<U extends Union> = U extends unknown ? keyof U : never;
export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O ? O[P] : never;
} : never;
type FieldPaths<T, U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>> = IsObject<T> extends True ? U : T;
export type GetHavingFields<T> = {
    [K in keyof T]: Or<Or<Extends<'OR', K>, Extends<'AND', K>>, Extends<'NOT', K>> extends True ? T[K] extends infer TK ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never> : never : {} extends FieldPaths<T[K]> ? never : K;
}[keyof T];
type _TupleToUnion<T> = T extends (infer E)[] ? E : never;
type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>;
export type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T;
export type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>;
export type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T;
export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>;
type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>;
export declare const ModelName: {
    readonly Equipment: "Equipment";
    readonly Menu: "Menu";
    readonly Booking: "Booking";
    readonly Book: "Book";
    readonly Region: "Region";
    readonly Province: "Province";
    readonly District: "District";
    readonly Restaurant: "Restaurant";
    readonly FoodType: "FoodType";
    readonly RestaurantFoodType: "RestaurantFoodType";
    readonly MichelinAward: "MichelinAward";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export interface TypeMapCb<GlobalOmitOptions = {}> extends runtime.Types.Utils.Fn<{
    extArgs: runtime.Types.Extensions.InternalArgs;
}, runtime.Types.Utils.Record<string, any>> {
    returns: TypeMap<this['params']['extArgs'], GlobalOmitOptions>;
}
export type TypeMap<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
        omit: GlobalOmitOptions;
    };
    meta: {
        modelProps: "equipment" | "menu" | "booking" | "book" | "region" | "province" | "district" | "restaurant" | "foodType" | "restaurantFoodType" | "michelinAward";
        txIsolationLevel: TransactionIsolationLevel;
    };
    model: {
        Equipment: {
            payload: Prisma.$EquipmentPayload<ExtArgs>;
            fields: Prisma.EquipmentFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.EquipmentFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EquipmentPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.EquipmentFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EquipmentPayload>;
                };
                findFirst: {
                    args: Prisma.EquipmentFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EquipmentPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.EquipmentFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EquipmentPayload>;
                };
                findMany: {
                    args: Prisma.EquipmentFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EquipmentPayload>[];
                };
                create: {
                    args: Prisma.EquipmentCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EquipmentPayload>;
                };
                createMany: {
                    args: Prisma.EquipmentCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.EquipmentDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EquipmentPayload>;
                };
                update: {
                    args: Prisma.EquipmentUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EquipmentPayload>;
                };
                deleteMany: {
                    args: Prisma.EquipmentDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.EquipmentUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.EquipmentUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EquipmentPayload>;
                };
                aggregate: {
                    args: Prisma.EquipmentAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateEquipment>;
                };
                groupBy: {
                    args: Prisma.EquipmentGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EquipmentGroupByOutputType>[];
                };
                count: {
                    args: Prisma.EquipmentCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EquipmentCountAggregateOutputType> | number;
                };
            };
        };
        Menu: {
            payload: Prisma.$MenuPayload<ExtArgs>;
            fields: Prisma.MenuFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.MenuFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MenuPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.MenuFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MenuPayload>;
                };
                findFirst: {
                    args: Prisma.MenuFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MenuPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.MenuFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MenuPayload>;
                };
                findMany: {
                    args: Prisma.MenuFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MenuPayload>[];
                };
                create: {
                    args: Prisma.MenuCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MenuPayload>;
                };
                createMany: {
                    args: Prisma.MenuCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.MenuDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MenuPayload>;
                };
                update: {
                    args: Prisma.MenuUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MenuPayload>;
                };
                deleteMany: {
                    args: Prisma.MenuDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.MenuUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.MenuUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MenuPayload>;
                };
                aggregate: {
                    args: Prisma.MenuAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMenu>;
                };
                groupBy: {
                    args: Prisma.MenuGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MenuGroupByOutputType>[];
                };
                count: {
                    args: Prisma.MenuCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MenuCountAggregateOutputType> | number;
                };
            };
        };
        Booking: {
            payload: Prisma.$BookingPayload<ExtArgs>;
            fields: Prisma.BookingFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.BookingFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BookingPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.BookingFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BookingPayload>;
                };
                findFirst: {
                    args: Prisma.BookingFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BookingPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.BookingFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BookingPayload>;
                };
                findMany: {
                    args: Prisma.BookingFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BookingPayload>[];
                };
                create: {
                    args: Prisma.BookingCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BookingPayload>;
                };
                createMany: {
                    args: Prisma.BookingCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.BookingDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BookingPayload>;
                };
                update: {
                    args: Prisma.BookingUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BookingPayload>;
                };
                deleteMany: {
                    args: Prisma.BookingDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.BookingUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.BookingUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BookingPayload>;
                };
                aggregate: {
                    args: Prisma.BookingAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateBooking>;
                };
                groupBy: {
                    args: Prisma.BookingGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.BookingGroupByOutputType>[];
                };
                count: {
                    args: Prisma.BookingCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.BookingCountAggregateOutputType> | number;
                };
            };
        };
        Book: {
            payload: Prisma.$BookPayload<ExtArgs>;
            fields: Prisma.BookFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.BookFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BookPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.BookFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BookPayload>;
                };
                findFirst: {
                    args: Prisma.BookFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BookPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.BookFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BookPayload>;
                };
                findMany: {
                    args: Prisma.BookFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BookPayload>[];
                };
                create: {
                    args: Prisma.BookCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BookPayload>;
                };
                createMany: {
                    args: Prisma.BookCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.BookDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BookPayload>;
                };
                update: {
                    args: Prisma.BookUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BookPayload>;
                };
                deleteMany: {
                    args: Prisma.BookDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.BookUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.BookUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BookPayload>;
                };
                aggregate: {
                    args: Prisma.BookAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateBook>;
                };
                groupBy: {
                    args: Prisma.BookGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.BookGroupByOutputType>[];
                };
                count: {
                    args: Prisma.BookCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.BookCountAggregateOutputType> | number;
                };
            };
        };
        Region: {
            payload: Prisma.$RegionPayload<ExtArgs>;
            fields: Prisma.RegionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.RegionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RegionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.RegionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RegionPayload>;
                };
                findFirst: {
                    args: Prisma.RegionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RegionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.RegionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RegionPayload>;
                };
                findMany: {
                    args: Prisma.RegionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RegionPayload>[];
                };
                create: {
                    args: Prisma.RegionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RegionPayload>;
                };
                createMany: {
                    args: Prisma.RegionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.RegionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RegionPayload>;
                };
                update: {
                    args: Prisma.RegionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RegionPayload>;
                };
                deleteMany: {
                    args: Prisma.RegionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.RegionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.RegionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RegionPayload>;
                };
                aggregate: {
                    args: Prisma.RegionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRegion>;
                };
                groupBy: {
                    args: Prisma.RegionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RegionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.RegionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RegionCountAggregateOutputType> | number;
                };
            };
        };
        Province: {
            payload: Prisma.$ProvincePayload<ExtArgs>;
            fields: Prisma.ProvinceFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ProvinceFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProvincePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ProvinceFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProvincePayload>;
                };
                findFirst: {
                    args: Prisma.ProvinceFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProvincePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ProvinceFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProvincePayload>;
                };
                findMany: {
                    args: Prisma.ProvinceFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProvincePayload>[];
                };
                create: {
                    args: Prisma.ProvinceCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProvincePayload>;
                };
                createMany: {
                    args: Prisma.ProvinceCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.ProvinceDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProvincePayload>;
                };
                update: {
                    args: Prisma.ProvinceUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProvincePayload>;
                };
                deleteMany: {
                    args: Prisma.ProvinceDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ProvinceUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.ProvinceUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProvincePayload>;
                };
                aggregate: {
                    args: Prisma.ProvinceAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateProvince>;
                };
                groupBy: {
                    args: Prisma.ProvinceGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ProvinceGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ProvinceCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ProvinceCountAggregateOutputType> | number;
                };
            };
        };
        District: {
            payload: Prisma.$DistrictPayload<ExtArgs>;
            fields: Prisma.DistrictFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.DistrictFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DistrictPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.DistrictFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DistrictPayload>;
                };
                findFirst: {
                    args: Prisma.DistrictFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DistrictPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.DistrictFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DistrictPayload>;
                };
                findMany: {
                    args: Prisma.DistrictFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DistrictPayload>[];
                };
                create: {
                    args: Prisma.DistrictCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DistrictPayload>;
                };
                createMany: {
                    args: Prisma.DistrictCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.DistrictDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DistrictPayload>;
                };
                update: {
                    args: Prisma.DistrictUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DistrictPayload>;
                };
                deleteMany: {
                    args: Prisma.DistrictDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.DistrictUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.DistrictUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DistrictPayload>;
                };
                aggregate: {
                    args: Prisma.DistrictAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateDistrict>;
                };
                groupBy: {
                    args: Prisma.DistrictGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.DistrictGroupByOutputType>[];
                };
                count: {
                    args: Prisma.DistrictCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.DistrictCountAggregateOutputType> | number;
                };
            };
        };
        Restaurant: {
            payload: Prisma.$RestaurantPayload<ExtArgs>;
            fields: Prisma.RestaurantFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.RestaurantFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RestaurantPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.RestaurantFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RestaurantPayload>;
                };
                findFirst: {
                    args: Prisma.RestaurantFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RestaurantPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.RestaurantFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RestaurantPayload>;
                };
                findMany: {
                    args: Prisma.RestaurantFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RestaurantPayload>[];
                };
                create: {
                    args: Prisma.RestaurantCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RestaurantPayload>;
                };
                createMany: {
                    args: Prisma.RestaurantCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.RestaurantDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RestaurantPayload>;
                };
                update: {
                    args: Prisma.RestaurantUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RestaurantPayload>;
                };
                deleteMany: {
                    args: Prisma.RestaurantDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.RestaurantUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.RestaurantUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RestaurantPayload>;
                };
                aggregate: {
                    args: Prisma.RestaurantAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRestaurant>;
                };
                groupBy: {
                    args: Prisma.RestaurantGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RestaurantGroupByOutputType>[];
                };
                count: {
                    args: Prisma.RestaurantCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RestaurantCountAggregateOutputType> | number;
                };
            };
        };
        FoodType: {
            payload: Prisma.$FoodTypePayload<ExtArgs>;
            fields: Prisma.FoodTypeFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.FoodTypeFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FoodTypePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.FoodTypeFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FoodTypePayload>;
                };
                findFirst: {
                    args: Prisma.FoodTypeFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FoodTypePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.FoodTypeFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FoodTypePayload>;
                };
                findMany: {
                    args: Prisma.FoodTypeFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FoodTypePayload>[];
                };
                create: {
                    args: Prisma.FoodTypeCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FoodTypePayload>;
                };
                createMany: {
                    args: Prisma.FoodTypeCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.FoodTypeDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FoodTypePayload>;
                };
                update: {
                    args: Prisma.FoodTypeUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FoodTypePayload>;
                };
                deleteMany: {
                    args: Prisma.FoodTypeDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.FoodTypeUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.FoodTypeUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FoodTypePayload>;
                };
                aggregate: {
                    args: Prisma.FoodTypeAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateFoodType>;
                };
                groupBy: {
                    args: Prisma.FoodTypeGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FoodTypeGroupByOutputType>[];
                };
                count: {
                    args: Prisma.FoodTypeCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FoodTypeCountAggregateOutputType> | number;
                };
            };
        };
        RestaurantFoodType: {
            payload: Prisma.$RestaurantFoodTypePayload<ExtArgs>;
            fields: Prisma.RestaurantFoodTypeFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.RestaurantFoodTypeFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RestaurantFoodTypePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.RestaurantFoodTypeFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RestaurantFoodTypePayload>;
                };
                findFirst: {
                    args: Prisma.RestaurantFoodTypeFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RestaurantFoodTypePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.RestaurantFoodTypeFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RestaurantFoodTypePayload>;
                };
                findMany: {
                    args: Prisma.RestaurantFoodTypeFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RestaurantFoodTypePayload>[];
                };
                create: {
                    args: Prisma.RestaurantFoodTypeCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RestaurantFoodTypePayload>;
                };
                createMany: {
                    args: Prisma.RestaurantFoodTypeCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.RestaurantFoodTypeDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RestaurantFoodTypePayload>;
                };
                update: {
                    args: Prisma.RestaurantFoodTypeUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RestaurantFoodTypePayload>;
                };
                deleteMany: {
                    args: Prisma.RestaurantFoodTypeDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.RestaurantFoodTypeUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.RestaurantFoodTypeUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RestaurantFoodTypePayload>;
                };
                aggregate: {
                    args: Prisma.RestaurantFoodTypeAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRestaurantFoodType>;
                };
                groupBy: {
                    args: Prisma.RestaurantFoodTypeGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RestaurantFoodTypeGroupByOutputType>[];
                };
                count: {
                    args: Prisma.RestaurantFoodTypeCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RestaurantFoodTypeCountAggregateOutputType> | number;
                };
            };
        };
        MichelinAward: {
            payload: Prisma.$MichelinAwardPayload<ExtArgs>;
            fields: Prisma.MichelinAwardFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.MichelinAwardFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MichelinAwardPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.MichelinAwardFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MichelinAwardPayload>;
                };
                findFirst: {
                    args: Prisma.MichelinAwardFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MichelinAwardPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.MichelinAwardFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MichelinAwardPayload>;
                };
                findMany: {
                    args: Prisma.MichelinAwardFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MichelinAwardPayload>[];
                };
                create: {
                    args: Prisma.MichelinAwardCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MichelinAwardPayload>;
                };
                createMany: {
                    args: Prisma.MichelinAwardCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.MichelinAwardDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MichelinAwardPayload>;
                };
                update: {
                    args: Prisma.MichelinAwardUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MichelinAwardPayload>;
                };
                deleteMany: {
                    args: Prisma.MichelinAwardDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.MichelinAwardUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.MichelinAwardUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MichelinAwardPayload>;
                };
                aggregate: {
                    args: Prisma.MichelinAwardAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMichelinAward>;
                };
                groupBy: {
                    args: Prisma.MichelinAwardGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MichelinAwardGroupByOutputType>[];
                };
                count: {
                    args: Prisma.MichelinAwardCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MichelinAwardCountAggregateOutputType> | number;
                };
            };
        };
    };
} & {
    other: {
        payload: any;
        operations: {
            $executeRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $executeRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
            $queryRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $queryRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
        };
    };
};
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const EquipmentScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly category: "category";
    readonly pricePerDay: "pricePerDay";
    readonly stock: "stock";
    readonly createdAt: "createdAt";
};
export type EquipmentScalarFieldEnum = (typeof EquipmentScalarFieldEnum)[keyof typeof EquipmentScalarFieldEnum];
export declare const MenuScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly sku: "sku";
    readonly category: "category";
    readonly price: "price";
    readonly spicyLevel: "spicyLevel";
};
export type MenuScalarFieldEnum = (typeof MenuScalarFieldEnum)[keyof typeof MenuScalarFieldEnum];
export declare const BookingScalarFieldEnum: {
    readonly id: "id";
    readonly room: "room";
    readonly bookingCode: "bookingCode";
    readonly bookedBy: "bookedBy";
    readonly startHour: "startHour";
    readonly hours: "hours";
};
export type BookingScalarFieldEnum = (typeof BookingScalarFieldEnum)[keyof typeof BookingScalarFieldEnum];
export declare const BookScalarFieldEnum: {
    readonly id: "id";
    readonly title: "title";
    readonly author: "author";
    readonly category: "category";
    readonly price: "price";
    readonly year: "year";
    readonly isbn: "isbn";
    readonly stock: "stock";
    readonly createdAt: "createdAt";
};
export type BookScalarFieldEnum = (typeof BookScalarFieldEnum)[keyof typeof BookScalarFieldEnum];
export declare const RegionScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
};
export type RegionScalarFieldEnum = (typeof RegionScalarFieldEnum)[keyof typeof RegionScalarFieldEnum];
export declare const ProvinceScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly regionId: "regionId";
};
export type ProvinceScalarFieldEnum = (typeof ProvinceScalarFieldEnum)[keyof typeof ProvinceScalarFieldEnum];
export declare const DistrictScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly provinceId: "provinceId";
};
export type DistrictScalarFieldEnum = (typeof DistrictScalarFieldEnum)[keyof typeof DistrictScalarFieldEnum];
export declare const RestaurantScalarFieldEnum: {
    readonly id: "id";
    readonly tatPlaceId: "tatPlaceId";
    readonly nameTh: "nameTh";
    readonly nameEn: "nameEn";
    readonly address: "address";
    readonly postcode: "postcode";
    readonly latitude: "latitude";
    readonly longitude: "longitude";
    readonly phone: "phone";
    readonly email: "email";
    readonly website: "website";
    readonly facebook: "facebook";
    readonly highlight: "highlight";
    readonly recommendFood: "recommendFood";
    readonly openingNote: "openingNote";
    readonly acceptsCredit: "acceptsCredit";
    readonly acceptsCash: "acceptsCash";
    readonly districtId: "districtId";
    readonly createdAt: "createdAt";
};
export type RestaurantScalarFieldEnum = (typeof RestaurantScalarFieldEnum)[keyof typeof RestaurantScalarFieldEnum];
export declare const FoodTypeScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
};
export type FoodTypeScalarFieldEnum = (typeof FoodTypeScalarFieldEnum)[keyof typeof FoodTypeScalarFieldEnum];
export declare const RestaurantFoodTypeScalarFieldEnum: {
    readonly restaurantId: "restaurantId";
    readonly foodTypeId: "foodTypeId";
};
export type RestaurantFoodTypeScalarFieldEnum = (typeof RestaurantFoodTypeScalarFieldEnum)[keyof typeof RestaurantFoodTypeScalarFieldEnum];
export declare const MichelinAwardScalarFieldEnum: {
    readonly id: "id";
    readonly restaurantId: "restaurantId";
    readonly year: "year";
    readonly level: "level";
};
export type MichelinAwardScalarFieldEnum = (typeof MichelinAwardScalarFieldEnum)[keyof typeof MichelinAwardScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const EquipmentOrderByRelevanceFieldEnum: {
    readonly name: "name";
    readonly category: "category";
};
export type EquipmentOrderByRelevanceFieldEnum = (typeof EquipmentOrderByRelevanceFieldEnum)[keyof typeof EquipmentOrderByRelevanceFieldEnum];
export declare const MenuOrderByRelevanceFieldEnum: {
    readonly name: "name";
    readonly sku: "sku";
    readonly category: "category";
};
export type MenuOrderByRelevanceFieldEnum = (typeof MenuOrderByRelevanceFieldEnum)[keyof typeof MenuOrderByRelevanceFieldEnum];
export declare const BookingOrderByRelevanceFieldEnum: {
    readonly room: "room";
    readonly bookingCode: "bookingCode";
    readonly bookedBy: "bookedBy";
};
export type BookingOrderByRelevanceFieldEnum = (typeof BookingOrderByRelevanceFieldEnum)[keyof typeof BookingOrderByRelevanceFieldEnum];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
export declare const BookOrderByRelevanceFieldEnum: {
    readonly title: "title";
    readonly author: "author";
    readonly category: "category";
    readonly isbn: "isbn";
};
export type BookOrderByRelevanceFieldEnum = (typeof BookOrderByRelevanceFieldEnum)[keyof typeof BookOrderByRelevanceFieldEnum];
export declare const RegionOrderByRelevanceFieldEnum: {
    readonly name: "name";
};
export type RegionOrderByRelevanceFieldEnum = (typeof RegionOrderByRelevanceFieldEnum)[keyof typeof RegionOrderByRelevanceFieldEnum];
export declare const ProvinceOrderByRelevanceFieldEnum: {
    readonly name: "name";
};
export type ProvinceOrderByRelevanceFieldEnum = (typeof ProvinceOrderByRelevanceFieldEnum)[keyof typeof ProvinceOrderByRelevanceFieldEnum];
export declare const DistrictOrderByRelevanceFieldEnum: {
    readonly name: "name";
};
export type DistrictOrderByRelevanceFieldEnum = (typeof DistrictOrderByRelevanceFieldEnum)[keyof typeof DistrictOrderByRelevanceFieldEnum];
export declare const RestaurantOrderByRelevanceFieldEnum: {
    readonly tatPlaceId: "tatPlaceId";
    readonly nameTh: "nameTh";
    readonly nameEn: "nameEn";
    readonly address: "address";
    readonly postcode: "postcode";
    readonly phone: "phone";
    readonly email: "email";
    readonly website: "website";
    readonly facebook: "facebook";
    readonly highlight: "highlight";
    readonly recommendFood: "recommendFood";
    readonly openingNote: "openingNote";
};
export type RestaurantOrderByRelevanceFieldEnum = (typeof RestaurantOrderByRelevanceFieldEnum)[keyof typeof RestaurantOrderByRelevanceFieldEnum];
export declare const FoodTypeOrderByRelevanceFieldEnum: {
    readonly name: "name";
};
export type FoodTypeOrderByRelevanceFieldEnum = (typeof FoodTypeOrderByRelevanceFieldEnum)[keyof typeof FoodTypeOrderByRelevanceFieldEnum];
export declare const MichelinAwardOrderByRelevanceFieldEnum: {
    readonly level: "level";
};
export type MichelinAwardOrderByRelevanceFieldEnum = (typeof MichelinAwardOrderByRelevanceFieldEnum)[keyof typeof MichelinAwardOrderByRelevanceFieldEnum];
export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>;
export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>;
export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>;
export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>;
export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>;
export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>;
export type BatchPayload = {
    count: number;
};
export declare const defineExtension: runtime.Types.Extensions.ExtendsHook<"define", TypeMapCb, runtime.Types.Extensions.DefaultArgs>;
export type DefaultPrismaClient = PrismaClient;
export type ErrorFormat = 'pretty' | 'colorless' | 'minimal';
export interface PrismaClientBaseOptions {
    errorFormat?: ErrorFormat;
    log?: (LogLevel | LogDefinition)[];
    transactionOptions?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: TransactionIsolationLevel;
    };
    omit?: GlobalOmitConfig;
    comments?: runtime.SqlCommenterPlugin[];
    queryPlanCacheMaxSize?: number;
}
export interface PrismaClientOptionsWithAccelerateUrl extends PrismaClientBaseOptions {
    accelerateUrl: string;
    adapter?: never;
}
export interface PrismaClientOptionsWithAdapter extends PrismaClientBaseOptions {
    adapter: runtime.SqlDriverAdapterFactory;
    accelerateUrl?: never;
}
export type PrismaClientOptions = PrismaClientOptionsWithAccelerateUrl | PrismaClientOptionsWithAdapter;
export type GlobalOmitConfig = {
    equipment?: Prisma.EquipmentOmit;
    menu?: Prisma.MenuOmit;
    booking?: Prisma.BookingOmit;
    book?: Prisma.BookOmit;
    region?: Prisma.RegionOmit;
    province?: Prisma.ProvinceOmit;
    district?: Prisma.DistrictOmit;
    restaurant?: Prisma.RestaurantOmit;
    foodType?: Prisma.FoodTypeOmit;
    restaurantFoodType?: Prisma.RestaurantFoodTypeOmit;
    michelinAward?: Prisma.MichelinAwardOmit;
};
export type LogLevel = 'info' | 'query' | 'warn' | 'error';
export type LogDefinition = {
    level: LogLevel;
    emit: 'stdout' | 'event';
};
export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;
export type GetLogType<T> = CheckIsLogLevel<T extends LogDefinition ? T['level'] : T>;
export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition> ? GetLogType<T[number]> : never;
export type QueryEvent = {
    timestamp: Date;
    query: string;
    params: string;
    duration: number;
    target: string;
};
export type LogEvent = {
    timestamp: Date;
    message: string;
    target: string;
};
export type PrismaAction = 'findUnique' | 'findUniqueOrThrow' | 'findMany' | 'findFirst' | 'findFirstOrThrow' | 'create' | 'createMany' | 'createManyAndReturn' | 'update' | 'updateMany' | 'updateManyAndReturn' | 'upsert' | 'delete' | 'deleteMany' | 'executeRaw' | 'queryRaw' | 'aggregate' | 'count' | 'runCommandRaw' | 'findRaw' | 'groupBy';
export type TransactionClient = Omit<DefaultPrismaClient, runtime.ITXClientDenyList>;
