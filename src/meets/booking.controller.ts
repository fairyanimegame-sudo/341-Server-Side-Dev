import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { BookingService } from './booking.service.js';
import {
  CreateBookingSchema,
  QueryBookingsSchema,
  SearchBookingsSchema,
  UpdateBookingSchema,
  type CreateBookingDto,
  type QueryBookingsDto,
  type SearchBookingsDto,
  type UpdateBookingDto,
} from './schemas/booking.schema.js';

@Controller({ path: 'bookings', version: '1' })
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @Get()
  findAll(@Query(new ZodValidationPipe(QueryBookingsSchema)) query: QueryBookingsDto) {
    return this.bookingService.findAll(query);
  }

  @Get('search') // ต้องอยู่เหนือ :id
  search(@Query(new ZodValidationPipe(SearchBookingsSchema)) query: SearchBookingsDto) {
    return { data: this.bookingService.search(query.q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingService.findOne(id);
  }

  @Post()
  create(@Body(new ZodValidationPipe(CreateBookingSchema)) dto: CreateBookingDto) {
    return this.bookingService.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateBookingSchema)) dto: UpdateBookingDto,
  ) {
    return this.bookingService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.bookingService.remove(id);
  }
}
