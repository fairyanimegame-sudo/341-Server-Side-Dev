import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ProvinceModel = runtime.Types.Result.DefaultSelection<Prisma.$ProvincePayload>;
export type AggregateProvince = {
    _count: ProvinceCountAggregateOutputType | null;
    _avg: ProvinceAvgAggregateOutputType | null;
    _sum: ProvinceSumAggregateOutputType | null;
    _min: ProvinceMinAggregateOutputType | null;
    _max: ProvinceMaxAggregateOutputType | null;
};
export type ProvinceAvgAggregateOutputType = {
    id: number | null;
    regionId: number | null;
};
export type ProvinceSumAggregateOutputType = {
    id: number | null;
    regionId: number | null;
};
export type ProvinceMinAggregateOutputType = {
    id: number | null;
    name: string | null;
    regionId: number | null;
};
export type ProvinceMaxAggregateOutputType = {
    id: number | null;
    name: string | null;
    regionId: number | null;
};
export type ProvinceCountAggregateOutputType = {
    id: number;
    name: number;
    regionId: number;
    _all: number;
};
export type ProvinceAvgAggregateInputType = {
    id?: true;
    regionId?: true;
};
export type ProvinceSumAggregateInputType = {
    id?: true;
    regionId?: true;
};
export type ProvinceMinAggregateInputType = {
    id?: true;
    name?: true;
    regionId?: true;
};
export type ProvinceMaxAggregateInputType = {
    id?: true;
    name?: true;
    regionId?: true;
};
export type ProvinceCountAggregateInputType = {
    id?: true;
    name?: true;
    regionId?: true;
    _all?: true;
};
export type ProvinceAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProvinceWhereInput;
    orderBy?: Prisma.ProvinceOrderByWithRelationInput | Prisma.ProvinceOrderByWithRelationInput[];
    cursor?: Prisma.ProvinceWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ProvinceCountAggregateInputType;
    _avg?: ProvinceAvgAggregateInputType;
    _sum?: ProvinceSumAggregateInputType;
    _min?: ProvinceMinAggregateInputType;
    _max?: ProvinceMaxAggregateInputType;
};
export type GetProvinceAggregateType<T extends ProvinceAggregateArgs> = {
    [P in keyof T & keyof AggregateProvince]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateProvince[P]> : Prisma.GetScalarType<T[P], AggregateProvince[P]>;
};
export type ProvinceGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProvinceWhereInput;
    orderBy?: Prisma.ProvinceOrderByWithAggregationInput | Prisma.ProvinceOrderByWithAggregationInput[];
    by: Prisma.ProvinceScalarFieldEnum[] | Prisma.ProvinceScalarFieldEnum;
    having?: Prisma.ProvinceScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ProvinceCountAggregateInputType | true;
    _avg?: ProvinceAvgAggregateInputType;
    _sum?: ProvinceSumAggregateInputType;
    _min?: ProvinceMinAggregateInputType;
    _max?: ProvinceMaxAggregateInputType;
};
export type ProvinceGroupByOutputType = {
    id: number;
    name: string;
    regionId: number;
    _count: ProvinceCountAggregateOutputType | null;
    _avg: ProvinceAvgAggregateOutputType | null;
    _sum: ProvinceSumAggregateOutputType | null;
    _min: ProvinceMinAggregateOutputType | null;
    _max: ProvinceMaxAggregateOutputType | null;
};
export type GetProvinceGroupByPayload<T extends ProvinceGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ProvinceGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ProvinceGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ProvinceGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ProvinceGroupByOutputType[P]>;
}>>;
export type ProvinceWhereInput = {
    AND?: Prisma.ProvinceWhereInput | Prisma.ProvinceWhereInput[];
    OR?: Prisma.ProvinceWhereInput[];
    NOT?: Prisma.ProvinceWhereInput | Prisma.ProvinceWhereInput[];
    id?: Prisma.IntFilter<"Province"> | number;
    name?: Prisma.StringFilter<"Province"> | string;
    regionId?: Prisma.IntFilter<"Province"> | number;
    region?: Prisma.XOR<Prisma.RegionScalarRelationFilter, Prisma.RegionWhereInput>;
    districts?: Prisma.DistrictListRelationFilter;
};
export type ProvinceOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    regionId?: Prisma.SortOrder;
    region?: Prisma.RegionOrderByWithRelationInput;
    districts?: Prisma.DistrictOrderByRelationAggregateInput;
    _relevance?: Prisma.ProvinceOrderByRelevanceInput;
};
export type ProvinceWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    name?: string;
    AND?: Prisma.ProvinceWhereInput | Prisma.ProvinceWhereInput[];
    OR?: Prisma.ProvinceWhereInput[];
    NOT?: Prisma.ProvinceWhereInput | Prisma.ProvinceWhereInput[];
    regionId?: Prisma.IntFilter<"Province"> | number;
    region?: Prisma.XOR<Prisma.RegionScalarRelationFilter, Prisma.RegionWhereInput>;
    districts?: Prisma.DistrictListRelationFilter;
}, "id" | "name">;
export type ProvinceOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    regionId?: Prisma.SortOrder;
    _count?: Prisma.ProvinceCountOrderByAggregateInput;
    _avg?: Prisma.ProvinceAvgOrderByAggregateInput;
    _max?: Prisma.ProvinceMaxOrderByAggregateInput;
    _min?: Prisma.ProvinceMinOrderByAggregateInput;
    _sum?: Prisma.ProvinceSumOrderByAggregateInput;
};
export type ProvinceScalarWhereWithAggregatesInput = {
    AND?: Prisma.ProvinceScalarWhereWithAggregatesInput | Prisma.ProvinceScalarWhereWithAggregatesInput[];
    OR?: Prisma.ProvinceScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ProvinceScalarWhereWithAggregatesInput | Prisma.ProvinceScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Province"> | number;
    name?: Prisma.StringWithAggregatesFilter<"Province"> | string;
    regionId?: Prisma.IntWithAggregatesFilter<"Province"> | number;
};
export type ProvinceCreateInput = {
    name: string;
    region: Prisma.RegionCreateNestedOneWithoutProvincesInput;
    districts?: Prisma.DistrictCreateNestedManyWithoutProvinceInput;
};
export type ProvinceUncheckedCreateInput = {
    id?: number;
    name: string;
    regionId: number;
    districts?: Prisma.DistrictUncheckedCreateNestedManyWithoutProvinceInput;
};
export type ProvinceUpdateInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    region?: Prisma.RegionUpdateOneRequiredWithoutProvincesNestedInput;
    districts?: Prisma.DistrictUpdateManyWithoutProvinceNestedInput;
};
export type ProvinceUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    regionId?: Prisma.IntFieldUpdateOperationsInput | number;
    districts?: Prisma.DistrictUncheckedUpdateManyWithoutProvinceNestedInput;
};
export type ProvinceCreateManyInput = {
    id?: number;
    name: string;
    regionId: number;
};
export type ProvinceUpdateManyMutationInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ProvinceUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    regionId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type ProvinceListRelationFilter = {
    every?: Prisma.ProvinceWhereInput;
    some?: Prisma.ProvinceWhereInput;
    none?: Prisma.ProvinceWhereInput;
};
export type ProvinceOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ProvinceOrderByRelevanceInput = {
    fields: Prisma.ProvinceOrderByRelevanceFieldEnum | Prisma.ProvinceOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type ProvinceCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    regionId?: Prisma.SortOrder;
};
export type ProvinceAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    regionId?: Prisma.SortOrder;
};
export type ProvinceMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    regionId?: Prisma.SortOrder;
};
export type ProvinceMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    regionId?: Prisma.SortOrder;
};
export type ProvinceSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    regionId?: Prisma.SortOrder;
};
export type ProvinceScalarRelationFilter = {
    is?: Prisma.ProvinceWhereInput;
    isNot?: Prisma.ProvinceWhereInput;
};
export type ProvinceCreateNestedManyWithoutRegionInput = {
    create?: Prisma.XOR<Prisma.ProvinceCreateWithoutRegionInput, Prisma.ProvinceUncheckedCreateWithoutRegionInput> | Prisma.ProvinceCreateWithoutRegionInput[] | Prisma.ProvinceUncheckedCreateWithoutRegionInput[];
    connectOrCreate?: Prisma.ProvinceCreateOrConnectWithoutRegionInput | Prisma.ProvinceCreateOrConnectWithoutRegionInput[];
    createMany?: Prisma.ProvinceCreateManyRegionInputEnvelope;
    connect?: Prisma.ProvinceWhereUniqueInput | Prisma.ProvinceWhereUniqueInput[];
};
export type ProvinceUncheckedCreateNestedManyWithoutRegionInput = {
    create?: Prisma.XOR<Prisma.ProvinceCreateWithoutRegionInput, Prisma.ProvinceUncheckedCreateWithoutRegionInput> | Prisma.ProvinceCreateWithoutRegionInput[] | Prisma.ProvinceUncheckedCreateWithoutRegionInput[];
    connectOrCreate?: Prisma.ProvinceCreateOrConnectWithoutRegionInput | Prisma.ProvinceCreateOrConnectWithoutRegionInput[];
    createMany?: Prisma.ProvinceCreateManyRegionInputEnvelope;
    connect?: Prisma.ProvinceWhereUniqueInput | Prisma.ProvinceWhereUniqueInput[];
};
export type ProvinceUpdateManyWithoutRegionNestedInput = {
    create?: Prisma.XOR<Prisma.ProvinceCreateWithoutRegionInput, Prisma.ProvinceUncheckedCreateWithoutRegionInput> | Prisma.ProvinceCreateWithoutRegionInput[] | Prisma.ProvinceUncheckedCreateWithoutRegionInput[];
    connectOrCreate?: Prisma.ProvinceCreateOrConnectWithoutRegionInput | Prisma.ProvinceCreateOrConnectWithoutRegionInput[];
    upsert?: Prisma.ProvinceUpsertWithWhereUniqueWithoutRegionInput | Prisma.ProvinceUpsertWithWhereUniqueWithoutRegionInput[];
    createMany?: Prisma.ProvinceCreateManyRegionInputEnvelope;
    set?: Prisma.ProvinceWhereUniqueInput | Prisma.ProvinceWhereUniqueInput[];
    disconnect?: Prisma.ProvinceWhereUniqueInput | Prisma.ProvinceWhereUniqueInput[];
    delete?: Prisma.ProvinceWhereUniqueInput | Prisma.ProvinceWhereUniqueInput[];
    connect?: Prisma.ProvinceWhereUniqueInput | Prisma.ProvinceWhereUniqueInput[];
    update?: Prisma.ProvinceUpdateWithWhereUniqueWithoutRegionInput | Prisma.ProvinceUpdateWithWhereUniqueWithoutRegionInput[];
    updateMany?: Prisma.ProvinceUpdateManyWithWhereWithoutRegionInput | Prisma.ProvinceUpdateManyWithWhereWithoutRegionInput[];
    deleteMany?: Prisma.ProvinceScalarWhereInput | Prisma.ProvinceScalarWhereInput[];
};
export type ProvinceUncheckedUpdateManyWithoutRegionNestedInput = {
    create?: Prisma.XOR<Prisma.ProvinceCreateWithoutRegionInput, Prisma.ProvinceUncheckedCreateWithoutRegionInput> | Prisma.ProvinceCreateWithoutRegionInput[] | Prisma.ProvinceUncheckedCreateWithoutRegionInput[];
    connectOrCreate?: Prisma.ProvinceCreateOrConnectWithoutRegionInput | Prisma.ProvinceCreateOrConnectWithoutRegionInput[];
    upsert?: Prisma.ProvinceUpsertWithWhereUniqueWithoutRegionInput | Prisma.ProvinceUpsertWithWhereUniqueWithoutRegionInput[];
    createMany?: Prisma.ProvinceCreateManyRegionInputEnvelope;
    set?: Prisma.ProvinceWhereUniqueInput | Prisma.ProvinceWhereUniqueInput[];
    disconnect?: Prisma.ProvinceWhereUniqueInput | Prisma.ProvinceWhereUniqueInput[];
    delete?: Prisma.ProvinceWhereUniqueInput | Prisma.ProvinceWhereUniqueInput[];
    connect?: Prisma.ProvinceWhereUniqueInput | Prisma.ProvinceWhereUniqueInput[];
    update?: Prisma.ProvinceUpdateWithWhereUniqueWithoutRegionInput | Prisma.ProvinceUpdateWithWhereUniqueWithoutRegionInput[];
    updateMany?: Prisma.ProvinceUpdateManyWithWhereWithoutRegionInput | Prisma.ProvinceUpdateManyWithWhereWithoutRegionInput[];
    deleteMany?: Prisma.ProvinceScalarWhereInput | Prisma.ProvinceScalarWhereInput[];
};
export type ProvinceCreateNestedOneWithoutDistrictsInput = {
    create?: Prisma.XOR<Prisma.ProvinceCreateWithoutDistrictsInput, Prisma.ProvinceUncheckedCreateWithoutDistrictsInput>;
    connectOrCreate?: Prisma.ProvinceCreateOrConnectWithoutDistrictsInput;
    connect?: Prisma.ProvinceWhereUniqueInput;
};
export type ProvinceUpdateOneRequiredWithoutDistrictsNestedInput = {
    create?: Prisma.XOR<Prisma.ProvinceCreateWithoutDistrictsInput, Prisma.ProvinceUncheckedCreateWithoutDistrictsInput>;
    connectOrCreate?: Prisma.ProvinceCreateOrConnectWithoutDistrictsInput;
    upsert?: Prisma.ProvinceUpsertWithoutDistrictsInput;
    connect?: Prisma.ProvinceWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ProvinceUpdateToOneWithWhereWithoutDistrictsInput, Prisma.ProvinceUpdateWithoutDistrictsInput>, Prisma.ProvinceUncheckedUpdateWithoutDistrictsInput>;
};
export type ProvinceCreateWithoutRegionInput = {
    name: string;
    districts?: Prisma.DistrictCreateNestedManyWithoutProvinceInput;
};
export type ProvinceUncheckedCreateWithoutRegionInput = {
    id?: number;
    name: string;
    districts?: Prisma.DistrictUncheckedCreateNestedManyWithoutProvinceInput;
};
export type ProvinceCreateOrConnectWithoutRegionInput = {
    where: Prisma.ProvinceWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProvinceCreateWithoutRegionInput, Prisma.ProvinceUncheckedCreateWithoutRegionInput>;
};
export type ProvinceCreateManyRegionInputEnvelope = {
    data: Prisma.ProvinceCreateManyRegionInput | Prisma.ProvinceCreateManyRegionInput[];
    skipDuplicates?: boolean;
};
export type ProvinceUpsertWithWhereUniqueWithoutRegionInput = {
    where: Prisma.ProvinceWhereUniqueInput;
    update: Prisma.XOR<Prisma.ProvinceUpdateWithoutRegionInput, Prisma.ProvinceUncheckedUpdateWithoutRegionInput>;
    create: Prisma.XOR<Prisma.ProvinceCreateWithoutRegionInput, Prisma.ProvinceUncheckedCreateWithoutRegionInput>;
};
export type ProvinceUpdateWithWhereUniqueWithoutRegionInput = {
    where: Prisma.ProvinceWhereUniqueInput;
    data: Prisma.XOR<Prisma.ProvinceUpdateWithoutRegionInput, Prisma.ProvinceUncheckedUpdateWithoutRegionInput>;
};
export type ProvinceUpdateManyWithWhereWithoutRegionInput = {
    where: Prisma.ProvinceScalarWhereInput;
    data: Prisma.XOR<Prisma.ProvinceUpdateManyMutationInput, Prisma.ProvinceUncheckedUpdateManyWithoutRegionInput>;
};
export type ProvinceScalarWhereInput = {
    AND?: Prisma.ProvinceScalarWhereInput | Prisma.ProvinceScalarWhereInput[];
    OR?: Prisma.ProvinceScalarWhereInput[];
    NOT?: Prisma.ProvinceScalarWhereInput | Prisma.ProvinceScalarWhereInput[];
    id?: Prisma.IntFilter<"Province"> | number;
    name?: Prisma.StringFilter<"Province"> | string;
    regionId?: Prisma.IntFilter<"Province"> | number;
};
export type ProvinceCreateWithoutDistrictsInput = {
    name: string;
    region: Prisma.RegionCreateNestedOneWithoutProvincesInput;
};
export type ProvinceUncheckedCreateWithoutDistrictsInput = {
    id?: number;
    name: string;
    regionId: number;
};
export type ProvinceCreateOrConnectWithoutDistrictsInput = {
    where: Prisma.ProvinceWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProvinceCreateWithoutDistrictsInput, Prisma.ProvinceUncheckedCreateWithoutDistrictsInput>;
};
export type ProvinceUpsertWithoutDistrictsInput = {
    update: Prisma.XOR<Prisma.ProvinceUpdateWithoutDistrictsInput, Prisma.ProvinceUncheckedUpdateWithoutDistrictsInput>;
    create: Prisma.XOR<Prisma.ProvinceCreateWithoutDistrictsInput, Prisma.ProvinceUncheckedCreateWithoutDistrictsInput>;
    where?: Prisma.ProvinceWhereInput;
};
export type ProvinceUpdateToOneWithWhereWithoutDistrictsInput = {
    where?: Prisma.ProvinceWhereInput;
    data: Prisma.XOR<Prisma.ProvinceUpdateWithoutDistrictsInput, Prisma.ProvinceUncheckedUpdateWithoutDistrictsInput>;
};
export type ProvinceUpdateWithoutDistrictsInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    region?: Prisma.RegionUpdateOneRequiredWithoutProvincesNestedInput;
};
export type ProvinceUncheckedUpdateWithoutDistrictsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    regionId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type ProvinceCreateManyRegionInput = {
    id?: number;
    name: string;
};
export type ProvinceUpdateWithoutRegionInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    districts?: Prisma.DistrictUpdateManyWithoutProvinceNestedInput;
};
export type ProvinceUncheckedUpdateWithoutRegionInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    districts?: Prisma.DistrictUncheckedUpdateManyWithoutProvinceNestedInput;
};
export type ProvinceUncheckedUpdateManyWithoutRegionInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ProvinceCountOutputType = {
    districts: number;
};
export type ProvinceCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    districts?: boolean | ProvinceCountOutputTypeCountDistrictsArgs;
};
export type ProvinceCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProvinceCountOutputTypeSelect<ExtArgs> | null;
};
export type ProvinceCountOutputTypeCountDistrictsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DistrictWhereInput;
};
export type ProvinceSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    regionId?: boolean;
    region?: boolean | Prisma.RegionDefaultArgs<ExtArgs>;
    districts?: boolean | Prisma.Province$districtsArgs<ExtArgs>;
    _count?: boolean | Prisma.ProvinceCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["province"]>;
