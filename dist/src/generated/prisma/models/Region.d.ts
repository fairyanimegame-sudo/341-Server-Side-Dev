import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type RegionModel = runtime.Types.Result.DefaultSelection<Prisma.$RegionPayload>;
export type AggregateRegion = {
    _count: RegionCountAggregateOutputType | null;
    _avg: RegionAvgAggregateOutputType | null;
    _sum: RegionSumAggregateOutputType | null;
    _min: RegionMinAggregateOutputType | null;
    _max: RegionMaxAggregateOutputType | null;
};
export type RegionAvgAggregateOutputType = {
    id: number | null;
};
export type RegionSumAggregateOutputType = {
    id: number | null;
};
export type RegionMinAggregateOutputType = {
    id: number | null;
    name: string | null;
};
export type RegionMaxAggregateOutputType = {
    id: number | null;
    name: string | null;
};
export type RegionCountAggregateOutputType = {
    id: number;
    name: number;
    _all: number;
};
export type RegionAvgAggregateInputType = {
    id?: true;
};
export type RegionSumAggregateInputType = {
    id?: true;
};
export type RegionMinAggregateInputType = {
    id?: true;
    name?: true;
};
export type RegionMaxAggregateInputType = {
    id?: true;
    name?: true;
};
export type RegionCountAggregateInputType = {
    id?: true;
    name?: true;
    _all?: true;
};
export type RegionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RegionWhereInput;
    orderBy?: Prisma.RegionOrderByWithRelationInput | Prisma.RegionOrderByWithRelationInput[];
    cursor?: Prisma.RegionWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | RegionCountAggregateInputType;
    _avg?: RegionAvgAggregateInputType;
    _sum?: RegionSumAggregateInputType;
    _min?: RegionMinAggregateInputType;
    _max?: RegionMaxAggregateInputType;
};
export type GetRegionAggregateType<T extends RegionAggregateArgs> = {
    [P in keyof T & keyof AggregateRegion]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateRegion[P]> : Prisma.GetScalarType<T[P], AggregateRegion[P]>;
};
export type RegionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RegionWhereInput;
    orderBy?: Prisma.RegionOrderByWithAggregationInput | Prisma.RegionOrderByWithAggregationInput[];
    by: Prisma.RegionScalarFieldEnum[] | Prisma.RegionScalarFieldEnum;
    having?: Prisma.RegionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: RegionCountAggregateInputType | true;
    _avg?: RegionAvgAggregateInputType;
    _sum?: RegionSumAggregateInputType;
    _min?: RegionMinAggregateInputType;
    _max?: RegionMaxAggregateInputType;
};
export type RegionGroupByOutputType = {
    id: number;
    name: string;
    _count: RegionCountAggregateOutputType | null;
    _avg: RegionAvgAggregateOutputType | null;
    _sum: RegionSumAggregateOutputType | null;
    _min: RegionMinAggregateOutputType | null;
    _max: RegionMaxAggregateOutputType | null;
};
export type GetRegionGroupByPayload<T extends RegionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<RegionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof RegionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], RegionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], RegionGroupByOutputType[P]>;
}>>;
export type RegionWhereInput = {
    AND?: Prisma.RegionWhereInput | Prisma.RegionWhereInput[];
    OR?: Prisma.RegionWhereInput[];
    NOT?: Prisma.RegionWhereInput | Prisma.RegionWhereInput[];
    id?: Prisma.IntFilter<"Region"> | number;
    name?: Prisma.StringFilter<"Region"> | string;
    provinces?: Prisma.ProvinceListRelationFilter;
};
export type RegionOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    provinces?: Prisma.ProvinceOrderByRelationAggregateInput;
    _relevance?: Prisma.RegionOrderByRelevanceInput;
};
export type RegionWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    name?: string;
    AND?: Prisma.RegionWhereInput | Prisma.RegionWhereInput[];
    OR?: Prisma.RegionWhereInput[];
    NOT?: Prisma.RegionWhereInput | Prisma.RegionWhereInput[];
    provinces?: Prisma.ProvinceListRelationFilter;
}, "id" | "name">;
export type RegionOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    _count?: Prisma.RegionCountOrderByAggregateInput;
    _avg?: Prisma.RegionAvgOrderByAggregateInput;
    _max?: Prisma.RegionMaxOrderByAggregateInput;
    _min?: Prisma.RegionMinOrderByAggregateInput;
    _sum?: Prisma.RegionSumOrderByAggregateInput;
};
export type RegionScalarWhereWithAggregatesInput = {
    AND?: Prisma.RegionScalarWhereWithAggregatesInput | Prisma.RegionScalarWhereWithAggregatesInput[];
    OR?: Prisma.RegionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.RegionScalarWhereWithAggregatesInput | Prisma.RegionScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Region"> | number;
    name?: Prisma.StringWithAggregatesFilter<"Region"> | string;
};
export type RegionCreateInput = {
    name: string;
    provinces?: Prisma.ProvinceCreateNestedManyWithoutRegionInput;
};
export type RegionUncheckedCreateInput = {
    id?: number;
    name: string;
    provinces?: Prisma.ProvinceUncheckedCreateNestedManyWithoutRegionInput;
};
export type RegionUpdateInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    provinces?: Prisma.ProvinceUpdateManyWithoutRegionNestedInput;
};
export type RegionUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    provinces?: Prisma.ProvinceUncheckedUpdateManyWithoutRegionNestedInput;
};
export type RegionCreateManyInput = {
    id?: number;
    name: string;
};
export type RegionUpdateManyMutationInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type RegionUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type RegionOrderByRelevanceInput = {
    fields: Prisma.RegionOrderByRelevanceFieldEnum | Prisma.RegionOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type RegionCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type RegionAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type RegionMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type RegionMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type RegionSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type RegionScalarRelationFilter = {
    is?: Prisma.RegionWhereInput;
    isNot?: Prisma.RegionWhereInput;
};
export type RegionCreateNestedOneWithoutProvincesInput = {
    create?: Prisma.XOR<Prisma.RegionCreateWithoutProvincesInput, Prisma.RegionUncheckedCreateWithoutProvincesInput>;
    connectOrCreate?: Prisma.RegionCreateOrConnectWithoutProvincesInput;
    connect?: Prisma.RegionWhereUniqueInput;
};
export type RegionUpdateOneRequiredWithoutProvincesNestedInput = {
    create?: Prisma.XOR<Prisma.RegionCreateWithoutProvincesInput, Prisma.RegionUncheckedCreateWithoutProvincesInput>;
    connectOrCreate?: Prisma.RegionCreateOrConnectWithoutProvincesInput;
    upsert?: Prisma.RegionUpsertWithoutProvincesInput;
    connect?: Prisma.RegionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.RegionUpdateToOneWithWhereWithoutProvincesInput, Prisma.RegionUpdateWithoutProvincesInput>, Prisma.RegionUncheckedUpdateWithoutProvincesInput>;
};
export type RegionCreateWithoutProvincesInput = {
    name: string;
};
export type RegionUncheckedCreateWithoutProvincesInput = {
    id?: number;
    name: string;
};
export type RegionCreateOrConnectWithoutProvincesInput = {
    where: Prisma.RegionWhereUniqueInput;
    create: Prisma.XOR<Prisma.RegionCreateWithoutProvincesInput, Prisma.RegionUncheckedCreateWithoutProvincesInput>;
};
export type RegionUpsertWithoutProvincesInput = {
    update: Prisma.XOR<Prisma.RegionUpdateWithoutProvincesInput, Prisma.RegionUncheckedUpdateWithoutProvincesInput>;
    create: Prisma.XOR<Prisma.RegionCreateWithoutProvincesInput, Prisma.RegionUncheckedCreateWithoutProvincesInput>;
    where?: Prisma.RegionWhereInput;
};
export type RegionUpdateToOneWithWhereWithoutProvincesInput = {
    where?: Prisma.RegionWhereInput;
    data: Prisma.XOR<Prisma.RegionUpdateWithoutProvincesInput, Prisma.RegionUncheckedUpdateWithoutProvincesInput>;
};
export type RegionUpdateWithoutProvincesInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type RegionUncheckedUpdateWithoutProvincesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type RegionCountOutputType = {
    provinces: number;
};
export type RegionCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    provinces?: boolean | RegionCountOutputTypeCountProvincesArgs;
};
export type RegionCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RegionCountOutputTypeSelect<ExtArgs> | null;
};
export type RegionCountOutputTypeCountProvincesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProvinceWhereInput;
};
export type RegionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    provinces?: boolean | Prisma.Region$provincesArgs<ExtArgs>;
    _count?: boolean | Prisma.RegionCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["region"]>;
