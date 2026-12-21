import * as runtime from "@prisma/client/runtime/index-browser";
export const Decimal = runtime.Decimal;
export const NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
export const DbNull = runtime.DbNull;
export const JsonNull = runtime.JsonNull;
export const AnyNull = runtime.AnyNull;
export const ModelName = {
    Book: 'Book'
};
export const TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
export const BookScalarFieldEnum = {
    id: 'id',
    title: 'title',
    author: 'author',
    category: 'category',
    price: 'price',
    year: 'year',
    isbn: 'isbn',
    stock: 'stock',
    createdAt: 'createdAt'
};
export const SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
export const NullsOrder = {
    first: 'first',
    last: 'last'
};
export const BookOrderByRelevanceFieldEnum = {
    title: 'title',
    author: 'author',
    category: 'category',
    isbn: 'isbn'
};
//# sourceMappingURL=prismaNamespaceBrowser.js.map