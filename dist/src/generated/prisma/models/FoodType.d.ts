import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type FoodTypeModel = runtime.Types.Result.DefaultSelection<Prisma.$FoodTypePayload>;
export type AggregateFoodType = {
    _count: FoodTypeCountAggregateOutputType | null;
    _avg: FoodTypeAvgAggregateOutputType | null;
    _sum: FoodTypeSumAggregateOutputType | null;
    _min: FoodTypeMinAggregateOutputType | null;
    _max: FoodTypeMaxAggregateOutputType | null;
};
export type FoodTypeAvgAggregateOutputType = {
    id: number | null;
};
export type FoodTypeSumAggregateOutputType = {
    id: number | null;
};
export type FoodTypeMinAggregateOutputType = {
    id: number | null;
    name: string | null;
};
export type FoodTypeMaxAggregateOutputType = {
    id: number | null;
    name: string | null;
};
export type FoodTypeCountAggregateOutputType = {
    id: number;
    name: number;
    _all: number;
};
export type FoodTypeAvgAggregateInputType = {
    id?: true;
};
export type FoodTypeSumAggregateInputType = {
    id?: true;
};
export type FoodTypeMinAggregateInputType = {
    id?: true;
    name?: true;
};
export type FoodTypeMaxAggregateInputType = {
    id?: true;
    name?: true;
};
export type FoodTypeCountAggregateInputType = {
    id?: true;
    name?: true;
    _all?: true;
};
export type FoodTypeAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FoodTypeWhereInput;
    orderBy?: Prisma.FoodTypeOrderByWithRelationInput | Prisma.FoodTypeOrderByWithRelationInput[];
    cursor?: Prisma.FoodTypeWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | FoodTypeCountAggregateInputType;
    _avg?: FoodTypeAvgAggregateInputType;
    _sum?: FoodTypeSumAggregateInputType;
    _min?: FoodTypeMinAggregateInputType;
    _max?: FoodTypeMaxAggregateInputType;
};
export type GetFoodTypeAggregateType<T extends FoodTypeAggregateArgs> = {
    [P in keyof T & keyof AggregateFoodType]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateFoodType[P]> : Prisma.GetScalarType<T[P], AggregateFoodType[P]>;
};
export type FoodTypeGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FoodTypeWhereInput;
    orderBy?: Prisma.FoodTypeOrderByWithAggregationInput | Prisma.FoodTypeOrderByWithAggregationInput[];
    by: Prisma.FoodTypeScalarFieldEnum[] | Prisma.FoodTypeScalarFieldEnum;
    having?: Prisma.FoodTypeScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: FoodTypeCountAggregateInputType | true;
    _avg?: FoodTypeAvgAggregateInputType;
    _sum?: FoodTypeSumAggregateInputType;
    _min?: FoodTypeMinAggregateInputType;
    _max?: FoodTypeMaxAggregateInputType;
};
export type FoodTypeGroupByOutputType = {
    id: number;
    name: string;
    _count: FoodTypeCountAggregateOutputType | null;
    _avg: FoodTypeAvgAggregateOutputType | null;
    _sum: FoodTypeSumAggregateOutputType | null;
    _min: FoodTypeMinAggregateOutputType | null;
    _max: FoodTypeMaxAggregateOutputType | null;
};
export type GetFoodTypeGroupByPayload<T extends FoodTypeGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<FoodTypeGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof FoodTypeGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], FoodTypeGroupByOutputType[P]> : Prisma.GetScalarType<T[P], FoodTypeGroupByOutputType[P]>;
}>>;
export type FoodTypeWhereInput = {
    AND?: Prisma.FoodTypeWhereInput | Prisma.FoodTypeWhereInput[];
    OR?: Prisma.FoodTypeWhereInput[];
    NOT?: Prisma.FoodTypeWhereInput | Prisma.FoodTypeWhereInput[];
    id?: Prisma.IntFilter<"FoodType"> | number;
    name?: Prisma.StringFilter<"FoodType"> | string;
    restaurants?: Prisma.RestaurantFoodTypeListRelationFilter;
};
export type FoodTypeOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    restaurants?: Prisma.RestaurantFoodTypeOrderByRelationAggregateInput;
    _relevance?: Prisma.FoodTypeOrderByRelevanceInput;
};
export type FoodTypeWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    name?: string;
    AND?: Prisma.FoodTypeWhereInput | Prisma.FoodTypeWhereInput[];
    OR?: Prisma.FoodTypeWhereInput[];
    NOT?: Prisma.FoodTypeWhereInput | Prisma.FoodTypeWhereInput[];
    restaurants?: Prisma.RestaurantFoodTypeListRelationFilter;
}, "id" | "name">;
export type FoodTypeOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    _count?: Prisma.FoodTypeCountOrderByAggregateInput;
    _avg?: Prisma.FoodTypeAvgOrderByAggregateInput;
    _max?: Prisma.FoodTypeMaxOrderByAggregateInput;
    _min?: Prisma.FoodTypeMinOrderByAggregateInput;
    _sum?: Prisma.FoodTypeSumOrderByAggregateInput;
};
export type FoodTypeScalarWhereWithAggregatesInput = {
    AND?: Prisma.FoodTypeScalarWhereWithAggregatesInput | Prisma.FoodTypeScalarWhereWithAggregatesInput[];
    OR?: Prisma.FoodTypeScalarWhereWithAggregatesInput[];
    NOT?: Prisma.FoodTypeScalarWhereWithAggregatesInput | Prisma.FoodTypeScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"FoodType"> | number;
    name?: Prisma.StringWithAggregatesFilter<"FoodType"> | string;
};
export type FoodTypeCreateInput = {
    name: string;
    restaurants?: Prisma.RestaurantFoodTypeCreateNestedManyWithoutFoodTypeInput;
};
export type FoodTypeUncheckedCreateInput = {
    id?: number;
    name: string;
    restaurants?: Prisma.RestaurantFoodTypeUncheckedCreateNestedManyWithoutFoodTypeInput;
};
export type FoodTypeUpdateInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    restaurants?: Prisma.RestaurantFoodTypeUpdateManyWithoutFoodTypeNestedInput;
};
export type FoodTypeUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    restaurants?: Prisma.RestaurantFoodTypeUncheckedUpdateManyWithoutFoodTypeNestedInput;
};
export type FoodTypeCreateManyInput = {
    id?: number;
    name: string;
};
export type FoodTypeUpdateManyMutationInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type FoodTypeUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type FoodTypeOrderByRelevanceInput = {
    fields: Prisma.FoodTypeOrderByRelevanceFieldEnum | Prisma.FoodTypeOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type FoodTypeCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type FoodTypeAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type FoodTypeMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type FoodTypeMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type FoodTypeSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type FoodTypeScalarRelationFilter = {
    is?: Prisma.FoodTypeWhereInput;
    isNot?: Prisma.FoodTypeWhereInput;
};
export type FoodTypeCreateNestedOneWithoutRestaurantsInput = {
    create?: Prisma.XOR<Prisma.FoodTypeCreateWithoutRestaurantsInput, Prisma.FoodTypeUncheckedCreateWithoutRestaurantsInput>;
    connectOrCreate?: Prisma.FoodTypeCreateOrConnectWithoutRestaurantsInput;
    connect?: Prisma.FoodTypeWhereUniqueInput;
};
export type FoodTypeUpdateOneRequiredWithoutRestaurantsNestedInput = {
    create?: Prisma.XOR<Prisma.FoodTypeCreateWithoutRestaurantsInput, Prisma.FoodTypeUncheckedCreateWithoutRestaurantsInput>;
    connectOrCreate?: Prisma.FoodTypeCreateOrConnectWithoutRestaurantsInput;
    upsert?: Prisma.FoodTypeUpsertWithoutRestaurantsInput;
    connect?: Prisma.FoodTypeWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FoodTypeUpdateToOneWithWhereWithoutRestaurantsInput, Prisma.FoodTypeUpdateWithoutRestaurantsInput>, Prisma.FoodTypeUncheckedUpdateWithoutRestaurantsInput>;
};
export type FoodTypeCreateWithoutRestaurantsInput = {
    name: string;
};
export type FoodTypeUncheckedCreateWithoutRestaurantsInput = {
    id?: number;
    name: string;
};
export type FoodTypeCreateOrConnectWithoutRestaurantsInput = {
    where: Prisma.FoodTypeWhereUniqueInput;
    create: Prisma.XOR<Prisma.FoodTypeCreateWithoutRestaurantsInput, Prisma.FoodTypeUncheckedCreateWithoutRestaurantsInput>;
};
export type FoodTypeUpsertWithoutRestaurantsInput = {
    update: Prisma.XOR<Prisma.FoodTypeUpdateWithoutRestaurantsInput, Prisma.FoodTypeUncheckedUpdateWithoutRestaurantsInput>;
    create: Prisma.XOR<Prisma.FoodTypeCreateWithoutRestaurantsInput, Prisma.FoodTypeUncheckedCreateWithoutRestaurantsInput>;
    where?: Prisma.FoodTypeWhereInput;
};
export type FoodTypeUpdateToOneWithWhereWithoutRestaurantsInput = {
    where?: Prisma.FoodTypeWhereInput;
    data: Prisma.XOR<Prisma.FoodTypeUpdateWithoutRestaurantsInput, Prisma.FoodTypeUncheckedUpdateWithoutRestaurantsInput>;
};
export type FoodTypeUpdateWithoutRestaurantsInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type FoodTypeUncheckedUpdateWithoutRestaurantsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type FoodTypeCountOutputType = {
    restaurants: number;
};
export type FoodTypeCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    restaurants?: boolean | FoodTypeCountOutputTypeCountRestaurantsArgs;
};
export type FoodTypeCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FoodTypeCountOutputTypeSelect<ExtArgs> | null;
};
export type FoodTypeCountOutputTypeCountRestaurantsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RestaurantFoodTypeWhereInput;
};
export type FoodTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    restaurants?: boolean | Prisma.FoodType$restaurantsArgs<ExtArgs>;
    _count?: boolean | Prisma.FoodTypeCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["foodType"]>;
