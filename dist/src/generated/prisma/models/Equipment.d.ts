import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type EquipmentModel = runtime.Types.Result.DefaultSelection<Prisma.$EquipmentPayload>;
export type AggregateEquipment = {
    _count: EquipmentCountAggregateOutputType | null;
    _avg: EquipmentAvgAggregateOutputType | null;
    _sum: EquipmentSumAggregateOutputType | null;
    _min: EquipmentMinAggregateOutputType | null;
    _max: EquipmentMaxAggregateOutputType | null;
};
export type EquipmentAvgAggregateOutputType = {
    id: number | null;
    pricePerDay: runtime.Decimal | null;
    stock: number | null;
};
export type EquipmentSumAggregateOutputType = {
    id: number | null;
    pricePerDay: runtime.Decimal | null;
    stock: number | null;
};
export type EquipmentMinAggregateOutputType = {
    id: number | null;
    name: string | null;
    category: string | null;
    pricePerDay: runtime.Decimal | null;
    stock: number | null;
    createdAt: Date | null;
};
export type EquipmentMaxAggregateOutputType = {
    id: number | null;
    name: string | null;
    category: string | null;
    pricePerDay: runtime.Decimal | null;
    stock: number | null;
    createdAt: Date | null;
};
export type EquipmentCountAggregateOutputType = {
    id: number;
    name: number;
    category: number;
    pricePerDay: number;
    stock: number;
    createdAt: number;
    _all: number;
};
export type EquipmentAvgAggregateInputType = {
    id?: true;
    pricePerDay?: true;
    stock?: true;
};
export type EquipmentSumAggregateInputType = {
    id?: true;
    pricePerDay?: true;
    stock?: true;
};
export type EquipmentMinAggregateInputType = {
    id?: true;
    name?: true;
    category?: true;
    pricePerDay?: true;
    stock?: true;
    createdAt?: true;
};
export type EquipmentMaxAggregateInputType = {
    id?: true;
    name?: true;
    category?: true;
    pricePerDay?: true;
    stock?: true;
    createdAt?: true;
};
export type EquipmentCountAggregateInputType = {
    id?: true;
    name?: true;
    category?: true;
    pricePerDay?: true;
    stock?: true;
    createdAt?: true;
    _all?: true;
};
export type EquipmentAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EquipmentWhereInput;
    orderBy?: Prisma.EquipmentOrderByWithRelationInput | Prisma.EquipmentOrderByWithRelationInput[];
    cursor?: Prisma.EquipmentWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | EquipmentCountAggregateInputType;
    _avg?: EquipmentAvgAggregateInputType;
    _sum?: EquipmentSumAggregateInputType;
    _min?: EquipmentMinAggregateInputType;
    _max?: EquipmentMaxAggregateInputType;
};
export type GetEquipmentAggregateType<T extends EquipmentAggregateArgs> = {
    [P in keyof T & keyof AggregateEquipment]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateEquipment[P]> : Prisma.GetScalarType<T[P], AggregateEquipment[P]>;
};
export type EquipmentGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EquipmentWhereInput;
    orderBy?: Prisma.EquipmentOrderByWithAggregationInput | Prisma.EquipmentOrderByWithAggregationInput[];
    by: Prisma.EquipmentScalarFieldEnum[] | Prisma.EquipmentScalarFieldEnum;
    having?: Prisma.EquipmentScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: EquipmentCountAggregateInputType | true;
    _avg?: EquipmentAvgAggregateInputType;
    _sum?: EquipmentSumAggregateInputType;
    _min?: EquipmentMinAggregateInputType;
    _max?: EquipmentMaxAggregateInputType;
};
export type EquipmentGroupByOutputType = {
    id: number;
    name: string;
    category: string;
    pricePerDay: runtime.Decimal;
    stock: number;
    createdAt: Date;
    _count: EquipmentCountAggregateOutputType | null;
    _avg: EquipmentAvgAggregateOutputType | null;
    _sum: EquipmentSumAggregateOutputType | null;
    _min: EquipmentMinAggregateOutputType | null;
    _max: EquipmentMaxAggregateOutputType | null;
};
export type GetEquipmentGroupByPayload<T extends EquipmentGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<EquipmentGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof EquipmentGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], EquipmentGroupByOutputType[P]> : Prisma.GetScalarType<T[P], EquipmentGroupByOutputType[P]>;
}>>;
export type EquipmentWhereInput = {
    AND?: Prisma.EquipmentWhereInput | Prisma.EquipmentWhereInput[];
    OR?: Prisma.EquipmentWhereInput[];
    NOT?: Prisma.EquipmentWhereInput | Prisma.EquipmentWhereInput[];
    id?: Prisma.IntFilter<"Equipment"> | number;
    name?: Prisma.StringFilter<"Equipment"> | string;
    category?: Prisma.StringFilter<"Equipment"> | string;
    pricePerDay?: Prisma.DecimalFilter<"Equipment"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    stock?: Prisma.IntFilter<"Equipment"> | number;
    createdAt?: Prisma.DateTimeFilter<"Equipment"> | Date | string;
};
export type EquipmentOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    pricePerDay?: Prisma.SortOrder;
    stock?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _relevance?: Prisma.EquipmentOrderByRelevanceInput;
};
export type EquipmentWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.EquipmentWhereInput | Prisma.EquipmentWhereInput[];
    OR?: Prisma.EquipmentWhereInput[];
    NOT?: Prisma.EquipmentWhereInput | Prisma.EquipmentWhereInput[];
    name?: Prisma.StringFilter<"Equipment"> | string;
    category?: Prisma.StringFilter<"Equipment"> | string;
    pricePerDay?: Prisma.DecimalFilter<"Equipment"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    stock?: Prisma.IntFilter<"Equipment"> | number;
    createdAt?: Prisma.DateTimeFilter<"Equipment"> | Date | string;
}, "id">;
export type EquipmentOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    pricePerDay?: Prisma.SortOrder;
    stock?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.EquipmentCountOrderByAggregateInput;
    _avg?: Prisma.EquipmentAvgOrderByAggregateInput;
    _max?: Prisma.EquipmentMaxOrderByAggregateInput;
    _min?: Prisma.EquipmentMinOrderByAggregateInput;
    _sum?: Prisma.EquipmentSumOrderByAggregateInput;
};
export type EquipmentScalarWhereWithAggregatesInput = {
    AND?: Prisma.EquipmentScalarWhereWithAggregatesInput | Prisma.EquipmentScalarWhereWithAggregatesInput[];
    OR?: Prisma.EquipmentScalarWhereWithAggregatesInput[];
    NOT?: Prisma.EquipmentScalarWhereWithAggregatesInput | Prisma.EquipmentScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Equipment"> | number;
    name?: Prisma.StringWithAggregatesFilter<"Equipment"> | string;
    category?: Prisma.StringWithAggregatesFilter<"Equipment"> | string;
    pricePerDay?: Prisma.DecimalWithAggregatesFilter<"Equipment"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    stock?: Prisma.IntWithAggregatesFilter<"Equipment"> | number;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Equipment"> | Date | string;
};
export type EquipmentCreateInput = {
    name: string;
    category: string;
    pricePerDay: runtime.Decimal | runtime.DecimalJsLike | number | string;
    stock: number;
    createdAt?: Date | string;
};
export type EquipmentUncheckedCreateInput = {
    id?: number;
    name: string;
    category: string;
    pricePerDay: runtime.Decimal | runtime.DecimalJsLike | number | string;
    stock: number;
    createdAt?: Date | string;
};
export type EquipmentUpdateInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    pricePerDay?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    stock?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EquipmentUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    pricePerDay?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    stock?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EquipmentCreateManyInput = {
    id?: number;
    name: string;
    category: string;
    pricePerDay: runtime.Decimal | runtime.DecimalJsLike | number | string;
    stock: number;
    createdAt?: Date | string;
};
export type EquipmentUpdateManyMutationInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    pricePerDay?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    stock?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EquipmentUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    pricePerDay?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    stock?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EquipmentOrderByRelevanceInput = {
    fields: Prisma.EquipmentOrderByRelevanceFieldEnum | Prisma.EquipmentOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type EquipmentCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    pricePerDay?: Prisma.SortOrder;
    stock?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type EquipmentAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    pricePerDay?: Prisma.SortOrder;
    stock?: Prisma.SortOrder;
};
export type EquipmentMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    pricePerDay?: Prisma.SortOrder;
    stock?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type EquipmentMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    pricePerDay?: Prisma.SortOrder;
    stock?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type EquipmentSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    pricePerDay?: Prisma.SortOrder;
    stock?: Prisma.SortOrder;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type DecimalFieldUpdateOperationsInput = {
    set?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    increment?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    decrement?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    multiply?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    divide?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type EquipmentSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    category?: boolean;
    pricePerDay?: boolean;
    stock?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["equipment"]>;
export type EquipmentSelectScalar = {
    id?: boolean;
    name?: boolean;
    category?: boolean;
    pricePerDay?: boolean;
    stock?: boolean;
    createdAt?: boolean;
};
export type EquipmentOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "category" | "pricePerDay" | "stock" | "createdAt", ExtArgs["result"]["equipment"]>;
export type $EquipmentPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Equipment";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        name: string;
        category: string;
        pricePerDay: runtime.Decimal;
        stock: number;
        createdAt: Date;
    }, ExtArgs["result"]["equipment"]>;
    composites: {};
};
export type EquipmentGetPayload<S extends boolean | null | undefined | EquipmentDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$EquipmentPayload, S>;
export type EquipmentCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<EquipmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: EquipmentCountAggregateInputType | true;
};
export interface EquipmentDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Equipment'];
        meta: {
            name: 'Equipment';
        };
    };
    findUnique<T extends EquipmentFindUniqueArgs>(args: Prisma.SelectSubset<T, EquipmentFindUniqueArgs<ExtArgs>>): Prisma.Prisma__EquipmentClient<runtime.Types.Result.GetResult<Prisma.$EquipmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends EquipmentFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, EquipmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__EquipmentClient<runtime.Types.Result.GetResult<Prisma.$EquipmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends EquipmentFindFirstArgs>(args?: Prisma.SelectSubset<T, EquipmentFindFirstArgs<ExtArgs>>): Prisma.Prisma__EquipmentClient<runtime.Types.Result.GetResult<Prisma.$EquipmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends EquipmentFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, EquipmentFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__EquipmentClient<runtime.Types.Result.GetResult<Prisma.$EquipmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends EquipmentFindManyArgs>(args?: Prisma.SelectSubset<T, EquipmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EquipmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends EquipmentCreateArgs>(args: Prisma.SelectSubset<T, EquipmentCreateArgs<ExtArgs>>): Prisma.Prisma__EquipmentClient<runtime.Types.Result.GetResult<Prisma.$EquipmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends EquipmentCreateManyArgs>(args?: Prisma.SelectSubset<T, EquipmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends EquipmentDeleteArgs>(args: Prisma.SelectSubset<T, EquipmentDeleteArgs<ExtArgs>>): Prisma.Prisma__EquipmentClient<runtime.Types.Result.GetResult<Prisma.$EquipmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends EquipmentUpdateArgs>(args: Prisma.SelectSubset<T, EquipmentUpdateArgs<ExtArgs>>): Prisma.Prisma__EquipmentClient<runtime.Types.Result.GetResult<Prisma.$EquipmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends EquipmentDeleteManyArgs>(args?: Prisma.SelectSubset<T, EquipmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends EquipmentUpdateManyArgs>(args: Prisma.SelectSubset<T, EquipmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends EquipmentUpsertArgs>(args: Prisma.SelectSubset<T, EquipmentUpsertArgs<ExtArgs>>): Prisma.Prisma__EquipmentClient<runtime.Types.Result.GetResult<Prisma.$EquipmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends EquipmentCountArgs>(args?: Prisma.Subset<T, EquipmentCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], EquipmentCountAggregateOutputType> : number>;
    aggregate<T extends EquipmentAggregateArgs>(args: Prisma.Subset<T, EquipmentAggregateArgs>): Prisma.PrismaPromise<GetEquipmentAggregateType<T>>;
    groupBy<T extends EquipmentGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: EquipmentGroupByArgs['orderBy'];
    } : {
        orderBy?: EquipmentGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, EquipmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEquipmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: EquipmentFieldRefs;
}
export interface Prisma__EquipmentClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface EquipmentFieldRefs {
    readonly id: Prisma.FieldRef<"Equipment", 'Int'>;
    readonly name: Prisma.FieldRef<"Equipment", 'String'>;
    readonly category: Prisma.FieldRef<"Equipment", 'String'>;
    readonly pricePerDay: Prisma.FieldRef<"Equipment", 'Decimal'>;
    readonly stock: Prisma.FieldRef<"Equipment", 'Int'>;
    readonly createdAt: Prisma.FieldRef<"Equipment", 'DateTime'>;
}
export type EquipmentFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EquipmentSelect<ExtArgs> | null;
    omit?: Prisma.EquipmentOmit<ExtArgs> | null;
    where: Prisma.EquipmentWhereUniqueInput;
};
export type EquipmentFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EquipmentSelect<ExtArgs> | null;
    omit?: Prisma.EquipmentOmit<ExtArgs> | null;
    where: Prisma.EquipmentWhereUniqueInput;
};
export type EquipmentFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EquipmentSelect<ExtArgs> | null;
    omit?: Prisma.EquipmentOmit<ExtArgs> | null;
    where?: Prisma.EquipmentWhereInput;
    orderBy?: Prisma.EquipmentOrderByWithRelationInput | Prisma.EquipmentOrderByWithRelationInput[];
    cursor?: Prisma.EquipmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EquipmentScalarFieldEnum | Prisma.EquipmentScalarFieldEnum[];
};
export type EquipmentFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EquipmentSelect<ExtArgs> | null;
    omit?: Prisma.EquipmentOmit<ExtArgs> | null;
    where?: Prisma.EquipmentWhereInput;
    orderBy?: Prisma.EquipmentOrderByWithRelationInput | Prisma.EquipmentOrderByWithRelationInput[];
    cursor?: Prisma.EquipmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EquipmentScalarFieldEnum | Prisma.EquipmentScalarFieldEnum[];
};
export type EquipmentFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EquipmentSelect<ExtArgs> | null;
    omit?: Prisma.EquipmentOmit<ExtArgs> | null;
    where?: Prisma.EquipmentWhereInput;
    orderBy?: Prisma.EquipmentOrderByWithRelationInput | Prisma.EquipmentOrderByWithRelationInput[];
    cursor?: Prisma.EquipmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EquipmentScalarFieldEnum | Prisma.EquipmentScalarFieldEnum[];
};
export type EquipmentCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EquipmentSelect<ExtArgs> | null;
    omit?: Prisma.EquipmentOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EquipmentCreateInput, Prisma.EquipmentUncheckedCreateInput>;
};
export type EquipmentCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.EquipmentCreateManyInput | Prisma.EquipmentCreateManyInput[];
    skipDuplicates?: boolean;
};
export type EquipmentUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EquipmentSelect<ExtArgs> | null;
    omit?: Prisma.EquipmentOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EquipmentUpdateInput, Prisma.EquipmentUncheckedUpdateInput>;
    where: Prisma.EquipmentWhereUniqueInput;
};
export type EquipmentUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.EquipmentUpdateManyMutationInput, Prisma.EquipmentUncheckedUpdateManyInput>;
    where?: Prisma.EquipmentWhereInput;
    limit?: number;
};
export type EquipmentUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EquipmentSelect<ExtArgs> | null;
    omit?: Prisma.EquipmentOmit<ExtArgs> | null;
    where: Prisma.EquipmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.EquipmentCreateInput, Prisma.EquipmentUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.EquipmentUpdateInput, Prisma.EquipmentUncheckedUpdateInput>;
};
export type EquipmentDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EquipmentSelect<ExtArgs> | null;
    omit?: Prisma.EquipmentOmit<ExtArgs> | null;
    where: Prisma.EquipmentWhereUniqueInput;
};
export type EquipmentDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EquipmentWhereInput;
    limit?: number;
};
export type EquipmentDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EquipmentSelect<ExtArgs> | null;
    omit?: Prisma.EquipmentOmit<ExtArgs> | null;
};
