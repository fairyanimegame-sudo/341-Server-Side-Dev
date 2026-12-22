import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type RestaurantFoodTypeModel = runtime.Types.Result.DefaultSelection<Prisma.$RestaurantFoodTypePayload>;
export type AggregateRestaurantFoodType = {
    _count: RestaurantFoodTypeCountAggregateOutputType | null;
    _avg: RestaurantFoodTypeAvgAggregateOutputType | null;
    _sum: RestaurantFoodTypeSumAggregateOutputType | null;
    _min: RestaurantFoodTypeMinAggregateOutputType | null;
    _max: RestaurantFoodTypeMaxAggregateOutputType | null;
};
export type RestaurantFoodTypeAvgAggregateOutputType = {
    restaurantId: number | null;
    foodTypeId: number | null;
};
export type RestaurantFoodTypeSumAggregateOutputType = {
    restaurantId: number | null;
    foodTypeId: number | null;
};
export type RestaurantFoodTypeMinAggregateOutputType = {
    restaurantId: number | null;
    foodTypeId: number | null;
};
export type RestaurantFoodTypeMaxAggregateOutputType = {
    restaurantId: number | null;
    foodTypeId: number | null;
};
export type RestaurantFoodTypeCountAggregateOutputType = {
    restaurantId: number;
    foodTypeId: number;
    _all: number;
};
export type RestaurantFoodTypeAvgAggregateInputType = {
    restaurantId?: true;
    foodTypeId?: true;
};
export type RestaurantFoodTypeSumAggregateInputType = {
    restaurantId?: true;
    foodTypeId?: true;
};
export type RestaurantFoodTypeMinAggregateInputType = {
    restaurantId?: true;
    foodTypeId?: true;
};
export type RestaurantFoodTypeMaxAggregateInputType = {
    restaurantId?: true;
    foodTypeId?: true;
};
export type RestaurantFoodTypeCountAggregateInputType = {
    restaurantId?: true;
    foodTypeId?: true;
    _all?: true;
};
export type RestaurantFoodTypeAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RestaurantFoodTypeWhereInput;
    orderBy?: Prisma.RestaurantFoodTypeOrderByWithRelationInput | Prisma.RestaurantFoodTypeOrderByWithRelationInput[];
    cursor?: Prisma.RestaurantFoodTypeWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | RestaurantFoodTypeCountAggregateInputType;
    _avg?: RestaurantFoodTypeAvgAggregateInputType;
    _sum?: RestaurantFoodTypeSumAggregateInputType;
    _min?: RestaurantFoodTypeMinAggregateInputType;
    _max?: RestaurantFoodTypeMaxAggregateInputType;
};
export type GetRestaurantFoodTypeAggregateType<T extends RestaurantFoodTypeAggregateArgs> = {
    [P in keyof T & keyof AggregateRestaurantFoodType]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateRestaurantFoodType[P]> : Prisma.GetScalarType<T[P], AggregateRestaurantFoodType[P]>;
};
export type RestaurantFoodTypeGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RestaurantFoodTypeWhereInput;
    orderBy?: Prisma.RestaurantFoodTypeOrderByWithAggregationInput | Prisma.RestaurantFoodTypeOrderByWithAggregationInput[];
    by: Prisma.RestaurantFoodTypeScalarFieldEnum[] | Prisma.RestaurantFoodTypeScalarFieldEnum;
    having?: Prisma.RestaurantFoodTypeScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: RestaurantFoodTypeCountAggregateInputType | true;
    _avg?: RestaurantFoodTypeAvgAggregateInputType;
    _sum?: RestaurantFoodTypeSumAggregateInputType;
    _min?: RestaurantFoodTypeMinAggregateInputType;
    _max?: RestaurantFoodTypeMaxAggregateInputType;
};
export type RestaurantFoodTypeGroupByOutputType = {
    restaurantId: number;
    foodTypeId: number;
    _count: RestaurantFoodTypeCountAggregateOutputType | null;
    _avg: RestaurantFoodTypeAvgAggregateOutputType | null;
    _sum: RestaurantFoodTypeSumAggregateOutputType | null;
    _min: RestaurantFoodTypeMinAggregateOutputType | null;
    _max: RestaurantFoodTypeMaxAggregateOutputType | null;
};
export type GetRestaurantFoodTypeGroupByPayload<T extends RestaurantFoodTypeGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<RestaurantFoodTypeGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof RestaurantFoodTypeGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], RestaurantFoodTypeGroupByOutputType[P]> : Prisma.GetScalarType<T[P], RestaurantFoodTypeGroupByOutputType[P]>;
}>>;
export type RestaurantFoodTypeWhereInput = {
    AND?: Prisma.RestaurantFoodTypeWhereInput | Prisma.RestaurantFoodTypeWhereInput[];
    OR?: Prisma.RestaurantFoodTypeWhereInput[];
    NOT?: Prisma.RestaurantFoodTypeWhereInput | Prisma.RestaurantFoodTypeWhereInput[];
    restaurantId?: Prisma.IntFilter<"RestaurantFoodType"> | number;
    foodTypeId?: Prisma.IntFilter<"RestaurantFoodType"> | number;
    restaurant?: Prisma.XOR<Prisma.RestaurantScalarRelationFilter, Prisma.RestaurantWhereInput>;
    foodType?: Prisma.XOR<Prisma.FoodTypeScalarRelationFilter, Prisma.FoodTypeWhereInput>;
};
export type RestaurantFoodTypeOrderByWithRelationInput = {
    restaurantId?: Prisma.SortOrder;
    foodTypeId?: Prisma.SortOrder;
    restaurant?: Prisma.RestaurantOrderByWithRelationInput;
    foodType?: Prisma.FoodTypeOrderByWithRelationInput;
};
export type RestaurantFoodTypeWhereUniqueInput = Prisma.AtLeast<{
    restaurantId_foodTypeId?: Prisma.RestaurantFoodTypeRestaurantIdFoodTypeIdCompoundUniqueInput;
    AND?: Prisma.RestaurantFoodTypeWhereInput | Prisma.RestaurantFoodTypeWhereInput[];
    OR?: Prisma.RestaurantFoodTypeWhereInput[];
    NOT?: Prisma.RestaurantFoodTypeWhereInput | Prisma.RestaurantFoodTypeWhereInput[];
    restaurantId?: Prisma.IntFilter<"RestaurantFoodType"> | number;
    foodTypeId?: Prisma.IntFilter<"RestaurantFoodType"> | number;
    restaurant?: Prisma.XOR<Prisma.RestaurantScalarRelationFilter, Prisma.RestaurantWhereInput>;
    foodType?: Prisma.XOR<Prisma.FoodTypeScalarRelationFilter, Prisma.FoodTypeWhereInput>;
}, "restaurantId_foodTypeId">;
export type RestaurantFoodTypeOrderByWithAggregationInput = {
    restaurantId?: Prisma.SortOrder;
    foodTypeId?: Prisma.SortOrder;
    _count?: Prisma.RestaurantFoodTypeCountOrderByAggregateInput;
    _avg?: Prisma.RestaurantFoodTypeAvgOrderByAggregateInput;
    _max?: Prisma.RestaurantFoodTypeMaxOrderByAggregateInput;
    _min?: Prisma.RestaurantFoodTypeMinOrderByAggregateInput;
    _sum?: Prisma.RestaurantFoodTypeSumOrderByAggregateInput;
};
export type RestaurantFoodTypeScalarWhereWithAggregatesInput = {
    AND?: Prisma.RestaurantFoodTypeScalarWhereWithAggregatesInput | Prisma.RestaurantFoodTypeScalarWhereWithAggregatesInput[];
    OR?: Prisma.RestaurantFoodTypeScalarWhereWithAggregatesInput[];
    NOT?: Prisma.RestaurantFoodTypeScalarWhereWithAggregatesInput | Prisma.RestaurantFoodTypeScalarWhereWithAggregatesInput[];
    restaurantId?: Prisma.IntWithAggregatesFilter<"RestaurantFoodType"> | number;
    foodTypeId?: Prisma.IntWithAggregatesFilter<"RestaurantFoodType"> | number;
};
export type RestaurantFoodTypeCreateInput = {
    restaurant: Prisma.RestaurantCreateNestedOneWithoutFoodTypesInput;
    foodType: Prisma.FoodTypeCreateNestedOneWithoutRestaurantsInput;
};
export type RestaurantFoodTypeUncheckedCreateInput = {
    restaurantId: number;
    foodTypeId: number;
};
export type RestaurantFoodTypeUpdateInput = {
    restaurant?: Prisma.RestaurantUpdateOneRequiredWithoutFoodTypesNestedInput;
    foodType?: Prisma.FoodTypeUpdateOneRequiredWithoutRestaurantsNestedInput;
};
export type RestaurantFoodTypeUncheckedUpdateInput = {
    restaurantId?: Prisma.IntFieldUpdateOperationsInput | number;
    foodTypeId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type RestaurantFoodTypeCreateManyInput = {
    restaurantId: number;
    foodTypeId: number;
};
export type RestaurantFoodTypeUpdateManyMutationInput = {};
export type RestaurantFoodTypeUncheckedUpdateManyInput = {
    restaurantId?: Prisma.IntFieldUpdateOperationsInput | number;
    foodTypeId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type RestaurantFoodTypeListRelationFilter = {
    every?: Prisma.RestaurantFoodTypeWhereInput;
    some?: Prisma.RestaurantFoodTypeWhereInput;
    none?: Prisma.RestaurantFoodTypeWhereInput;
};
export type RestaurantFoodTypeOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type RestaurantFoodTypeRestaurantIdFoodTypeIdCompoundUniqueInput = {
    restaurantId: number;
    foodTypeId: number;
};
export type RestaurantFoodTypeCountOrderByAggregateInput = {
    restaurantId?: Prisma.SortOrder;
    foodTypeId?: Prisma.SortOrder;
};
export type RestaurantFoodTypeAvgOrderByAggregateInput = {
    restaurantId?: Prisma.SortOrder;
    foodTypeId?: Prisma.SortOrder;
};
export type RestaurantFoodTypeMaxOrderByAggregateInput = {
    restaurantId?: Prisma.SortOrder;
    foodTypeId?: Prisma.SortOrder;
};
export type RestaurantFoodTypeMinOrderByAggregateInput = {
    restaurantId?: Prisma.SortOrder;
    foodTypeId?: Prisma.SortOrder;
};
export type RestaurantFoodTypeSumOrderByAggregateInput = {
    restaurantId?: Prisma.SortOrder;
    foodTypeId?: Prisma.SortOrder;
};
export type RestaurantFoodTypeCreateNestedManyWithoutRestaurantInput = {
    create?: Prisma.XOR<Prisma.RestaurantFoodTypeCreateWithoutRestaurantInput, Prisma.RestaurantFoodTypeUncheckedCreateWithoutRestaurantInput> | Prisma.RestaurantFoodTypeCreateWithoutRestaurantInput[] | Prisma.RestaurantFoodTypeUncheckedCreateWithoutRestaurantInput[];
    connectOrCreate?: Prisma.RestaurantFoodTypeCreateOrConnectWithoutRestaurantInput | Prisma.RestaurantFoodTypeCreateOrConnectWithoutRestaurantInput[];
    createMany?: Prisma.RestaurantFoodTypeCreateManyRestaurantInputEnvelope;
    connect?: Prisma.RestaurantFoodTypeWhereUniqueInput | Prisma.RestaurantFoodTypeWhereUniqueInput[];
};
export type RestaurantFoodTypeUncheckedCreateNestedManyWithoutRestaurantInput = {
    create?: Prisma.XOR<Prisma.RestaurantFoodTypeCreateWithoutRestaurantInput, Prisma.RestaurantFoodTypeUncheckedCreateWithoutRestaurantInput> | Prisma.RestaurantFoodTypeCreateWithoutRestaurantInput[] | Prisma.RestaurantFoodTypeUncheckedCreateWithoutRestaurantInput[];
    connectOrCreate?: Prisma.RestaurantFoodTypeCreateOrConnectWithoutRestaurantInput | Prisma.RestaurantFoodTypeCreateOrConnectWithoutRestaurantInput[];
    createMany?: Prisma.RestaurantFoodTypeCreateManyRestaurantInputEnvelope;
    connect?: Prisma.RestaurantFoodTypeWhereUniqueInput | Prisma.RestaurantFoodTypeWhereUniqueInput[];
};
export type RestaurantFoodTypeUpdateManyWithoutRestaurantNestedInput = {
    create?: Prisma.XOR<Prisma.RestaurantFoodTypeCreateWithoutRestaurantInput, Prisma.RestaurantFoodTypeUncheckedCreateWithoutRestaurantInput> | Prisma.RestaurantFoodTypeCreateWithoutRestaurantInput[] | Prisma.RestaurantFoodTypeUncheckedCreateWithoutRestaurantInput[];
    connectOrCreate?: Prisma.RestaurantFoodTypeCreateOrConnectWithoutRestaurantInput | Prisma.RestaurantFoodTypeCreateOrConnectWithoutRestaurantInput[];
    upsert?: Prisma.RestaurantFoodTypeUpsertWithWhereUniqueWithoutRestaurantInput | Prisma.RestaurantFoodTypeUpsertWithWhereUniqueWithoutRestaurantInput[];
    createMany?: Prisma.RestaurantFoodTypeCreateManyRestaurantInputEnvelope;
    set?: Prisma.RestaurantFoodTypeWhereUniqueInput | Prisma.RestaurantFoodTypeWhereUniqueInput[];
    disconnect?: Prisma.RestaurantFoodTypeWhereUniqueInput | Prisma.RestaurantFoodTypeWhereUniqueInput[];
    delete?: Prisma.RestaurantFoodTypeWhereUniqueInput | Prisma.RestaurantFoodTypeWhereUniqueInput[];
    connect?: Prisma.RestaurantFoodTypeWhereUniqueInput | Prisma.RestaurantFoodTypeWhereUniqueInput[];
    update?: Prisma.RestaurantFoodTypeUpdateWithWhereUniqueWithoutRestaurantInput | Prisma.RestaurantFoodTypeUpdateWithWhereUniqueWithoutRestaurantInput[];
    updateMany?: Prisma.RestaurantFoodTypeUpdateManyWithWhereWithoutRestaurantInput | Prisma.RestaurantFoodTypeUpdateManyWithWhereWithoutRestaurantInput[];
    deleteMany?: Prisma.RestaurantFoodTypeScalarWhereInput | Prisma.RestaurantFoodTypeScalarWhereInput[];
};
export type RestaurantFoodTypeUncheckedUpdateManyWithoutRestaurantNestedInput = {
    create?: Prisma.XOR<Prisma.RestaurantFoodTypeCreateWithoutRestaurantInput, Prisma.RestaurantFoodTypeUncheckedCreateWithoutRestaurantInput> | Prisma.RestaurantFoodTypeCreateWithoutRestaurantInput[] | Prisma.RestaurantFoodTypeUncheckedCreateWithoutRestaurantInput[];
    connectOrCreate?: Prisma.RestaurantFoodTypeCreateOrConnectWithoutRestaurantInput | Prisma.RestaurantFoodTypeCreateOrConnectWithoutRestaurantInput[];
    upsert?: Prisma.RestaurantFoodTypeUpsertWithWhereUniqueWithoutRestaurantInput | Prisma.RestaurantFoodTypeUpsertWithWhereUniqueWithoutRestaurantInput[];
    createMany?: Prisma.RestaurantFoodTypeCreateManyRestaurantInputEnvelope;
    set?: Prisma.RestaurantFoodTypeWhereUniqueInput | Prisma.RestaurantFoodTypeWhereUniqueInput[];
    disconnect?: Prisma.RestaurantFoodTypeWhereUniqueInput | Prisma.RestaurantFoodTypeWhereUniqueInput[];
    delete?: Prisma.RestaurantFoodTypeWhereUniqueInput | Prisma.RestaurantFoodTypeWhereUniqueInput[];
    connect?: Prisma.RestaurantFoodTypeWhereUniqueInput | Prisma.RestaurantFoodTypeWhereUniqueInput[];
    update?: Prisma.RestaurantFoodTypeUpdateWithWhereUniqueWithoutRestaurantInput | Prisma.RestaurantFoodTypeUpdateWithWhereUniqueWithoutRestaurantInput[];
    updateMany?: Prisma.RestaurantFoodTypeUpdateManyWithWhereWithoutRestaurantInput | Prisma.RestaurantFoodTypeUpdateManyWithWhereWithoutRestaurantInput[];
    deleteMany?: Prisma.RestaurantFoodTypeScalarWhereInput | Prisma.RestaurantFoodTypeScalarWhereInput[];
};
export type RestaurantFoodTypeCreateNestedManyWithoutFoodTypeInput = {
    create?: Prisma.XOR<Prisma.RestaurantFoodTypeCreateWithoutFoodTypeInput, Prisma.RestaurantFoodTypeUncheckedCreateWithoutFoodTypeInput> | Prisma.RestaurantFoodTypeCreateWithoutFoodTypeInput[] | Prisma.RestaurantFoodTypeUncheckedCreateWithoutFoodTypeInput[];
    connectOrCreate?: Prisma.RestaurantFoodTypeCreateOrConnectWithoutFoodTypeInput | Prisma.RestaurantFoodTypeCreateOrConnectWithoutFoodTypeInput[];
    createMany?: Prisma.RestaurantFoodTypeCreateManyFoodTypeInputEnvelope;
    connect?: Prisma.RestaurantFoodTypeWhereUniqueInput | Prisma.RestaurantFoodTypeWhereUniqueInput[];
};
export type RestaurantFoodTypeUncheckedCreateNestedManyWithoutFoodTypeInput = {
    create?: Prisma.XOR<Prisma.RestaurantFoodTypeCreateWithoutFoodTypeInput, Prisma.RestaurantFoodTypeUncheckedCreateWithoutFoodTypeInput> | Prisma.RestaurantFoodTypeCreateWithoutFoodTypeInput[] | Prisma.RestaurantFoodTypeUncheckedCreateWithoutFoodTypeInput[];
    connectOrCreate?: Prisma.RestaurantFoodTypeCreateOrConnectWithoutFoodTypeInput | Prisma.RestaurantFoodTypeCreateOrConnectWithoutFoodTypeInput[];
    createMany?: Prisma.RestaurantFoodTypeCreateManyFoodTypeInputEnvelope;
    connect?: Prisma.RestaurantFoodTypeWhereUniqueInput | Prisma.RestaurantFoodTypeWhereUniqueInput[];
};
export type RestaurantFoodTypeUpdateManyWithoutFoodTypeNestedInput = {
    create?: Prisma.XOR<Prisma.RestaurantFoodTypeCreateWithoutFoodTypeInput, Prisma.RestaurantFoodTypeUncheckedCreateWithoutFoodTypeInput> | Prisma.RestaurantFoodTypeCreateWithoutFoodTypeInput[] | Prisma.RestaurantFoodTypeUncheckedCreateWithoutFoodTypeInput[];
    connectOrCreate?: Prisma.RestaurantFoodTypeCreateOrConnectWithoutFoodTypeInput | Prisma.RestaurantFoodTypeCreateOrConnectWithoutFoodTypeInput[];
    upsert?: Prisma.RestaurantFoodTypeUpsertWithWhereUniqueWithoutFoodTypeInput | Prisma.RestaurantFoodTypeUpsertWithWhereUniqueWithoutFoodTypeInput[];
    createMany?: Prisma.RestaurantFoodTypeCreateManyFoodTypeInputEnvelope;
    set?: Prisma.RestaurantFoodTypeWhereUniqueInput | Prisma.RestaurantFoodTypeWhereUniqueInput[];
    disconnect?: Prisma.RestaurantFoodTypeWhereUniqueInput | Prisma.RestaurantFoodTypeWhereUniqueInput[];
    delete?: Prisma.RestaurantFoodTypeWhereUniqueInput | Prisma.RestaurantFoodTypeWhereUniqueInput[];
    connect?: Prisma.RestaurantFoodTypeWhereUniqueInput | Prisma.RestaurantFoodTypeWhereUniqueInput[];
    update?: Prisma.RestaurantFoodTypeUpdateWithWhereUniqueWithoutFoodTypeInput | Prisma.RestaurantFoodTypeUpdateWithWhereUniqueWithoutFoodTypeInput[];
    updateMany?: Prisma.RestaurantFoodTypeUpdateManyWithWhereWithoutFoodTypeInput | Prisma.RestaurantFoodTypeUpdateManyWithWhereWithoutFoodTypeInput[];
    deleteMany?: Prisma.RestaurantFoodTypeScalarWhereInput | Prisma.RestaurantFoodTypeScalarWhereInput[];
};
export type RestaurantFoodTypeUncheckedUpdateManyWithoutFoodTypeNestedInput = {
    create?: Prisma.XOR<Prisma.RestaurantFoodTypeCreateWithoutFoodTypeInput, Prisma.RestaurantFoodTypeUncheckedCreateWithoutFoodTypeInput> | Prisma.RestaurantFoodTypeCreateWithoutFoodTypeInput[] | Prisma.RestaurantFoodTypeUncheckedCreateWithoutFoodTypeInput[];
    connectOrCreate?: Prisma.RestaurantFoodTypeCreateOrConnectWithoutFoodTypeInput | Prisma.RestaurantFoodTypeCreateOrConnectWithoutFoodTypeInput[];
    upsert?: Prisma.RestaurantFoodTypeUpsertWithWhereUniqueWithoutFoodTypeInput | Prisma.RestaurantFoodTypeUpsertWithWhereUniqueWithoutFoodTypeInput[];
    createMany?: Prisma.RestaurantFoodTypeCreateManyFoodTypeInputEnvelope;
    set?: Prisma.RestaurantFoodTypeWhereUniqueInput | Prisma.RestaurantFoodTypeWhereUniqueInput[];
    disconnect?: Prisma.RestaurantFoodTypeWhereUniqueInput | Prisma.RestaurantFoodTypeWhereUniqueInput[];
    delete?: Prisma.RestaurantFoodTypeWhereUniqueInput | Prisma.RestaurantFoodTypeWhereUniqueInput[];
    connect?: Prisma.RestaurantFoodTypeWhereUniqueInput | Prisma.RestaurantFoodTypeWhereUniqueInput[];
    update?: Prisma.RestaurantFoodTypeUpdateWithWhereUniqueWithoutFoodTypeInput | Prisma.RestaurantFoodTypeUpdateWithWhereUniqueWithoutFoodTypeInput[];
    updateMany?: Prisma.RestaurantFoodTypeUpdateManyWithWhereWithoutFoodTypeInput | Prisma.RestaurantFoodTypeUpdateManyWithWhereWithoutFoodTypeInput[];
    deleteMany?: Prisma.RestaurantFoodTypeScalarWhereInput | Prisma.RestaurantFoodTypeScalarWhereInput[];
};
export type RestaurantFoodTypeCreateWithoutRestaurantInput = {
    foodType: Prisma.FoodTypeCreateNestedOneWithoutRestaurantsInput;
};
export type RestaurantFoodTypeUncheckedCreateWithoutRestaurantInput = {
    foodTypeId: number;
};
export type RestaurantFoodTypeCreateOrConnectWithoutRestaurantInput = {
    where: Prisma.RestaurantFoodTypeWhereUniqueInput;
    create: Prisma.XOR<Prisma.RestaurantFoodTypeCreateWithoutRestaurantInput, Prisma.RestaurantFoodTypeUncheckedCreateWithoutRestaurantInput>;
};
export type RestaurantFoodTypeCreateManyRestaurantInputEnvelope = {
    data: Prisma.RestaurantFoodTypeCreateManyRestaurantInput | Prisma.RestaurantFoodTypeCreateManyRestaurantInput[];
    skipDuplicates?: boolean;
};
export type RestaurantFoodTypeUpsertWithWhereUniqueWithoutRestaurantInput = {
    where: Prisma.RestaurantFoodTypeWhereUniqueInput;
    update: Prisma.XOR<Prisma.RestaurantFoodTypeUpdateWithoutRestaurantInput, Prisma.RestaurantFoodTypeUncheckedUpdateWithoutRestaurantInput>;
    create: Prisma.XOR<Prisma.RestaurantFoodTypeCreateWithoutRestaurantInput, Prisma.RestaurantFoodTypeUncheckedCreateWithoutRestaurantInput>;
};
export type RestaurantFoodTypeUpdateWithWhereUniqueWithoutRestaurantInput = {
    where: Prisma.RestaurantFoodTypeWhereUniqueInput;
    data: Prisma.XOR<Prisma.RestaurantFoodTypeUpdateWithoutRestaurantInput, Prisma.RestaurantFoodTypeUncheckedUpdateWithoutRestaurantInput>;
};
export type RestaurantFoodTypeUpdateManyWithWhereWithoutRestaurantInput = {
    where: Prisma.RestaurantFoodTypeScalarWhereInput;
    data: Prisma.XOR<Prisma.RestaurantFoodTypeUpdateManyMutationInput, Prisma.RestaurantFoodTypeUncheckedUpdateManyWithoutRestaurantInput>;
};
export type RestaurantFoodTypeScalarWhereInput = {
    AND?: Prisma.RestaurantFoodTypeScalarWhereInput | Prisma.RestaurantFoodTypeScalarWhereInput[];
    OR?: Prisma.RestaurantFoodTypeScalarWhereInput[];
    NOT?: Prisma.RestaurantFoodTypeScalarWhereInput | Prisma.RestaurantFoodTypeScalarWhereInput[];
    restaurantId?: Prisma.IntFilter<"RestaurantFoodType"> | number;
    foodTypeId?: Prisma.IntFilter<"RestaurantFoodType"> | number;
};
export type RestaurantFoodTypeCreateWithoutFoodTypeInput = {
    restaurant: Prisma.RestaurantCreateNestedOneWithoutFoodTypesInput;
};
export type RestaurantFoodTypeUncheckedCreateWithoutFoodTypeInput = {
    restaurantId: number;
};
export type RestaurantFoodTypeCreateOrConnectWithoutFoodTypeInput = {
    where: Prisma.RestaurantFoodTypeWhereUniqueInput;
    create: Prisma.XOR<Prisma.RestaurantFoodTypeCreateWithoutFoodTypeInput, Prisma.RestaurantFoodTypeUncheckedCreateWithoutFoodTypeInput>;
};
export type RestaurantFoodTypeCreateManyFoodTypeInputEnvelope = {
    data: Prisma.RestaurantFoodTypeCreateManyFoodTypeInput | Prisma.RestaurantFoodTypeCreateManyFoodTypeInput[];
    skipDuplicates?: boolean;
};
export type RestaurantFoodTypeUpsertWithWhereUniqueWithoutFoodTypeInput = {
    where: Prisma.RestaurantFoodTypeWhereUniqueInput;
    update: Prisma.XOR<Prisma.RestaurantFoodTypeUpdateWithoutFoodTypeInput, Prisma.RestaurantFoodTypeUncheckedUpdateWithoutFoodTypeInput>;
    create: Prisma.XOR<Prisma.RestaurantFoodTypeCreateWithoutFoodTypeInput, Prisma.RestaurantFoodTypeUncheckedCreateWithoutFoodTypeInput>;
};
export type RestaurantFoodTypeUpdateWithWhereUniqueWithoutFoodTypeInput = {
    where: Prisma.RestaurantFoodTypeWhereUniqueInput;
    data: Prisma.XOR<Prisma.RestaurantFoodTypeUpdateWithoutFoodTypeInput, Prisma.RestaurantFoodTypeUncheckedUpdateWithoutFoodTypeInput>;
};
export type RestaurantFoodTypeUpdateManyWithWhereWithoutFoodTypeInput = {
    where: Prisma.RestaurantFoodTypeScalarWhereInput;
    data: Prisma.XOR<Prisma.RestaurantFoodTypeUpdateManyMutationInput, Prisma.RestaurantFoodTypeUncheckedUpdateManyWithoutFoodTypeInput>;
};
export type RestaurantFoodTypeCreateManyRestaurantInput = {
    foodTypeId: number;
};
export type RestaurantFoodTypeUpdateWithoutRestaurantInput = {
    foodType?: Prisma.FoodTypeUpdateOneRequiredWithoutRestaurantsNestedInput;
};
export type RestaurantFoodTypeUncheckedUpdateWithoutRestaurantInput = {
    foodTypeId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type RestaurantFoodTypeUncheckedUpdateManyWithoutRestaurantInput = {
    foodTypeId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type RestaurantFoodTypeCreateManyFoodTypeInput = {
    restaurantId: number;
};
export type RestaurantFoodTypeUpdateWithoutFoodTypeInput = {
    restaurant?: Prisma.RestaurantUpdateOneRequiredWithoutFoodTypesNestedInput;
};
export type RestaurantFoodTypeUncheckedUpdateWithoutFoodTypeInput = {
    restaurantId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type RestaurantFoodTypeUncheckedUpdateManyWithoutFoodTypeInput = {
    restaurantId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type RestaurantFoodTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    restaurantId?: boolean;
    foodTypeId?: boolean;
    restaurant?: boolean | Prisma.RestaurantDefaultArgs<ExtArgs>;
    foodType?: boolean | Prisma.FoodTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["restaurantFoodType"]>;
export type RestaurantFoodTypeSelectScalar = {
    restaurantId?: boolean;
    foodTypeId?: boolean;
};
export type RestaurantFoodTypeOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"restaurantId" | "foodTypeId", ExtArgs["result"]["restaurantFoodType"]>;
export type RestaurantFoodTypeInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    restaurant?: boolean | Prisma.RestaurantDefaultArgs<ExtArgs>;
    foodType?: boolean | Prisma.FoodTypeDefaultArgs<ExtArgs>;
};
export type $RestaurantFoodTypePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "RestaurantFoodType";
    objects: {
        restaurant: Prisma.$RestaurantPayload<ExtArgs>;
        foodType: Prisma.$FoodTypePayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        restaurantId: number;
        foodTypeId: number;
    }, ExtArgs["result"]["restaurantFoodType"]>;
    composites: {};
};
export type RestaurantFoodTypeGetPayload<S extends boolean | null | undefined | RestaurantFoodTypeDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$RestaurantFoodTypePayload, S>;
export type RestaurantFoodTypeCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<RestaurantFoodTypeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: RestaurantFoodTypeCountAggregateInputType | true;
};
export interface RestaurantFoodTypeDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['RestaurantFoodType'];
        meta: {
            name: 'RestaurantFoodType';
        };
    };
    findUnique<T extends RestaurantFoodTypeFindUniqueArgs>(args: Prisma.SelectSubset<T, RestaurantFoodTypeFindUniqueArgs<ExtArgs>>): Prisma.Prisma__RestaurantFoodTypeClient<runtime.Types.Result.GetResult<Prisma.$RestaurantFoodTypePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends RestaurantFoodTypeFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, RestaurantFoodTypeFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__RestaurantFoodTypeClient<runtime.Types.Result.GetResult<Prisma.$RestaurantFoodTypePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends RestaurantFoodTypeFindFirstArgs>(args?: Prisma.SelectSubset<T, RestaurantFoodTypeFindFirstArgs<ExtArgs>>): Prisma.Prisma__RestaurantFoodTypeClient<runtime.Types.Result.GetResult<Prisma.$RestaurantFoodTypePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends RestaurantFoodTypeFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, RestaurantFoodTypeFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__RestaurantFoodTypeClient<runtime.Types.Result.GetResult<Prisma.$RestaurantFoodTypePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends RestaurantFoodTypeFindManyArgs>(args?: Prisma.SelectSubset<T, RestaurantFoodTypeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RestaurantFoodTypePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends RestaurantFoodTypeCreateArgs>(args: Prisma.SelectSubset<T, RestaurantFoodTypeCreateArgs<ExtArgs>>): Prisma.Prisma__RestaurantFoodTypeClient<runtime.Types.Result.GetResult<Prisma.$RestaurantFoodTypePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends RestaurantFoodTypeCreateManyArgs>(args?: Prisma.SelectSubset<T, RestaurantFoodTypeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends RestaurantFoodTypeDeleteArgs>(args: Prisma.SelectSubset<T, RestaurantFoodTypeDeleteArgs<ExtArgs>>): Prisma.Prisma__RestaurantFoodTypeClient<runtime.Types.Result.GetResult<Prisma.$RestaurantFoodTypePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends RestaurantFoodTypeUpdateArgs>(args: Prisma.SelectSubset<T, RestaurantFoodTypeUpdateArgs<ExtArgs>>): Prisma.Prisma__RestaurantFoodTypeClient<runtime.Types.Result.GetResult<Prisma.$RestaurantFoodTypePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends RestaurantFoodTypeDeleteManyArgs>(args?: Prisma.SelectSubset<T, RestaurantFoodTypeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends RestaurantFoodTypeUpdateManyArgs>(args: Prisma.SelectSubset<T, RestaurantFoodTypeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends RestaurantFoodTypeUpsertArgs>(args: Prisma.SelectSubset<T, RestaurantFoodTypeUpsertArgs<ExtArgs>>): Prisma.Prisma__RestaurantFoodTypeClient<runtime.Types.Result.GetResult<Prisma.$RestaurantFoodTypePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends RestaurantFoodTypeCountArgs>(args?: Prisma.Subset<T, RestaurantFoodTypeCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], RestaurantFoodTypeCountAggregateOutputType> : number>;
    aggregate<T extends RestaurantFoodTypeAggregateArgs>(args: Prisma.Subset<T, RestaurantFoodTypeAggregateArgs>): Prisma.PrismaPromise<GetRestaurantFoodTypeAggregateType<T>>;
    groupBy<T extends RestaurantFoodTypeGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: RestaurantFoodTypeGroupByArgs['orderBy'];
    } : {
        orderBy?: RestaurantFoodTypeGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, RestaurantFoodTypeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRestaurantFoodTypeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: RestaurantFoodTypeFieldRefs;
}
export interface Prisma__RestaurantFoodTypeClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    restaurant<T extends Prisma.RestaurantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.RestaurantDefaultArgs<ExtArgs>>): Prisma.Prisma__RestaurantClient<runtime.Types.Result.GetResult<Prisma.$RestaurantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    foodType<T extends Prisma.FoodTypeDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FoodTypeDefaultArgs<ExtArgs>>): Prisma.Prisma__FoodTypeClient<runtime.Types.Result.GetResult<Prisma.$FoodTypePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface RestaurantFoodTypeFieldRefs {
    readonly restaurantId: Prisma.FieldRef<"RestaurantFoodType", 'Int'>;
    readonly foodTypeId: Prisma.FieldRef<"RestaurantFoodType", 'Int'>;
}
export type RestaurantFoodTypeFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RestaurantFoodTypeSelect<ExtArgs> | null;
    omit?: Prisma.RestaurantFoodTypeOmit<ExtArgs> | null;
    include?: Prisma.RestaurantFoodTypeInclude<ExtArgs> | null;
    where: Prisma.RestaurantFoodTypeWhereUniqueInput;
};
export type RestaurantFoodTypeFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RestaurantFoodTypeSelect<ExtArgs> | null;
    omit?: Prisma.RestaurantFoodTypeOmit<ExtArgs> | null;
    include?: Prisma.RestaurantFoodTypeInclude<ExtArgs> | null;
    where: Prisma.RestaurantFoodTypeWhereUniqueInput;
};
export type RestaurantFoodTypeFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RestaurantFoodTypeSelect<ExtArgs> | null;
    omit?: Prisma.RestaurantFoodTypeOmit<ExtArgs> | null;
    include?: Prisma.RestaurantFoodTypeInclude<ExtArgs> | null;
    where?: Prisma.RestaurantFoodTypeWhereInput;
    orderBy?: Prisma.RestaurantFoodTypeOrderByWithRelationInput | Prisma.RestaurantFoodTypeOrderByWithRelationInput[];
    cursor?: Prisma.RestaurantFoodTypeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RestaurantFoodTypeScalarFieldEnum | Prisma.RestaurantFoodTypeScalarFieldEnum[];
};
export type RestaurantFoodTypeFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RestaurantFoodTypeSelect<ExtArgs> | null;
    omit?: Prisma.RestaurantFoodTypeOmit<ExtArgs> | null;
    include?: Prisma.RestaurantFoodTypeInclude<ExtArgs> | null;
    where?: Prisma.RestaurantFoodTypeWhereInput;
    orderBy?: Prisma.RestaurantFoodTypeOrderByWithRelationInput | Prisma.RestaurantFoodTypeOrderByWithRelationInput[];
    cursor?: Prisma.RestaurantFoodTypeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RestaurantFoodTypeScalarFieldEnum | Prisma.RestaurantFoodTypeScalarFieldEnum[];
};
export type RestaurantFoodTypeFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RestaurantFoodTypeSelect<ExtArgs> | null;
    omit?: Prisma.RestaurantFoodTypeOmit<ExtArgs> | null;
    include?: Prisma.RestaurantFoodTypeInclude<ExtArgs> | null;
    where?: Prisma.RestaurantFoodTypeWhereInput;
    orderBy?: Prisma.RestaurantFoodTypeOrderByWithRelationInput | Prisma.RestaurantFoodTypeOrderByWithRelationInput[];
    cursor?: Prisma.RestaurantFoodTypeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RestaurantFoodTypeScalarFieldEnum | Prisma.RestaurantFoodTypeScalarFieldEnum[];
};
export type RestaurantFoodTypeCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RestaurantFoodTypeSelect<ExtArgs> | null;
    omit?: Prisma.RestaurantFoodTypeOmit<ExtArgs> | null;
    include?: Prisma.RestaurantFoodTypeInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.RestaurantFoodTypeCreateInput, Prisma.RestaurantFoodTypeUncheckedCreateInput>;
};
export type RestaurantFoodTypeCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.RestaurantFoodTypeCreateManyInput | Prisma.RestaurantFoodTypeCreateManyInput[];
    skipDuplicates?: boolean;
};
export type RestaurantFoodTypeUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RestaurantFoodTypeSelect<ExtArgs> | null;
    omit?: Prisma.RestaurantFoodTypeOmit<ExtArgs> | null;
    include?: Prisma.RestaurantFoodTypeInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.RestaurantFoodTypeUpdateInput, Prisma.RestaurantFoodTypeUncheckedUpdateInput>;
    where: Prisma.RestaurantFoodTypeWhereUniqueInput;
};
export type RestaurantFoodTypeUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.RestaurantFoodTypeUpdateManyMutationInput, Prisma.RestaurantFoodTypeUncheckedUpdateManyInput>;
    where?: Prisma.RestaurantFoodTypeWhereInput;
    limit?: number;
};
export type RestaurantFoodTypeUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RestaurantFoodTypeSelect<ExtArgs> | null;
    omit?: Prisma.RestaurantFoodTypeOmit<ExtArgs> | null;
    include?: Prisma.RestaurantFoodTypeInclude<ExtArgs> | null;
    where: Prisma.RestaurantFoodTypeWhereUniqueInput;
    create: Prisma.XOR<Prisma.RestaurantFoodTypeCreateInput, Prisma.RestaurantFoodTypeUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.RestaurantFoodTypeUpdateInput, Prisma.RestaurantFoodTypeUncheckedUpdateInput>;
};
export type RestaurantFoodTypeDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RestaurantFoodTypeSelect<ExtArgs> | null;
    omit?: Prisma.RestaurantFoodTypeOmit<ExtArgs> | null;
    include?: Prisma.RestaurantFoodTypeInclude<ExtArgs> | null;
    where: Prisma.RestaurantFoodTypeWhereUniqueInput;
};
export type RestaurantFoodTypeDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RestaurantFoodTypeWhereInput;
    limit?: number;
};
export type RestaurantFoodTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RestaurantFoodTypeSelect<ExtArgs> | null;
    omit?: Prisma.RestaurantFoodTypeOmit<ExtArgs> | null;
    include?: Prisma.RestaurantFoodTypeInclude<ExtArgs> | null;
};