export type FoodTypeSelectScalar = {
    id?: boolean;
    name?: boolean;
};
export type FoodTypeOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name", ExtArgs["result"]["foodType"]>;
export type FoodTypeInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    restaurants?: boolean | Prisma.FoodType$restaurantsArgs<ExtArgs>;
    _count?: boolean | Prisma.FoodTypeCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $FoodTypePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "FoodType";
    objects: {
        restaurants: Prisma.$RestaurantFoodTypePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        name: string;
    }, ExtArgs["result"]["foodType"]>;
    composites: {};
};
export type FoodTypeGetPayload<S extends boolean | null | undefined | FoodTypeDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$FoodTypePayload, S>;
export type FoodTypeCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<FoodTypeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: FoodTypeCountAggregateInputType | true;
};
export interface FoodTypeDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['FoodType'];
        meta: {
            name: 'FoodType';
        };
    };
    findUnique<T extends FoodTypeFindUniqueArgs>(args: Prisma.SelectSubset<T, FoodTypeFindUniqueArgs<ExtArgs>>): Prisma.Prisma__FoodTypeClient<runtime.Types.Result.GetResult<Prisma.$FoodTypePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends FoodTypeFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, FoodTypeFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__FoodTypeClient<runtime.Types.Result.GetResult<Prisma.$FoodTypePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends FoodTypeFindFirstArgs>(args?: Prisma.SelectSubset<T, FoodTypeFindFirstArgs<ExtArgs>>): Prisma.Prisma__FoodTypeClient<runtime.Types.Result.GetResult<Prisma.$FoodTypePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends FoodTypeFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, FoodTypeFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__FoodTypeClient<runtime.Types.Result.GetResult<Prisma.$FoodTypePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends FoodTypeFindManyArgs>(args?: Prisma.SelectSubset<T, FoodTypeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FoodTypePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends FoodTypeCreateArgs>(args: Prisma.SelectSubset<T, FoodTypeCreateArgs<ExtArgs>>): Prisma.Prisma__FoodTypeClient<runtime.Types.Result.GetResult<Prisma.$FoodTypePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends FoodTypeCreateManyArgs>(args?: Prisma.SelectSubset<T, FoodTypeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends FoodTypeDeleteArgs>(args: Prisma.SelectSubset<T, FoodTypeDeleteArgs<ExtArgs>>): Prisma.Prisma__FoodTypeClient<runtime.Types.Result.GetResult<Prisma.$FoodTypePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends FoodTypeUpdateArgs>(args: Prisma.SelectSubset<T, FoodTypeUpdateArgs<ExtArgs>>): Prisma.Prisma__FoodTypeClient<runtime.Types.Result.GetResult<Prisma.$FoodTypePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends FoodTypeDeleteManyArgs>(args?: Prisma.SelectSubset<T, FoodTypeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends FoodTypeUpdateManyArgs>(args: Prisma.SelectSubset<T, FoodTypeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends FoodTypeUpsertArgs>(args: Prisma.SelectSubset<T, FoodTypeUpsertArgs<ExtArgs>>): Prisma.Prisma__FoodTypeClient<runtime.Types.Result.GetResult<Prisma.$FoodTypePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends FoodTypeCountArgs>(args?: Prisma.Subset<T, FoodTypeCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], FoodTypeCountAggregateOutputType> : number>;
    aggregate<T extends FoodTypeAggregateArgs>(args: Prisma.Subset<T, FoodTypeAggregateArgs>): Prisma.PrismaPromise<GetFoodTypeAggregateType<T>>;
    groupBy<T extends FoodTypeGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: FoodTypeGroupByArgs['orderBy'];
    } : {
        orderBy?: FoodTypeGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, FoodTypeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFoodTypeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: FoodTypeFieldRefs;
}
export interface Prisma__FoodTypeClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    restaurants<T extends Prisma.FoodType$restaurantsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FoodType$restaurantsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RestaurantFoodTypePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface FoodTypeFieldRefs {
    readonly id: Prisma.FieldRef<"FoodType", 'Int'>;
    readonly name: Prisma.FieldRef<"FoodType", 'String'>;
}
export type FoodTypeFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FoodTypeSelect<ExtArgs> | null;
    omit?: Prisma.FoodTypeOmit<ExtArgs> | null;
    include?: Prisma.FoodTypeInclude<ExtArgs> | null;
    where: Prisma.FoodTypeWhereUniqueInput;
};
export type FoodTypeFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FoodTypeSelect<ExtArgs> | null;
    omit?: Prisma.FoodTypeOmit<ExtArgs> | null;
    include?: Prisma.FoodTypeInclude<ExtArgs> | null;
    where: Prisma.FoodTypeWhereUniqueInput;
};
export type FoodTypeFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FoodTypeSelect<ExtArgs> | null;
    omit?: Prisma.FoodTypeOmit<ExtArgs> | null;
    include?: Prisma.FoodTypeInclude<ExtArgs> | null;
    where?: Prisma.FoodTypeWhereInput;
    orderBy?: Prisma.FoodTypeOrderByWithRelationInput | Prisma.FoodTypeOrderByWithRelationInput[];
    cursor?: Prisma.FoodTypeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FoodTypeScalarFieldEnum | Prisma.FoodTypeScalarFieldEnum[];
};
export type FoodTypeFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FoodTypeSelect<ExtArgs> | null;
    omit?: Prisma.FoodTypeOmit<ExtArgs> | null;
    include?: Prisma.FoodTypeInclude<ExtArgs> | null;
    where?: Prisma.FoodTypeWhereInput;
    orderBy?: Prisma.FoodTypeOrderByWithRelationInput | Prisma.FoodTypeOrderByWithRelationInput[];
    cursor?: Prisma.FoodTypeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FoodTypeScalarFieldEnum | Prisma.FoodTypeScalarFieldEnum[];
};
export type FoodTypeFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FoodTypeSelect<ExtArgs> | null;
    omit?: Prisma.FoodTypeOmit<ExtArgs> | null;
    include?: Prisma.FoodTypeInclude<ExtArgs> | null;
    where?: Prisma.FoodTypeWhereInput;
    orderBy?: Prisma.FoodTypeOrderByWithRelationInput | Prisma.FoodTypeOrderByWithRelationInput[];
    cursor?: Prisma.FoodTypeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FoodTypeScalarFieldEnum | Prisma.FoodTypeScalarFieldEnum[];
};
export type FoodTypeCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FoodTypeSelect<ExtArgs> | null;
    omit?: Prisma.FoodTypeOmit<ExtArgs> | null;
    include?: Prisma.FoodTypeInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FoodTypeCreateInput, Prisma.FoodTypeUncheckedCreateInput>;
};
export type FoodTypeCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.FoodTypeCreateManyInput | Prisma.FoodTypeCreateManyInput[];
    skipDuplicates?: boolean;
};
export type FoodTypeUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FoodTypeSelect<ExtArgs> | null;
    omit?: Prisma.FoodTypeOmit<ExtArgs> | null;
    include?: Prisma.FoodTypeInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FoodTypeUpdateInput, Prisma.FoodTypeUncheckedUpdateInput>;
    where: Prisma.FoodTypeWhereUniqueInput;
};
export type FoodTypeUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.FoodTypeUpdateManyMutationInput, Prisma.FoodTypeUncheckedUpdateManyInput>;
    where?: Prisma.FoodTypeWhereInput;
    limit?: number;
};
export type FoodTypeUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FoodTypeSelect<ExtArgs> | null;
    omit?: Prisma.FoodTypeOmit<ExtArgs> | null;
    include?: Prisma.FoodTypeInclude<ExtArgs> | null;
    where: Prisma.FoodTypeWhereUniqueInput;
    create: Prisma.XOR<Prisma.FoodTypeCreateInput, Prisma.FoodTypeUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.FoodTypeUpdateInput, Prisma.FoodTypeUncheckedUpdateInput>;
};
export type FoodTypeDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FoodTypeSelect<ExtArgs> | null;
    omit?: Prisma.FoodTypeOmit<ExtArgs> | null;
    include?: Prisma.FoodTypeInclude<ExtArgs> | null;
    where: Prisma.FoodTypeWhereUniqueInput;
};
export type FoodTypeDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FoodTypeWhereInput;
    limit?: number;
};
export type FoodType$restaurantsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FoodTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FoodTypeSelect<ExtArgs> | null;
    omit?: Prisma.FoodTypeOmit<ExtArgs> | null;
    include?: Prisma.FoodTypeInclude<ExtArgs> | null;
};
