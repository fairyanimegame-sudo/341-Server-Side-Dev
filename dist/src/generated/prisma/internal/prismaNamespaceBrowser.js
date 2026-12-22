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
    Equipment: 'Equipment',
    Menu: 'Menu',
    Booking: 'Booking',
    Book: 'Book',
    Region: 'Region',
    Province: 'Province',
    District: 'District',
    Restaurant: 'Restaurant',
    FoodType: 'FoodType',
    RestaurantFoodType: 'RestaurantFoodType',
    MichelinAward: 'MichelinAward'
};
export const TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
export const EquipmentScalarFieldEnum = {
    id: 'id',
    name: 'name',
    category: 'category',
    pricePerDay: 'pricePerDay',
    stock: 'stock',
    createdAt: 'createdAt'
};
export const MenuScalarFieldEnum = {
    id: 'id',
    name: 'name',
    sku: 'sku',
    category: 'category',
    price: 'price',
    spicyLevel: 'spicyLevel'
};
export const BookingScalarFieldEnum = {
    id: 'id',
    room: 'room',
    bookingCode: 'bookingCode',
    bookedBy: 'bookedBy',
    startHour: 'startHour',
    hours: 'hours'
};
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
export const RegionScalarFieldEnum = {
    id: 'id',
    name: 'name'
};
export const ProvinceScalarFieldEnum = {
    id: 'id',
    name: 'name',
    regionId: 'regionId'
};
export const DistrictScalarFieldEnum = {
    id: 'id',
    name: 'name',
    provinceId: 'provinceId'
};
export const RestaurantScalarFieldEnum = {
    id: 'id',
    tatPlaceId: 'tatPlaceId',
    nameTh: 'nameTh',
    nameEn: 'nameEn',
    address: 'address',
    postcode: 'postcode',
    latitude: 'latitude',
    longitude: 'longitude',
    phone: 'phone',
    email: 'email',
    website: 'website',
    facebook: 'facebook',
    highlight: 'highlight',
    recommendFood: 'recommendFood',
    openingNote: 'openingNote',
    acceptsCredit: 'acceptsCredit',
    acceptsCash: 'acceptsCash',
    districtId: 'districtId',
    createdAt: 'createdAt'
};
export const FoodTypeScalarFieldEnum = {
    id: 'id',
    name: 'name'
};
export const RestaurantFoodTypeScalarFieldEnum = {
    restaurantId: 'restaurantId',
    foodTypeId: 'foodTypeId'
};
export const MichelinAwardScalarFieldEnum = {
    id: 'id',
    restaurantId: 'restaurantId',
    year: 'year',
    level: 'level'
};
export const SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
export const EquipmentOrderByRelevanceFieldEnum = {
    name: 'name',
    category: 'category'
};
export const MenuOrderByRelevanceFieldEnum = {
    name: 'name',
    sku: 'sku',
    category: 'category'
};
export const BookingOrderByRelevanceFieldEnum = {
    room: 'room',
    bookingCode: 'bookingCode',
    bookedBy: 'bookedBy'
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
export const RegionOrderByRelevanceFieldEnum = {
    name: 'name'
};
export const ProvinceOrderByRelevanceFieldEnum = {
    name: 'name'
};
export const DistrictOrderByRelevanceFieldEnum = {
    name: 'name'
};
export const RestaurantOrderByRelevanceFieldEnum = {
    tatPlaceId: 'tatPlaceId',
    nameTh: 'nameTh',
    nameEn: 'nameEn',
    address: 'address',
    postcode: 'postcode',
    phone: 'phone',
    email: 'email',
    website: 'website',
    facebook: 'facebook',
    highlight: 'highlight',
    recommendFood: 'recommendFood',
    openingNote: 'openingNote'
};
export const FoodTypeOrderByRelevanceFieldEnum = {
    name: 'name'
};
export const MichelinAwardOrderByRelevanceFieldEnum = {
    level: 'level'
};
//# sourceMappingURL=prismaNamespaceBrowser.js.map