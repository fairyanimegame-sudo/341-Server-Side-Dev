var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Controller, Get, Param, Query } from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { RestaurantsService } from './restaurants.service.js';
import { QueryRestaurantSchema, RestaurantIdParamSchema, } from './restaurant.schema.js';
let RestaurantsController = class RestaurantsController {
    restaurantsService;
    constructor(restaurantsService) {
        this.restaurantsService = restaurantsService;
    }
    findAll(query) {
        return this.restaurantsService.findAll(query);
    }
    findOne({ id }) {
        return this.restaurantsService.findOne(id);
    }
};
__decorate([
    Get(),
    __param(0, Query(new ZodValidationPipe(QueryRestaurantSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], RestaurantsController.prototype, "findAll", null);
__decorate([
    Get(':id'),
    __param(0, Param(new ZodValidationPipe(RestaurantIdParamSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], RestaurantsController.prototype, "findOne", null);
RestaurantsController = __decorate([
    Controller({ path: 'restaurants', version: '1' }),
    __metadata("design:paramtypes", [RestaurantsService])
], RestaurantsController);
export { RestaurantsController };
//# sourceMappingURL=restaurants.controller.js.map