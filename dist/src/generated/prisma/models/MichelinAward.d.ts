import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type MichelinAwardModel = runtime.Types.Result.DefaultSelection<Prisma.$MichelinAwardPayload>;
export type AggregateMichelinAward = {
    _count: MichelinAwardCountAggregateOutputType | null;
    _avg: MichelinAwardAvgAggregateOutputType | null;
    _sum: MichelinAwardSumAggregateOutputType | null;
    _min: MichelinAwardMinAggregateOutputType | null;
    _max: MichelinAwardMaxAggregateOutputType | null;
};
export type MichelinAwardAvgAggregateOutputType = {
    id: number | null;
    restaurantId: number | null;
    year: number | null;
};
export type MichelinAwardSumAggregateOutputType = {
    id: number | null;
    restaurantId: number | null;
    year: number | null;
};
export type MichelinAwardMinAggregateOutputType = {
    id: number | null;
    restaurantId: number | null;
    year: number | null;
    level: string | null;
};
export type MichelinAwardMaxAggregateOutputType = {
    id: number | null;
    restaurantId: number | null;
    year: number | null;
    level: string | null;
};
export type MichelinAwardCountAggregateOutputType = {
    id: number;
    restaurantId: number;
    year: number;
    level: number;
    _all: number;
};
export type MichelinAwardAvgAggregateInputType = {
    id?: true;
    restaurantId?: true;
    year?: true;
};
export type MichelinAwardSumAggregateInputType = {
    id?: true;
    restaurantId?: true;
    year?: true;
};
export type MichelinAwardMinAggregateInputType = {
    id?: true;
    restaurantId?: true;
    year?: true;
    level?: true;
};
export type MichelinAwardMaxAggregateInputType = {
    id?: true;
    restaurantId?: true;
    year?: true;
    level?: true;
};
export type MichelinAwardCountAggregateInputType = {
    id?: true;
    restaurantId?: true;
    year?: true;
    level?: true;
    _all?: true;
};
export type MichelinAwardAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MichelinAwardWhereInput;
    orderBy?: Prisma.MichelinAwardOrderByWithRelationInput | Prisma.MichelinAwardOrderByWithRelationInput[];
    cursor?: Prisma.MichelinAwardWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | MichelinAwardCountAggregateInputType;
    _avg?: MichelinAwardAvgAggregateInputType;
    _sum?: MichelinAwardSumAggregateInputType;
    _min?: MichelinAwardMinAggregateInputType;
    _max?: MichelinAwardMaxAggregateInputType;
};
export type GetMichelinAwardAggregateType<T extends MichelinAwardAggregateArgs> = {
    [P in keyof T & keyof AggregateMichelinAward]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMichelinAward[P]> : Prisma.GetScalarType<T[P], AggregateMichelinAward[P]>;
};
export type MichelinAwardGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MichelinAwardWhereInput;
    orderBy?: Prisma.MichelinAwardOrderByWithAggregationInput | Prisma.MichelinAwardOrderByWithAggregationInput[];
    by: Prisma.MichelinAwardScalarFieldEnum[] | Prisma.MichelinAwardScalarFieldEnum;
    having?: Prisma.MichelinAwardScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MichelinAwardCountAggregateInputType | true;
    _avg?: MichelinAwardAvgAggregateInputType;
    _sum?: MichelinAwardSumAggregateInputType;
    _min?: MichelinAwardMinAggregateInputType;
    _max?: MichelinAwardMaxAggregateInputType;
};
export type MichelinAwardGroupByOutputType = {
    id: number;
    restaurantId: number;
    year: number;
    level: string | null;
    _count: MichelinAwardCountAggregateOutputType | null;
    _avg: MichelinAwardAvgAggregateOutputType | null;
    _sum: MichelinAwardSumAggregateOutputType | null;
    _min: MichelinAwardMinAggregateOutputType | null;
    _max: MichelinAwardMaxAggregateOutputType | null;
};
export type GetMichelinAwardGroupByPayload<T extends MichelinAwardGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MichelinAwardGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MichelinAwardGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MichelinAwardGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MichelinAwardGroupByOutputType[P]>;
}>>;
export type MichelinAwardWhereInput = {
    AND?: Prisma.MichelinAwardWhereInput | Prisma.MichelinAwardWhereInput[];
    OR?: Prisma.MichelinAwardWhereInput[];
    NOT?: Prisma.MichelinAwardWhereInput | Prisma.MichelinAwardWhereInput[];
    id?: Prisma.IntFilter<"MichelinAward"> | number;
    restaurantId?: Prisma.IntFilter<"MichelinAward"> | number;
    year?: Prisma.IntFilter<"MichelinAward"> | number;
    level?: Prisma.StringNullableFilter<"MichelinAward"> | string | null;
    restaurant?: Prisma.XOR<Prisma.RestaurantScalarRelationFilter, Prisma.RestaurantWhereInput>;
};
export type MichelinAwardOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    restaurantId?: Prisma.SortOrder;
    year?: Prisma.SortOrder;
    level?: Prisma.SortOrderInput | Prisma.SortOrder;
    restaurant?: Prisma.RestaurantOrderByWithRelationInput;
    _relevance?: Prisma.MichelinAwardOrderByRelevanceInput;
};
export type MichelinAwardWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.MichelinAwardWhereInput | Prisma.MichelinAwardWhereInput[];
    OR?: Prisma.MichelinAwardWhereInput[];
    NOT?: Prisma.MichelinAwardWhereInput | Prisma.MichelinAwardWhereInput[];
    restaurantId?: Prisma.IntFilter<"MichelinAward"> | number;
    year?: Prisma.IntFilter<"MichelinAward"> | number;
    level?: Prisma.StringNullableFilter<"MichelinAward"> | string | null;
    restaurant?: Prisma.XOR<Prisma.RestaurantScalarRelationFilter, Prisma.RestaurantWhereInput>;
}, "id">;
export type MichelinAwardOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    restaurantId?: Prisma.SortOrder;
    year?: Prisma.SortOrder;
    level?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.MichelinAwardCountOrderByAggregateInput;
    _avg?: Prisma.MichelinAwardAvgOrderByAggregateInput;
    _max?: Prisma.MichelinAwardMaxOrderByAggregateInput;
    _min?: Prisma.MichelinAwardMinOrderByAggregateInput;
    _sum?: Prisma.MichelinAwardSumOrderByAggregateInput;
};
export type MichelinAwardScalarWhereWithAggregatesInput = {
    AND?: Prisma.MichelinAwardScalarWhereWithAggregatesInput | Prisma.MichelinAwardScalarWhereWithAggregatesInput[];
    OR?: Prisma.MichelinAwardScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MichelinAwardScalarWhereWithAggregatesInput | Prisma.MichelinAwardScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"MichelinAward"> | number;
    restaurantId?: Prisma.IntWithAggregatesFilter<"MichelinAward"> | number;
    year?: Prisma.IntWithAggregatesFilter<"MichelinAward"> | number;
    level?: Prisma.StringNullableWithAggregatesFilter<"MichelinAward"> | string | null;
};
export type MichelinAwardCreateInput = {
    year: number;
    level?: string | null;
    restaurant: Prisma.RestaurantCreateNestedOneWithoutMichelinAwardsInput;
};
export type MichelinAwardUncheckedCreateInput = {
    id?: number;
    restaurantId: number;
    year: number;
    level?: string | null;
};
export type MichelinAwardUpdateInput = {
    year?: Prisma.IntFieldUpdateOperationsInput | number;
    level?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    restaurant?: Prisma.RestaurantUpdateOneRequiredWithoutMichelinAwardsNestedInput;
};
export type MichelinAwardUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    restaurantId?: Prisma.IntFieldUpdateOperationsInput | number;
    year?: Prisma.IntFieldUpdateOperationsInput | number;
    level?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type MichelinAwardCreateManyInput = {
    id?: number;
    restaurantId: number;
    year: number;
    level?: string | null;
};
export type MichelinAwardUpdateManyMutationInput = {
    year?: Prisma.IntFieldUpdateOperationsInput | number;
    level?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type MichelinAwardUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    restaurantId?: Prisma.IntFieldUpdateOperationsInput | number;
    year?: Prisma.IntFieldUpdateOperationsInput | number;
    level?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type MichelinAwardListRelationFilter = {
    every?: Prisma.MichelinAwardWhereInput;
    some?: Prisma.MichelinAwardWhereInput;
    none?: Prisma.MichelinAwardWhereInput;
};
export type MichelinAwardOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type MichelinAwardOrderByRelevanceInput = {
    fields: Prisma.MichelinAwardOrderByRelevanceFieldEnum | Prisma.MichelinAwardOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type MichelinAwardCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    restaurantId?: Prisma.SortOrder;
    year?: Prisma.SortOrder;
    level?: Prisma.SortOrder;
};
export type MichelinAwardAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    restaurantId?: Prisma.SortOrder;
    year?: Prisma.SortOrder;
};
export type MichelinAwardMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    restaurantId?: Prisma.SortOrder;
    year?: Prisma.SortOrder;
    level?: Prisma.SortOrder;
};
export type MichelinAwardMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    restaurantId?: Prisma.SortOrder;
    year?: Prisma.SortOrder;
    level?: Prisma.SortOrder;
};
export type MichelinAwardSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    restaurantId?: Prisma.SortOrder;
    year?: Prisma.SortOrder;
};
export type MichelinAwardCreateNestedManyWithoutRestaurantInput = {
    create?: Prisma.XOR<Prisma.MichelinAwardCreateWithoutRestaurantInput, Prisma.MichelinAwardUncheckedCreateWithoutRestaurantInput> | Prisma.MichelinAwardCreateWithoutRestaurantInput[] | Prisma.MichelinAwardUncheckedCreateWithoutRestaurantInput[];
    connectOrCreate?: Prisma.MichelinAwardCreateOrConnectWithoutRestaurantInput | Prisma.MichelinAwardCreateOrConnectWithoutRestaurantInput[];
    createMany?: Prisma.MichelinAwardCreateManyRestaurantInputEnvelope;
    connect?: Prisma.MichelinAwardWhereUniqueInput | Prisma.MichelinAwardWhereUniqueInput[];
};
export type MichelinAwardUncheckedCreateNestedManyWithoutRestaurantInput = {
    create?: Prisma.XOR<Prisma.MichelinAwardCreateWithoutRestaurantInput, Prisma.MichelinAwardUncheckedCreateWithoutRestaurantInput> | Prisma.MichelinAwardCreateWithoutRestaurantInput[] | Prisma.MichelinAwardUncheckedCreateWithoutRestaurantInput[];
    connectOrCreate?: Prisma.MichelinAwardCreateOrConnectWithoutRestaurantInput | Prisma.MichelinAwardCreateOrConnectWithoutRestaurantInput[];
    createMany?: Prisma.MichelinAwardCreateManyRestaurantInputEnvelope;
    connect?: Prisma.MichelinAwardWhereUniqueInput | Prisma.MichelinAwardWhereUniqueInput[];
};
export type MichelinAwardUpdateManyWithoutRestaurantNestedInput = {
    create?: Prisma.XOR<Prisma.MichelinAwardCreateWithoutRestaurantInput, Prisma.MichelinAwardUncheckedCreateWithoutRestaurantInput> | Prisma.MichelinAwardCreateWithoutRestaurantInput[] | Prisma.MichelinAwardUncheckedCreateWithoutRestaurantInput[];
    connectOrCreate?: Prisma.MichelinAwardCreateOrConnectWithoutRestaurantInput | Prisma.MichelinAwardCreateOrConnectWithoutRestaurantInput[];
    upsert?: Prisma.MichelinAwardUpsertWithWhereUniqueWithoutRestaurantInput | Prisma.MichelinAwardUpsertWithWhereUniqueWithoutRestaurantInput[];
    createMany?: Prisma.MichelinAwardCreateManyRestaurantInputEnvelope;
    set?: Prisma.MichelinAwardWhereUniqueInput | Prisma.MichelinAwardWhereUniqueInput[];
    disconnect?: Prisma.MichelinAwardWhereUniqueInput | Prisma.MichelinAwardWhereUniqueInput[];
    delete?: Prisma.MichelinAwardWhereUniqueInput | Prisma.MichelinAwardWhereUniqueInput[];
    connect?: Prisma.MichelinAwardWhereUniqueInput | Prisma.MichelinAwardWhereUniqueInput[];
    update?: Prisma.MichelinAwardUpdateWithWhereUniqueWithoutRestaurantInput | Prisma.MichelinAwardUpdateWithWhereUniqueWithoutRestaurantInput[];
    updateMany?: Prisma.MichelinAwardUpdateManyWithWhereWithoutRestaurantInput | Prisma.MichelinAwardUpdateManyWithWhereWithoutRestaurantInput[];
    deleteMany?: Prisma.MichelinAwardScalarWhereInput | Prisma.MichelinAwardScalarWhereInput[];
};
export type MichelinAwardUncheckedUpdateManyWithoutRestaurantNestedInput = {
    create?: Prisma.XOR<Prisma.MichelinAwardCreateWithoutRestaurantInput, Prisma.MichelinAwardUncheckedCreateWithoutRestaurantInput> | Prisma.MichelinAwardCreateWithoutRestaurantInput[] | Prisma.MichelinAwardUncheckedCreateWithoutRestaurantInput[];
    connectOrCreate?: Prisma.MichelinAwardCreateOrConnectWithoutRestaurantInput | Prisma.MichelinAwardCreateOrConnectWithoutRestaurantInput[];
    upsert?: Prisma.MichelinAwardUpsertWithWhereUniqueWithoutRestaurantInput | Prisma.MichelinAwardUpsertWithWhereUniqueWithoutRestaurantInput[];
    createMany?: Prisma.MichelinAwardCreateManyRestaurantInputEnvelope;
    set?: Prisma.MichelinAwardWhereUniqueInput | Prisma.MichelinAwardWhereUniqueInput[];
    disconnect?: Prisma.MichelinAwardWhereUniqueInput | Prisma.MichelinAwardWhereUniqueInput[];
    delete?: Prisma.MichelinAwardWhereUniqueInput | Prisma.MichelinAwardWhereUniqueInput[];
    connect?: Prisma.MichelinAwardWhereUniqueInput | Prisma.MichelinAwardWhereUniqueInput[];
    update?: Prisma.MichelinAwardUpdateWithWhereUniqueWithoutRestaurantInput | Prisma.MichelinAwardUpdateWithWhereUniqueWithoutRestaurantInput[];
    updateMany?: Prisma.MichelinAwardUpdateManyWithWhereWithoutRestaurantInput | Prisma.MichelinAwardUpdateManyWithWhereWithoutRestaurantInput[];
    deleteMany?: Prisma.MichelinAwardScalarWhereInput | Prisma.MichelinAwardScalarWhereInput[];
};
export type MichelinAwardCreateWithoutRestaurantInput = {
    year: number;
    level?: string | null;
};
export type MichelinAwardUncheckedCreateWithoutRestaurantInput = {
    id?: number;
    year: number;
    level?: string | null;
};
export type MichelinAwardCreateOrConnectWithoutRestaurantInput = {
    where: Prisma.MichelinAwardWhereUniqueInput;
    create: Prisma.XOR<Prisma.MichelinAwardCreateWithoutRestaurantInput, Prisma.MichelinAwardUncheckedCreateWithoutRestaurantInput>;
};
export type MichelinAwardCreateManyRestaurantInputEnvelope = {
    data: Prisma.MichelinAwardCreateManyRestaurantInput | Prisma.MichelinAwardCreateManyRestaurantInput[];
    skipDuplicates?: boolean;
};
export type MichelinAwardUpsertWithWhereUniqueWithoutRestaurantInput = {
    where: Prisma.MichelinAwardWhereUniqueInput;
    update: Prisma.XOR<Prisma.MichelinAwardUpdateWithoutRestaurantInput, Prisma.MichelinAwardUncheckedUpdateWithoutRestaurantInput>;
    create: Prisma.XOR<Prisma.MichelinAwardCreateWithoutRestaurantInput, Prisma.MichelinAwardUncheckedCreateWithoutRestaurantInput>;
};
export type MichelinAwardUpdateWithWhereUniqueWithoutRestaurantInput = {
    where: Prisma.MichelinAwardWhereUniqueInput;
    data: Prisma.XOR<Prisma.MichelinAwardUpdateWithoutRestaurantInput, Prisma.MichelinAwardUncheckedUpdateWithoutRestaurantInput>;
};
export type MichelinAwardUpdateManyWithWhereWithoutRestaurantInput = {
    where: Prisma.MichelinAwardScalarWhereInput;
    data: Prisma.XOR<Prisma.MichelinAwardUpdateManyMutationInput, Prisma.MichelinAwardUncheckedUpdateManyWithoutRestaurantInput>;
};
export type MichelinAwardScalarWhereInput = {
    AND?: Prisma.MichelinAwardScalarWhereInput | Prisma.MichelinAwardScalarWhereInput[];
    OR?: Prisma.MichelinAwardScalarWhereInput[];
    NOT?: Prisma.MichelinAwardScalarWhereInput | Prisma.MichelinAwardScalarWhereInput[];
    id?: Prisma.IntFilter<"MichelinAward"> | number;
    restaurantId?: Prisma.IntFilter<"MichelinAward"> | number;
    year?: Prisma.IntFilter<"MichelinAward"> | number;
    level?: Prisma.StringNullableFilter<"MichelinAward"> | string | null;
};
export type MichelinAwardCreateManyRestaurantInput = {
    id?: number;
    year: number;
    level?: string | null;
};
export type MichelinAwardUpdateWithoutRestaurantInput = {
    year?: Prisma.IntFieldUpdateOperationsInput | number;
    level?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type MichelinAwardUncheckedUpdateWithoutRestaurantInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    year?: Prisma.IntFieldUpdateOperationsInput | number;
    level?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type MichelinAwardUncheckedUpdateManyWithoutRestaurantInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    year?: Prisma.IntFieldUpdateOperationsInput | number;
    level?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type MichelinAwardSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    restaurantId?: boolean;
    year?: boolean;
    level?: boolean;
    restaurant?: boolean | Prisma.RestaurantDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["michelinAward"]>;
export type MichelinAwardSelectScalar = {
    id?: boolean;
    restaurantId?: boolean;
    year?: boolean;
    level?: boolean;
};
export type MichelinAwardOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "restaurantId" | "year" | "level", ExtArgs["result"]["michelinAward"]>;
export type MichelinAwardInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    restaurant?: boolean | Prisma.RestaurantDefaultArgs<ExtArgs>;
};
export type $MichelinAwardPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MichelinAward";
    objects: {
        restaurant: Prisma.$RestaurantPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        restaurantId: number;
        year: number;
        level: string | null;
    }, ExtArgs["result"]["michelinAward"]>;
    composites: {};
};
export type MichelinAwardGetPayload<S extends boolean | null | undefined | MichelinAwardDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MichelinAwardPayload, S>;
export type MichelinAwardCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MichelinAwardFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MichelinAwardCountAggregateInputType | true;
};
export interface MichelinAwardDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MichelinAward'];
        meta: {
            name: 'MichelinAward';
        };
    };
    findUnique<T extends MichelinAwardFindUniqueArgs>(args: Prisma.SelectSubset<T, MichelinAwardFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MichelinAwardClient<runtime.Types.Result.GetResult<Prisma.$MichelinAwardPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends MichelinAwardFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MichelinAwardFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MichelinAwardClient<runtime.Types.Result.GetResult<Prisma.$MichelinAwardPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends MichelinAwardFindFirstArgs>(args?: Prisma.SelectSubset<T, MichelinAwardFindFirstArgs<ExtArgs>>): Prisma.Prisma__MichelinAwardClient<runtime.Types.Result.GetResult<Prisma.$MichelinAwardPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends MichelinAwardFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MichelinAwardFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MichelinAwardClient<runtime.Types.Result.GetResult<Prisma.$MichelinAwardPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends MichelinAwardFindManyArgs>(args?: Prisma.SelectSubset<T, MichelinAwardFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MichelinAwardPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends MichelinAwardCreateArgs>(args: Prisma.SelectSubset<T, MichelinAwardCreateArgs<ExtArgs>>): Prisma.Prisma__MichelinAwardClient<runtime.Types.Result.GetResult<Prisma.$MichelinAwardPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends MichelinAwardCreateManyArgs>(args?: Prisma.SelectSubset<T, MichelinAwardCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends MichelinAwardDeleteArgs>(args: Prisma.SelectSubset<T, MichelinAwardDeleteArgs<ExtArgs>>): Prisma.Prisma__MichelinAwardClient<runtime.Types.Result.GetResult<Prisma.$MichelinAwardPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends MichelinAwardUpdateArgs>(args: Prisma.SelectSubset<T, MichelinAwardUpdateArgs<ExtArgs>>): Prisma.Prisma__MichelinAwardClient<runtime.Types.Result.GetResult<Prisma.$MichelinAwardPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends MichelinAwardDeleteManyArgs>(args?: Prisma.SelectSubset<T, MichelinAwardDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends MichelinAwardUpdateManyArgs>(args: Prisma.SelectSubset<T, MichelinAwardUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends MichelinAwardUpsertArgs>(args: Prisma.SelectSubset<T, MichelinAwardUpsertArgs<ExtArgs>>): Prisma.Prisma__MichelinAwardClient<runtime.Types.Result.GetResult<Prisma.$MichelinAwardPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends MichelinAwardCountArgs>(args?: Prisma.Subset<T, MichelinAwardCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MichelinAwardCountAggregateOutputType> : number>;
    aggregate<T extends MichelinAwardAggregateArgs>(args: Prisma.Subset<T, MichelinAwardAggregateArgs>): Prisma.PrismaPromise<GetMichelinAwardAggregateType<T>>;
    groupBy<T extends MichelinAwardGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MichelinAwardGroupByArgs['orderBy'];
    } : {
        orderBy?: MichelinAwardGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MichelinAwardGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMichelinAwardGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: MichelinAwardFieldRefs;
}
export interface Prisma__MichelinAwardClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    restaurant<T extends Prisma.RestaurantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.RestaurantDefaultArgs<ExtArgs>>): Prisma.Prisma__RestaurantClient<runtime.Types.Result.GetResult<Prisma.$RestaurantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface MichelinAwardFieldRefs {
    readonly id: Prisma.FieldRef<"MichelinAward", 'Int'>;
    readonly restaurantId: Prisma.FieldRef<"MichelinAward", 'Int'>;
    readonly year: Prisma.FieldRef<"MichelinAward", 'Int'>;
    readonly level: Prisma.FieldRef<"MichelinAward", 'String'>;
}
export type MichelinAwardFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MichelinAwardSelect<ExtArgs> | null;
    omit?: Prisma.MichelinAwardOmit<ExtArgs> | null;
    include?: Prisma.MichelinAwardInclude<ExtArgs> | null;
    where: Prisma.MichelinAwardWhereUniqueInput;
};
export type MichelinAwardFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MichelinAwardSelect<ExtArgs> | null;
    omit?: Prisma.MichelinAwardOmit<ExtArgs> | null;
    include?: Prisma.MichelinAwardInclude<ExtArgs> | null;
    where: Prisma.MichelinAwardWhereUniqueInput;
};
export type MichelinAwardFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MichelinAwardSelect<ExtArgs> | null;
    omit?: Prisma.MichelinAwardOmit<ExtArgs> | null;
    include?: Prisma.MichelinAwardInclude<ExtArgs> | null;
    where?: Prisma.MichelinAwardWhereInput;
    orderBy?: Prisma.MichelinAwardOrderByWithRelationInput | Prisma.MichelinAwardOrderByWithRelationInput[];
    cursor?: Prisma.MichelinAwardWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MichelinAwardScalarFieldEnum | Prisma.MichelinAwardScalarFieldEnum[];
};
export type MichelinAwardFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MichelinAwardSelect<ExtArgs> | null;
    omit?: Prisma.MichelinAwardOmit<ExtArgs> | null;
    include?: Prisma.MichelinAwardInclude<ExtArgs> | null;
    where?: Prisma.MichelinAwardWhereInput;
    orderBy?: Prisma.MichelinAwardOrderByWithRelationInput | Prisma.MichelinAwardOrderByWithRelationInput[];
    cursor?: Prisma.MichelinAwardWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MichelinAwardScalarFieldEnum | Prisma.MichelinAwardScalarFieldEnum[];
};
export type MichelinAwardFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MichelinAwardSelect<ExtArgs> | null;
    omit?: Prisma.MichelinAwardOmit<ExtArgs> | null;
    include?: Prisma.MichelinAwardInclude<ExtArgs> | null;
    where?: Prisma.MichelinAwardWhereInput;
    orderBy?: Prisma.MichelinAwardOrderByWithRelationInput | Prisma.MichelinAwardOrderByWithRelationInput[];
    cursor?: Prisma.MichelinAwardWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MichelinAwardScalarFieldEnum | Prisma.MichelinAwardScalarFieldEnum[];
};
export type MichelinAwardCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MichelinAwardSelect<ExtArgs> | null;
    omit?: Prisma.MichelinAwardOmit<ExtArgs> | null;
    include?: Prisma.MichelinAwardInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MichelinAwardCreateInput, Prisma.MichelinAwardUncheckedCreateInput>;
};
export type MichelinAwardCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.MichelinAwardCreateManyInput | Prisma.MichelinAwardCreateManyInput[];
    skipDuplicates?: boolean;
};
export type MichelinAwardUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MichelinAwardSelect<ExtArgs> | null;
    omit?: Prisma.MichelinAwardOmit<ExtArgs> | null;
    include?: Prisma.MichelinAwardInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MichelinAwardUpdateInput, Prisma.MichelinAwardUncheckedUpdateInput>;
    where: Prisma.MichelinAwardWhereUniqueInput;
};
export type MichelinAwardUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.MichelinAwardUpdateManyMutationInput, Prisma.MichelinAwardUncheckedUpdateManyInput>;
    where?: Prisma.MichelinAwardWhereInput;
    limit?: number;
};
export type MichelinAwardUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MichelinAwardSelect<ExtArgs> | null;
    omit?: Prisma.MichelinAwardOmit<ExtArgs> | null;
    include?: Prisma.MichelinAwardInclude<ExtArgs> | null;
    where: Prisma.MichelinAwardWhereUniqueInput;
    create: Prisma.XOR<Prisma.MichelinAwardCreateInput, Prisma.MichelinAwardUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.MichelinAwardUpdateInput, Prisma.MichelinAwardUncheckedUpdateInput>;
};
export type MichelinAwardDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MichelinAwardSelect<ExtArgs> | null;
    omit?: Prisma.MichelinAwardOmit<ExtArgs> | null;
    include?: Prisma.MichelinAwardInclude<ExtArgs> | null;
    where: Prisma.MichelinAwardWhereUniqueInput;
};
export type MichelinAwardDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MichelinAwardWhereInput;
    limit?: number;
};
export type MichelinAwardDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MichelinAwardSelect<ExtArgs> | null;
    omit?: Prisma.MichelinAwardOmit<ExtArgs> | null;
    include?: Prisma.MichelinAwardInclude<ExtArgs> | null;
};
