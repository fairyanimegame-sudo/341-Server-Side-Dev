import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models.js';
export type * from './prismaNamespace.js';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: import("@prisma/client-runtime-utils").DbNullClass;
export declare const JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
export declare const AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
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
