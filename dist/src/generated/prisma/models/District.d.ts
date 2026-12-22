import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type DistrictModel = runtime.Types.Result.DefaultSelection<Prisma.$DistrictPayload>;
export type AggregateDistrict = {
    _count: DistrictCountAggregateOutputType | null;
    _avg: DistrictAvgAggregateOutputType | null;
    _sum: DistrictSumAggregateOutputType | null;
    _min: DistrictMinAggregateOutputType | null;
    _max: DistrictMaxAggregateOutputType | null;
};
export type DistrictAvgAggregateOutputType = {
    id: number | null;
    provinceId: number | null;
};
export type DistrictSumAggregateOutputType = {
    id: number | null;
    provinceId: number | null;
};
export type DistrictMinAggregateOutputType = {
    id: number | null;
    name: string | null;
    provinceId: number | null;
};
export type DistrictMaxAggregateOutputType = {
    id: number | null;
    name: string | null;
    provinceId: number | null;
};
export type DistrictCountAggregateOutputType = {
    id: number;
    name: number;
    provinceId: number;
    _all: number;
};
export type DistrictAvgAggregateInputType = {
    id?: true;
    provinceId?: true;
};
export type DistrictSumAggregateInputType = {
    id?: true;
    provinceId?: true;
};
export type DistrictMinAggregateInputType = {
    id?: true;
    name?: true;
    provinceId?: true;
};
export type DistrictMaxAggregateInputType = {
    id?: true;
    name?: true;
    provinceId?: true;
};
export type DistrictCountAggregateInputType = {
    id?: true;
    name?: true;
    provinceId?: true;
    _all?: true;
};
export type DistrictAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DistrictWhereInput;
    orderBy?: Prisma.DistrictOrderByWithRelationInput | Prisma.DistrictOrderByWithRelationInput[];
    cursor?: Prisma.DistrictWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | DistrictCountAggregateInputType;
    _avg?: DistrictAvgAggregateInputType;
    _sum?: DistrictSumAggregateInputType;
    _min?: DistrictMinAggregateInputType;
    _max?: DistrictMaxAggregateInputType;
};
export type GetDistrictAggregateType<T extends DistrictAggregateArgs> = {
    [P in keyof T & keyof AggregateDistrict]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateDistrict[P]> : Prisma.GetScalarType<T[P], AggregateDistrict[P]>;
};
export type DistrictGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DistrictWhereInput;
    orderBy?: Prisma.DistrictOrderByWithAggregationInput | Prisma.DistrictOrderByWithAggregationInput[];
    by: Prisma.DistrictScalarFieldEnum[] | Prisma.DistrictScalarFieldEnum;
    having?: Prisma.DistrictScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: DistrictCountAggregateInputType | true;
    _avg?: DistrictAvgAggregateInputType;
    _sum?: DistrictSumAggregateInputType;
    _min?: DistrictMinAggregateInputType;
    _max?: DistrictMaxAggregateInputType;
};
export type DistrictGroupByOutputType = {
    id: number;
    name: string;
    provinceId: number;
    _count: DistrictCountAggregateOutputType | null;
    _avg: DistrictAvgAggregateOutputType | null;
    _sum: DistrictSumAggregateOutputType | null;
    _min: DistrictMinAggregateOutputType | null;
    _max: DistrictMaxAggregateOutputType | null;
};
export type GetDistrictGroupByPayload<T extends DistrictGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<DistrictGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof DistrictGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], DistrictGroupByOutputType[P]> : Prisma.GetScalarType<T[P], DistrictGroupByOutputType[P]>;
}>>;
export type DistrictWhereInput = {
    AND?: Prisma.DistrictWhereInput | Prisma.DistrictWhereInput[];
    OR?: Prisma.DistrictWhereInput[];
    NOT?: Prisma.DistrictWhereInput | Prisma.DistrictWhereInput[];
    id?: Prisma.IntFilter<"District"> | number;
    name?: Prisma.StringFilter<"District"> | string;
    provinceId?: Prisma.IntFilter<"District"> | number;
    province?: Prisma.XOR<Prisma.ProvinceScalarRelationFilter, Prisma.ProvinceWhereInput>;
    restaurants?: Prisma.RestaurantListRelationFilter;
};
export type DistrictOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    provinceId?: Prisma.SortOrder;
    province?: Prisma.ProvinceOrderByWithRelationInput;
    restaurants?: Prisma.RestaurantOrderByRelationAggregateInput;
    _relevance?: Prisma.DistrictOrderByRelevanceInput;
};
export type DistrictWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    provinceId_name?: Prisma.DistrictProvinceIdNameCompoundUniqueInput;
    AND?: Prisma.DistrictWhereInput | Prisma.DistrictWhereInput[];
    OR?: Prisma.DistrictWhereInput[];
    NOT?: Prisma.DistrictWhereInput | Prisma.DistrictWhereInput[];
    name?: Prisma.StringFilter<"District"> | string;
    provinceId?: Prisma.IntFilter<"District"> | number;
    province?: Prisma.XOR<Prisma.ProvinceScalarRelationFilter, Prisma.ProvinceWhereInput>;
    restaurants?: Prisma.RestaurantListRelationFilter;
}, "id" | "provinceId_name">;
export type DistrictOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    provinceId?: Prisma.SortOrder;
    _count?: Prisma.DistrictCountOrderByAggregateInput;
    _avg?: Prisma.DistrictAvgOrderByAggregateInput;
    _max?: Prisma.DistrictMaxOrderByAggregateInput;
    _min?: Prisma.DistrictMinOrderByAggregateInput;
    _sum?: Prisma.DistrictSumOrderByAggregateInput;
};
export type DistrictScalarWhereWithAggregatesInput = {
    AND?: Prisma.DistrictScalarWhereWithAggregatesInput | Prisma.DistrictScalarWhereWithAggregatesInput[];
    OR?: Prisma.DistrictScalarWhereWithAggregatesInput[];
    NOT?: Prisma.DistrictScalarWhereWithAggregatesInput | Prisma.DistrictScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"District"> | number;
    name?: Prisma.StringWithAggregatesFilter<"District"> | string;
    provinceId?: Prisma.IntWithAggregatesFilter<"District"> | number;
};
export type DistrictCreateInput = {
    name: string;
    province: Prisma.ProvinceCreateNestedOneWithoutDistrictsInput;
    restaurants?: Prisma.RestaurantCreateNestedManyWithoutDistrictInput;
};
export type DistrictUncheckedCreateInput = {
    id?: number;
    name: string;
    provinceId: number;
    restaurants?: Prisma.RestaurantUncheckedCreateNestedManyWithoutDistrictInput;
};
export type DistrictUpdateInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    province?: Prisma.ProvinceUpdateOneRequiredWithoutDistrictsNestedInput;
    restaurants?: Prisma.RestaurantUpdateManyWithoutDistrictNestedInput;
};
export type DistrictUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    provinceId?: Prisma.IntFieldUpdateOperationsInput | number;
    restaurants?: Prisma.RestaurantUncheckedUpdateManyWithoutDistrictNestedInput;
};
export type DistrictCreateManyInput = {
    id?: number;
    name: string;
    provinceId: number;
};
export type DistrictUpdateManyMutationInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type DistrictUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    provinceId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type DistrictListRelationFilter = {
    every?: Prisma.DistrictWhereInput;
    some?: Prisma.DistrictWhereInput;
    none?: Prisma.DistrictWhereInput;
};
export type DistrictOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type DistrictOrderByRelevanceInput = {
    fields: Prisma.DistrictOrderByRelevanceFieldEnum | Prisma.DistrictOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type DistrictProvinceIdNameCompoundUniqueInput = {
    provinceId: number;
    name: string;
};
export type DistrictCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    provinceId?: Prisma.SortOrder;
};
export type DistrictAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    provinceId?: Prisma.SortOrder;
};
export type DistrictMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    provinceId?: Prisma.SortOrder;
};
export type DistrictMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    provinceId?: Prisma.SortOrder;
};
export type DistrictSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    provinceId?: Prisma.SortOrder;
};
export type DistrictScalarRelationFilter = {
    is?: Prisma.DistrictWhereInput;
    isNot?: Prisma.DistrictWhereInput;
};
export type DistrictCreateNestedManyWithoutProvinceInput = {
    create?: Prisma.XOR<Prisma.DistrictCreateWithoutProvinceInput, Prisma.DistrictUncheckedCreateWithoutProvinceInput> | Prisma.DistrictCreateWithoutProvinceInput[] | Prisma.DistrictUncheckedCreateWithoutProvinceInput[];
    connectOrCreate?: Prisma.DistrictCreateOrConnectWithoutProvinceInput | Prisma.DistrictCreateOrConnectWithoutProvinceInput[];
    createMany?: Prisma.DistrictCreateManyProvinceInputEnvelope;
    connect?: Prisma.DistrictWhereUniqueInput | Prisma.DistrictWhereUniqueInput[];
};
export type DistrictUncheckedCreateNestedManyWithoutProvinceInput = {
    create?: Prisma.XOR<Prisma.DistrictCreateWithoutProvinceInput, Prisma.DistrictUncheckedCreateWithoutProvinceInput> | Prisma.DistrictCreateWithoutProvinceInput[] | Prisma.DistrictUncheckedCreateWithoutProvinceInput[];
    connectOrCreate?: Prisma.DistrictCreateOrConnectWithoutProvinceInput | Prisma.DistrictCreateOrConnectWithoutProvinceInput[];
    createMany?: Prisma.DistrictCreateManyProvinceInputEnvelope;
    connect?: Prisma.DistrictWhereUniqueInput | Prisma.DistrictWhereUniqueInput[];
};
export type DistrictUpdateManyWithoutProvinceNestedInput = {
    create?: Prisma.XOR<Prisma.DistrictCreateWithoutProvinceInput, Prisma.DistrictUncheckedCreateWithoutProvinceInput> | Prisma.DistrictCreateWithoutProvinceInput[] | Prisma.DistrictUncheckedCreateWithoutProvinceInput[];
    connectOrCreate?: Prisma.DistrictCreateOrConnectWithoutProvinceInput | Prisma.DistrictCreateOrConnectWithoutProvinceInput[];
    upsert?: Prisma.DistrictUpsertWithWhereUniqueWithoutProvinceInput | Prisma.DistrictUpsertWithWhereUniqueWithoutProvinceInput[];
    createMany?: Prisma.DistrictCreateManyProvinceInputEnvelope;
    set?: Prisma.DistrictWhereUniqueInput | Prisma.DistrictWhereUniqueInput[];
    disconnect?: Prisma.DistrictWhereUniqueInput | Prisma.DistrictWhereUniqueInput[];
    delete?: Prisma.DistrictWhereUniqueInput | Prisma.DistrictWhereUniqueInput[];
    connect?: Prisma.DistrictWhereUniqueInput | Prisma.DistrictWhereUniqueInput[];
    update?: Prisma.DistrictUpdateWithWhereUniqueWithoutProvinceInput | Prisma.DistrictUpdateWithWhereUniqueWithoutProvinceInput[];
    updateMany?: Prisma.DistrictUpdateManyWithWhereWithoutProvinceInput | Prisma.DistrictUpdateManyWithWhereWithoutProvinceInput[];
    deleteMany?: Prisma.DistrictScalarWhereInput | Prisma.DistrictScalarWhereInput[];
};
export type DistrictUncheckedUpdateManyWithoutProvinceNestedInput = {
    create?: Prisma.XOR<Prisma.DistrictCreateWithoutProvinceInput, Prisma.DistrictUncheckedCreateWithoutProvinceInput> | Prisma.DistrictCreateWithoutProvinceInput[] | Prisma.DistrictUncheckedCreateWithoutProvinceInput[];
    connectOrCreate?: Prisma.DistrictCreateOrConnectWithoutProvinceInput | Prisma.DistrictCreateOrConnectWithoutProvinceInput[];
    upsert?: Prisma.DistrictUpsertWithWhereUniqueWithoutProvinceInput | Prisma.DistrictUpsertWithWhereUniqueWithoutProvinceInput[];
    createMany?: Prisma.DistrictCreateManyProvinceInputEnvelope;
    set?: Prisma.DistrictWhereUniqueInput | Prisma.DistrictWhereUniqueInput[];
    disconnect?: Prisma.DistrictWhereUniqueInput | Prisma.DistrictWhereUniqueInput[];
    delete?: Prisma.DistrictWhereUniqueInput | Prisma.DistrictWhereUniqueInput[];
    connect?: Prisma.DistrictWhereUniqueInput | Prisma.DistrictWhereUniqueInput[];
    update?: Prisma.DistrictUpdateWithWhereUniqueWithoutProvinceInput | Prisma.DistrictUpdateWithWhereUniqueWithoutProvinceInput[];
    updateMany?: Prisma.DistrictUpdateManyWithWhereWithoutProvinceInput | Prisma.DistrictUpdateManyWithWhereWithoutProvinceInput[];
    deleteMany?: Prisma.DistrictScalarWhereInput | Prisma.DistrictScalarWhereInput[];
};
export type DistrictCreateNestedOneWithoutRestaurantsInput = {
    create?: Prisma.XOR<Prisma.DistrictCreateWithoutRestaurantsInput, Prisma.DistrictUncheckedCreateWithoutRestaurantsInput>;
    connectOrCreate?: Prisma.DistrictCreateOrConnectWithoutRestaurantsInput;
    connect?: Prisma.DistrictWhereUniqueInput;
};
export type DistrictUpdateOneRequiredWithoutRestaurantsNestedInput = {
    create?: Prisma.XOR<Prisma.DistrictCreateWithoutRestaurantsInput, Prisma.DistrictUncheckedCreateWithoutRestaurantsInput>;
    connectOrCreate?: Prisma.DistrictCreateOrConnectWithoutRestaurantsInput;
    upsert?: Prisma.DistrictUpsertWithoutRestaurantsInput;
    connect?: Prisma.DistrictWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.DistrictUpdateToOneWithWhereWithoutRestaurantsInput, Prisma.DistrictUpdateWithoutRestaurantsInput>, Prisma.DistrictUncheckedUpdateWithoutRestaurantsInput>;
};
export type DistrictCreateWithoutProvinceInput = {
    name: string;
    restaurants?: Prisma.RestaurantCreateNestedManyWithoutDistrictInput;
};
export type DistrictUncheckedCreateWithoutProvinceInput = {
    id?: number;
    name: string;
    restaurants?: Prisma.RestaurantUncheckedCreateNestedManyWithoutDistrictInput;
};
export type DistrictCreateOrConnectWithoutProvinceInput = {
    where: Prisma.DistrictWhereUniqueInput;
    create: Prisma.XOR<Prisma.DistrictCreateWithoutProvinceInput, Prisma.DistrictUncheckedCreateWithoutProvinceInput>;
};
export type DistrictCreateManyProvinceInputEnvelope = {
    data: Prisma.DistrictCreateManyProvinceInput | Prisma.DistrictCreateManyProvinceInput[];
    skipDuplicates?: boolean;
};
export type DistrictUpsertWithWhereUniqueWithoutProvinceInput = {
    where: Prisma.DistrictWhereUniqueInput;
    update: Prisma.XOR<Prisma.DistrictUpdateWithoutProvinceInput, Prisma.DistrictUncheckedUpdateWithoutProvinceInput>;
    create: Prisma.XOR<Prisma.DistrictCreateWithoutProvinceInput, Prisma.DistrictUncheckedCreateWithoutProvinceInput>;
};
export type DistrictUpdateWithWhereUniqueWithoutProvinceInput = {
    where: Prisma.DistrictWhereUniqueInput;
    data: Prisma.XOR<Prisma.DistrictUpdateWithoutProvinceInput, Prisma.DistrictUncheckedUpdateWithoutProvinceInput>;
};
export type DistrictUpdateManyWithWhereWithoutProvinceInput = {
    where: Prisma.DistrictScalarWhereInput;
    data: Prisma.XOR<Prisma.DistrictUpdateManyMutationInput, Prisma.DistrictUncheckedUpdateManyWithoutProvinceInput>;
};
export type DistrictScalarWhereInput = {
    AND?: Prisma.DistrictScalarWhereInput | Prisma.DistrictScalarWhereInput[];
    OR?: Prisma.DistrictScalarWhereInput[];
    NOT?: Prisma.DistrictScalarWhereInput | Prisma.DistrictScalarWhereInput[];
    id?: Prisma.IntFilter<"District"> | number;
    name?: Prisma.StringFilter<"District"> | string;
    provinceId?: Prisma.IntFilter<"District"> | number;
};
export type DistrictCreateWithoutRestaurantsInput = {
    name: string;
    province: Prisma.ProvinceCreateNestedOneWithoutDistrictsInput;
};
export type DistrictUncheckedCreateWithoutRestaurantsInput = {
    id?: number;
    name: string;
    provinceId: number;
};
export type DistrictCreateOrConnectWithoutRestaurantsInput = {
    where: Prisma.DistrictWhereUniqueInput;
    create: Prisma.XOR<Prisma.DistrictCreateWithoutRestaurantsInput, Prisma.DistrictUncheckedCreateWithoutRestaurantsInput>;
};
export type DistrictUpsertWithoutRestaurantsInput = {
    update: Prisma.XOR<Prisma.DistrictUpdateWithoutRestaurantsInput, Prisma.DistrictUncheckedUpdateWithoutRestaurantsInput>;
    create: Prisma.XOR<Prisma.DistrictCreateWithoutRestaurantsInput, Prisma.DistrictUncheckedCreateWithoutRestaurantsInput>;
    where?: Prisma.DistrictWhereInput;
};
export type DistrictUpdateToOneWithWhereWithoutRestaurantsInput = {
    where?: Prisma.DistrictWhereInput;
    data: Prisma.XOR<Prisma.DistrictUpdateWithoutRestaurantsInput, Prisma.DistrictUncheckedUpdateWithoutRestaurantsInput>;
};
export type DistrictUpdateWithoutRestaurantsInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    province?: Prisma.ProvinceUpdateOneRequiredWithoutDistrictsNestedInput;
};
export type DistrictUncheckedUpdateWithoutRestaurantsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    provinceId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type DistrictCreateManyProvinceInput = {
    id?: number;
    name: string;
};
export type DistrictUpdateWithoutProvinceInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    restaurants?: Prisma.RestaurantUpdateManyWithoutDistrictNestedInput;
};
export type DistrictUncheckedUpdateWithoutProvinceInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    restaurants?: Prisma.RestaurantUncheckedUpdateManyWithoutDistrictNestedInput;
};
export type DistrictUncheckedUpdateManyWithoutProvinceInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type DistrictCountOutputType = {
    restaurants: number;
};
export type DistrictCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    restaurants?: boolean | DistrictCountOutputTypeCountRestaurantsArgs;
};
export type DistrictCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DistrictCountOutputTypeSelect<ExtArgs> | null;
};
export type DistrictCountOutputTypeCountRestaurantsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RestaurantWhereInput;
};
export type DistrictSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    provinceId?: boolean;
    province?: boolean | Prisma.ProvinceDefaultArgs<ExtArgs>;
    restaurants?: boolean | Prisma.District$restaurantsArgs<ExtArgs>;
    _count?: boolean | Prisma.DistrictCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["district"]>;