export type RegionSelectScalar = {
    id?: boolean;
    name?: boolean;
};
export type RegionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name", ExtArgs["result"]["region"]>;
export type RegionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    provinces?: boolean | Prisma.Region$provincesArgs<ExtArgs>;
    _count?: boolean | Prisma.RegionCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $RegionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Region";
    objects: {
        provinces: Prisma.$ProvincePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        name: string;
    }, ExtArgs["result"]["region"]>;
    composites: {};
};
export type RegionGetPayload<S extends boolean | null | undefined | RegionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$RegionPayload, S>;
export type RegionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<RegionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: RegionCountAggregateInputType | true;
};
export interface RegionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Region'];
        meta: {
            name: 'Region';
        };
    };
    findUnique<T extends RegionFindUniqueArgs>(args: Prisma.SelectSubset<T, RegionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__RegionClient<runtime.Types.Result.GetResult<Prisma.$RegionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends RegionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, RegionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__RegionClient<runtime.Types.Result.GetResult<Prisma.$RegionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends RegionFindFirstArgs>(args?: Prisma.SelectSubset<T, RegionFindFirstArgs<ExtArgs>>): Prisma.Prisma__RegionClient<runtime.Types.Result.GetResult<Prisma.$RegionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends RegionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, RegionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__RegionClient<runtime.Types.Result.GetResult<Prisma.$RegionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends RegionFindManyArgs>(args?: Prisma.SelectSubset<T, RegionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RegionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends RegionCreateArgs>(args: Prisma.SelectSubset<T, RegionCreateArgs<ExtArgs>>): Prisma.Prisma__RegionClient<runtime.Types.Result.GetResult<Prisma.$RegionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends RegionCreateManyArgs>(args?: Prisma.SelectSubset<T, RegionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends RegionDeleteArgs>(args: Prisma.SelectSubset<T, RegionDeleteArgs<ExtArgs>>): Prisma.Prisma__RegionClient<runtime.Types.Result.GetResult<Prisma.$RegionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends RegionUpdateArgs>(args: Prisma.SelectSubset<T, RegionUpdateArgs<ExtArgs>>): Prisma.Prisma__RegionClient<runtime.Types.Result.GetResult<Prisma.$RegionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends RegionDeleteManyArgs>(args?: Prisma.SelectSubset<T, RegionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends RegionUpdateManyArgs>(args: Prisma.SelectSubset<T, RegionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends RegionUpsertArgs>(args: Prisma.SelectSubset<T, RegionUpsertArgs<ExtArgs>>): Prisma.Prisma__RegionClient<runtime.Types.Result.GetResult<Prisma.$RegionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends RegionCountArgs>(args?: Prisma.Subset<T, RegionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], RegionCountAggregateOutputType> : number>;
    aggregate<T extends RegionAggregateArgs>(args: Prisma.Subset<T, RegionAggregateArgs>): Prisma.PrismaPromise<GetRegionAggregateType<T>>;
    groupBy<T extends RegionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: RegionGroupByArgs['orderBy'];
    } : {
        orderBy?: RegionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, RegionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRegionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: RegionFieldRefs;
}
export interface Prisma__RegionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    provinces<T extends Prisma.Region$provincesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Region$provincesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProvincePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface RegionFieldRefs {
    readonly id: Prisma.FieldRef<"Region", 'Int'>;
    readonly name: Prisma.FieldRef<"Region", 'String'>;
}
export type RegionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RegionSelect<ExtArgs> | null;
    omit?: Prisma.RegionOmit<ExtArgs> | null;
    include?: Prisma.RegionInclude<ExtArgs> | null;
    where: Prisma.RegionWhereUniqueInput;
};
export type RegionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RegionSelect<ExtArgs> | null;
    omit?: Prisma.RegionOmit<ExtArgs> | null;
    include?: Prisma.RegionInclude<ExtArgs> | null;
    where: Prisma.RegionWhereUniqueInput;
};
export type RegionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RegionSelect<ExtArgs> | null;
    omit?: Prisma.RegionOmit<ExtArgs> | null;
    include?: Prisma.RegionInclude<ExtArgs> | null;
    where?: Prisma.RegionWhereInput;
    orderBy?: Prisma.RegionOrderByWithRelationInput | Prisma.RegionOrderByWithRelationInput[];
    cursor?: Prisma.RegionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RegionScalarFieldEnum | Prisma.RegionScalarFieldEnum[];
};
export type RegionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RegionSelect<ExtArgs> | null;
    omit?: Prisma.RegionOmit<ExtArgs> | null;
    include?: Prisma.RegionInclude<ExtArgs> | null;
    where?: Prisma.RegionWhereInput;
    orderBy?: Prisma.RegionOrderByWithRelationInput | Prisma.RegionOrderByWithRelationInput[];
    cursor?: Prisma.RegionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RegionScalarFieldEnum | Prisma.RegionScalarFieldEnum[];
};
export type RegionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RegionSelect<ExtArgs> | null;
    omit?: Prisma.RegionOmit<ExtArgs> | null;
    include?: Prisma.RegionInclude<ExtArgs> | null;
    where?: Prisma.RegionWhereInput;
    orderBy?: Prisma.RegionOrderByWithRelationInput | Prisma.RegionOrderByWithRelationInput[];
    cursor?: Prisma.RegionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RegionScalarFieldEnum | Prisma.RegionScalarFieldEnum[];
};
export type RegionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RegionSelect<ExtArgs> | null;
    omit?: Prisma.RegionOmit<ExtArgs> | null;
    include?: Prisma.RegionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.RegionCreateInput, Prisma.RegionUncheckedCreateInput>;
};
export type RegionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.RegionCreateManyInput | Prisma.RegionCreateManyInput[];
    skipDuplicates?: boolean;
};
export type RegionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RegionSelect<ExtArgs> | null;
    omit?: Prisma.RegionOmit<ExtArgs> | null;
    include?: Prisma.RegionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.RegionUpdateInput, Prisma.RegionUncheckedUpdateInput>;
    where: Prisma.RegionWhereUniqueInput;
};
export type RegionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.RegionUpdateManyMutationInput, Prisma.RegionUncheckedUpdateManyInput>;
    where?: Prisma.RegionWhereInput;
    limit?: number;
};
export type RegionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RegionSelect<ExtArgs> | null;
    omit?: Prisma.RegionOmit<ExtArgs> | null;
    include?: Prisma.RegionInclude<ExtArgs> | null;
    where: Prisma.RegionWhereUniqueInput;
    create: Prisma.XOR<Prisma.RegionCreateInput, Prisma.RegionUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.RegionUpdateInput, Prisma.RegionUncheckedUpdateInput>;
};
export type RegionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RegionSelect<ExtArgs> | null;
    omit?: Prisma.RegionOmit<ExtArgs> | null;
    include?: Prisma.RegionInclude<ExtArgs> | null;
    where: Prisma.RegionWhereUniqueInput;
};
export type RegionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RegionWhereInput;
    limit?: number;
};
export type Region$provincesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type RegionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RegionSelect<ExtArgs> | null;
    omit?: Prisma.RegionOmit<ExtArgs> | null;
    include?: Prisma.RegionInclude<ExtArgs> | null;
};