export type ProvinceSelectScalar = {
    id?: boolean;
    name?: boolean;
    regionId?: boolean;
};
export type ProvinceOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "regionId", ExtArgs["result"]["province"]>;
export type ProvinceInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    region?: boolean | Prisma.RegionDefaultArgs<ExtArgs>;
    districts?: boolean | Prisma.Province$districtsArgs<ExtArgs>;
    _count?: boolean | Prisma.ProvinceCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $ProvincePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Province";
    objects: {
        region: Prisma.$RegionPayload<ExtArgs>;
        districts: Prisma.$DistrictPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        name: string;
        regionId: number;
    }, ExtArgs["result"]["province"]>;
    composites: {};
};
export type ProvinceGetPayload<S extends boolean | null | undefined | ProvinceDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ProvincePayload, S>;
export type ProvinceCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ProvinceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ProvinceCountAggregateInputType | true;
};
export interface ProvinceDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Province'];
        meta: {
            name: 'Province';
        };
    };
    findUnique<T extends ProvinceFindUniqueArgs>(args: Prisma.SelectSubset<T, ProvinceFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ProvinceClient<runtime.Types.Result.GetResult<Prisma.$ProvincePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ProvinceFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ProvinceFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ProvinceClient<runtime.Types.Result.GetResult<Prisma.$ProvincePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ProvinceFindFirstArgs>(args?: Prisma.SelectSubset<T, ProvinceFindFirstArgs<ExtArgs>>): Prisma.Prisma__ProvinceClient<runtime.Types.Result.GetResult<Prisma.$ProvincePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ProvinceFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ProvinceFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ProvinceClient<runtime.Types.Result.GetResult<Prisma.$ProvincePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ProvinceFindManyArgs>(args?: Prisma.SelectSubset<T, ProvinceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProvincePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ProvinceCreateArgs>(args: Prisma.SelectSubset<T, ProvinceCreateArgs<ExtArgs>>): Prisma.Prisma__ProvinceClient<runtime.Types.Result.GetResult<Prisma.$ProvincePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ProvinceCreateManyArgs>(args?: Prisma.SelectSubset<T, ProvinceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends ProvinceDeleteArgs>(args: Prisma.SelectSubset<T, ProvinceDeleteArgs<ExtArgs>>): Prisma.Prisma__ProvinceClient<runtime.Types.Result.GetResult<Prisma.$ProvincePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ProvinceUpdateArgs>(args: Prisma.SelectSubset<T, ProvinceUpdateArgs<ExtArgs>>): Prisma.Prisma__ProvinceClient<runtime.Types.Result.GetResult<Prisma.$ProvincePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ProvinceDeleteManyArgs>(args?: Prisma.SelectSubset<T, ProvinceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ProvinceUpdateManyArgs>(args: Prisma.SelectSubset<T, ProvinceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends ProvinceUpsertArgs>(args: Prisma.SelectSubset<T, ProvinceUpsertArgs<ExtArgs>>): Prisma.Prisma__ProvinceClient<runtime.Types.Result.GetResult<Prisma.$ProvincePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ProvinceCountArgs>(args?: Prisma.Subset<T, ProvinceCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ProvinceCountAggregateOutputType> : number>;
    aggregate<T extends ProvinceAggregateArgs>(args: Prisma.Subset<T, ProvinceAggregateArgs>): Prisma.PrismaPromise<GetProvinceAggregateType<T>>;
    groupBy<T extends ProvinceGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ProvinceGroupByArgs['orderBy'];
    } : {
        orderBy?: ProvinceGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ProvinceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProvinceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ProvinceFieldRefs;
}
export interface Prisma__ProvinceClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    region<T extends Prisma.RegionDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.RegionDefaultArgs<ExtArgs>>): Prisma.Prisma__RegionClient<runtime.Types.Result.GetResult<Prisma.$RegionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    districts<T extends Prisma.Province$districtsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Province$districtsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DistrictPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ProvinceFieldRefs {
    readonly id: Prisma.FieldRef<"Province", 'Int'>;
    readonly name: Prisma.FieldRef<"Province", 'String'>;
    readonly regionId: Prisma.FieldRef<"Province", 'Int'>;
}
export type ProvinceFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProvinceSelect<ExtArgs> | null;
    omit?: Prisma.ProvinceOmit<ExtArgs> | null;
    include?: Prisma.ProvinceInclude<ExtArgs> | null;
    where: Prisma.ProvinceWhereUniqueInput;
};
export type ProvinceFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProvinceSelect<ExtArgs> | null;
    omit?: Prisma.ProvinceOmit<ExtArgs> | null;
    include?: Prisma.ProvinceInclude<ExtArgs> | null;
    where: Prisma.ProvinceWhereUniqueInput;
};
export type ProvinceFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProvinceSelect<ExtArgs> | null;
    omit?: Prisma.ProvinceOmit<ExtArgs> | null;
    include?: Prisma.ProvinceInclude<ExtArgs> | null;
    where?: Prisma.ProvinceWhereInput;
    orderBy?: Prisma.ProvinceOrderByWithRelationInput | Prisma.ProvinceOrderByWithRelationInput[];
    cursor?: Prisma.ProvinceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProvinceScalarFieldEnum | Prisma.ProvinceScalarFieldEnum[];
};
export type ProvinceFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProvinceSelect<ExtArgs> | null;
    omit?: Prisma.ProvinceOmit<ExtArgs> | null;
    include?: Prisma.ProvinceInclude<ExtArgs> | null;
    where?: Prisma.ProvinceWhereInput;
    orderBy?: Prisma.ProvinceOrderByWithRelationInput | Prisma.ProvinceOrderByWithRelationInput[];
    cursor?: Prisma.ProvinceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProvinceScalarFieldEnum | Prisma.ProvinceScalarFieldEnum[];
};
export type ProvinceFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProvinceSelect<ExtArgs> | null;
    omit?: Prisma.ProvinceOmit<ExtArgs> | null;
    include?: Prisma.ProvinceInclude<ExtArgs> | null;
    where?: Prisma.ProvinceWhereInput;
    orderBy?: Prisma.ProvinceOrderByWithRelationInput | Prisma.ProvinceOrderByWithRelationInput[];
    cursor?: Prisma.ProvinceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProvinceScalarFieldEnum | Prisma.ProvinceScalarFieldEnum[];
};
export type ProvinceCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProvinceSelect<ExtArgs> | null;
    omit?: Prisma.ProvinceOmit<ExtArgs> | null;
    include?: Prisma.ProvinceInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProvinceCreateInput, Prisma.ProvinceUncheckedCreateInput>;
};
export type ProvinceCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ProvinceCreateManyInput | Prisma.ProvinceCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ProvinceUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProvinceSelect<ExtArgs> | null;
    omit?: Prisma.ProvinceOmit<ExtArgs> | null;
    include?: Prisma.ProvinceInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProvinceUpdateInput, Prisma.ProvinceUncheckedUpdateInput>;
    where: Prisma.ProvinceWhereUniqueInput;
};
export type ProvinceUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ProvinceUpdateManyMutationInput, Prisma.ProvinceUncheckedUpdateManyInput>;
    where?: Prisma.ProvinceWhereInput;
    limit?: number;
};
export type ProvinceUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProvinceSelect<ExtArgs> | null;
    omit?: Prisma.ProvinceOmit<ExtArgs> | null;
    include?: Prisma.ProvinceInclude<ExtArgs> | null;
    where: Prisma.ProvinceWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProvinceCreateInput, Prisma.ProvinceUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ProvinceUpdateInput, Prisma.ProvinceUncheckedUpdateInput>;
};
export type ProvinceDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProvinceSelect<ExtArgs> | null;
    omit?: Prisma.ProvinceOmit<ExtArgs> | null;
    include?: Prisma.ProvinceInclude<ExtArgs> | null;
    where: Prisma.ProvinceWhereUniqueInput;
};
export type ProvinceDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProvinceWhereInput;
    limit?: number;
};
export type Province$districtsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ProvinceDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProvinceSelect<ExtArgs> | null;
    omit?: Prisma.ProvinceOmit<ExtArgs> | null;
    include?: Prisma.ProvinceInclude<ExtArgs> | null;
};