export type DistrictSelectScalar = {
    id?: boolean;
    name?: boolean;
    provinceId?: boolean;
};
export type DistrictOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "provinceId", ExtArgs["result"]["district"]>;
export type DistrictInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    province?: boolean | Prisma.ProvinceDefaultArgs<ExtArgs>;
    restaurants?: boolean | Prisma.District$restaurantsArgs<ExtArgs>;
    _count?: boolean | Prisma.DistrictCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $DistrictPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "District";
    objects: {
        province: Prisma.$ProvincePayload<ExtArgs>;
        restaurants: Prisma.$RestaurantPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        name: string;
        provinceId: number;
    }, ExtArgs["result"]["district"]>;
    composites: {};
};
export type DistrictGetPayload<S extends boolean | null | undefined | DistrictDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$DistrictPayload, S>;
export type DistrictCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<DistrictFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: DistrictCountAggregateInputType | true;
};
export interface DistrictDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['District'];
        meta: {
            name: 'District';
        };
    };
    findUnique<T extends DistrictFindUniqueArgs>(args: Prisma.SelectSubset<T, DistrictFindUniqueArgs<ExtArgs>>): Prisma.Prisma__DistrictClient<runtime.Types.Result.GetResult<Prisma.$DistrictPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends DistrictFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, DistrictFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__DistrictClient<runtime.Types.Result.GetResult<Prisma.$DistrictPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends DistrictFindFirstArgs>(args?: Prisma.SelectSubset<T, DistrictFindFirstArgs<ExtArgs>>): Prisma.Prisma__DistrictClient<runtime.Types.Result.GetResult<Prisma.$DistrictPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends DistrictFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, DistrictFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__DistrictClient<runtime.Types.Result.GetResult<Prisma.$DistrictPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends DistrictFindManyArgs>(args?: Prisma.SelectSubset<T, DistrictFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DistrictPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends DistrictCreateArgs>(args: Prisma.SelectSubset<T, DistrictCreateArgs<ExtArgs>>): Prisma.Prisma__DistrictClient<runtime.Types.Result.GetResult<Prisma.$DistrictPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends DistrictCreateManyArgs>(args?: Prisma.SelectSubset<T, DistrictCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends DistrictDeleteArgs>(args: Prisma.SelectSubset<T, DistrictDeleteArgs<ExtArgs>>): Prisma.Prisma__DistrictClient<runtime.Types.Result.GetResult<Prisma.$DistrictPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends DistrictUpdateArgs>(args: Prisma.SelectSubset<T, DistrictUpdateArgs<ExtArgs>>): Prisma.Prisma__DistrictClient<runtime.Types.Result.GetResult<Prisma.$DistrictPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends DistrictDeleteManyArgs>(args?: Prisma.SelectSubset<T, DistrictDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends DistrictUpdateManyArgs>(args: Prisma.SelectSubset<T, DistrictUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends DistrictUpsertArgs>(args: Prisma.SelectSubset<T, DistrictUpsertArgs<ExtArgs>>): Prisma.Prisma__DistrictClient<runtime.Types.Result.GetResult<Prisma.$DistrictPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends DistrictCountArgs>(args?: Prisma.Subset<T, DistrictCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], DistrictCountAggregateOutputType> : number>;
    aggregate<T extends DistrictAggregateArgs>(args: Prisma.Subset<T, DistrictAggregateArgs>): Prisma.PrismaPromise<GetDistrictAggregateType<T>>;
    groupBy<T extends DistrictGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: DistrictGroupByArgs['orderBy'];
    } : {
        orderBy?: DistrictGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, DistrictGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDistrictGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: DistrictFieldRefs;
}
export interface Prisma__DistrictClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    province<T extends Prisma.ProvinceDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ProvinceDefaultArgs<ExtArgs>>): Prisma.Prisma__ProvinceClient<runtime.Types.Result.GetResult<Prisma.$ProvincePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    restaurants<T extends Prisma.District$restaurantsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.District$restaurantsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RestaurantPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface DistrictFieldRefs {
    readonly id: Prisma.FieldRef<"District", 'Int'>;
    readonly name: Prisma.FieldRef<"District", 'String'>;
    readonly provinceId: Prisma.FieldRef<"District", 'Int'>;
}
export type DistrictFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DistrictSelect<ExtArgs> | null;
    omit?: Prisma.DistrictOmit<ExtArgs> | null;
    include?: Prisma.DistrictInclude<ExtArgs> | null;
    where: Prisma.DistrictWhereUniqueInput;
};
export type DistrictFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DistrictSelect<ExtArgs> | null;
    omit?: Prisma.DistrictOmit<ExtArgs> | null;
    include?: Prisma.DistrictInclude<ExtArgs> | null;
    where: Prisma.DistrictWhereUniqueInput;
};
export type DistrictFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DistrictSelect<ExtArgs> | null;
    omit?: Prisma.DistrictOmit<ExtArgs> | null;
    include?: Prisma.DistrictInclude<ExtArgs> | null;
    where?: Prisma.DistrictWhereInput;
    orderBy?: Prisma.DistrictOrderByWithRelationInput | Prisma.DistrictOrderByWithRelationInput[];
    cursor?: Prisma.DistrictWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DistrictScalarFieldEnum | Prisma.DistrictScalarFieldEnum[];
};
export type DistrictFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DistrictSelect<ExtArgs> | null;
    omit?: Prisma.DistrictOmit<ExtArgs> | null;
    include?: Prisma.DistrictInclude<ExtArgs> | null;
    where?: Prisma.DistrictWhereInput;
    orderBy?: Prisma.DistrictOrderByWithRelationInput | Prisma.DistrictOrderByWithRelationInput[];
    cursor?: Prisma.DistrictWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DistrictScalarFieldEnum | Prisma.DistrictScalarFieldEnum[];
};
export type DistrictFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DistrictSelect<ExtArgs> | null;
    omit?: Prisma.DistrictOmit<ExtArgs> | null;
    include?: Prisma.DistrictInclude<ExtArgs> | null;
    where?: Prisma.DistrictWhereInput;
    orderBy?: Prisma.DistrictOrderByWithRelationInput | Prisma.DistrictOrderByWithRelationInput[];
    cursor?: Prisma.DistrictWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DistrictScalarFieldEnum | Prisma.DistrictScalarFieldEnum[];
};
export type DistrictCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DistrictSelect<ExtArgs> | null;
    omit?: Prisma.DistrictOmit<ExtArgs> | null;
    include?: Prisma.DistrictInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DistrictCreateInput, Prisma.DistrictUncheckedCreateInput>;
};
export type DistrictCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.DistrictCreateManyInput | Prisma.DistrictCreateManyInput[];
    skipDuplicates?: boolean;
};
export type DistrictUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DistrictSelect<ExtArgs> | null;
    omit?: Prisma.DistrictOmit<ExtArgs> | null;
    include?: Prisma.DistrictInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DistrictUpdateInput, Prisma.DistrictUncheckedUpdateInput>;
    where: Prisma.DistrictWhereUniqueInput;
};
export type DistrictUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.DistrictUpdateManyMutationInput, Prisma.DistrictUncheckedUpdateManyInput>;
    where?: Prisma.DistrictWhereInput;
    limit?: number;
};
export type DistrictUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DistrictSelect<ExtArgs> | null;
    omit?: Prisma.DistrictOmit<ExtArgs> | null;
    include?: Prisma.DistrictInclude<ExtArgs> | null;
    where: Prisma.DistrictWhereUniqueInput;
    create: Prisma.XOR<Prisma.DistrictCreateInput, Prisma.DistrictUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.DistrictUpdateInput, Prisma.DistrictUncheckedUpdateInput>;
};
export type DistrictDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DistrictSelect<ExtArgs> | null;
    omit?: Prisma.DistrictOmit<ExtArgs> | null;
    include?: Prisma.DistrictInclude<ExtArgs> | null;
    where: Prisma.DistrictWhereUniqueInput;
};
export type DistrictDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DistrictWhereInput;
    limit?: number;
};
export type District$restaurantsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RestaurantSelect<ExtArgs> | null;
    omit?: Prisma.RestaurantOmit<ExtArgs> | null;
    include?: Prisma.RestaurantInclude<ExtArgs> | null;
    where?: Prisma.RestaurantWhereInput;
    orderBy?: Prisma.RestaurantOrderByWithRelationInput | Prisma.RestaurantOrderByWithRelationInput[];
    cursor?: Prisma.RestaurantWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RestaurantScalarFieldEnum | Prisma.RestaurantScalarFieldEnum[];
};
export type DistrictDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DistrictSelect<ExtArgs> | null;
    omit?: Prisma.DistrictOmit<ExtArgs> | null;
    include?: Prisma.DistrictInclude<ExtArgs> | null;
};
