import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Booking, bookings, CreateBookingInput, UpdateBookingInput } from './booking.data.js';
import type { QueryBookingsDto } from './schemas/booking.schema.js';

@Injectable()
export class BookingService {
  private items: Booking[] = bookings.map((b) => ({ ...b }));
  private nextId = 11;

  findAll({ room, date, page, limit }: QueryBookingsDto) {
    const filtered = this.items.filter(
      (b) => (room === undefined || b.room === room) && (date === undefined || b.date === date),
    );
    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: { page, limit, total: filtered.length, totalPages: Math.ceil(filtered.length / limit) },
    };
  }

  search(keyword: string): Booking[] {
    const k = keyword.toLowerCase();
    return this.items.filter((b) => b.bookedBy.toLowerCase().includes(k));
  }

  findOne(id: number): Booking {
    const booking = this.items.find((b) => b.id === id);
    if (!booking) {
      throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    }
    return booking;
  }

  create(input: CreateBookingInput): Booking {
    const booking: Booking = { id: this.nextId++, ...input };
    this.items.push(booking);
    return booking;
  }

  update(id: number, changes: UpdateBookingInput): Booking {
    const booking = this.findOne(id);
    const merged = { ...booking, ...changes };

    if (merged.startHour + merged.hours > 20) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors: [{ field: 'hours', message: 'เวลาสิ้นสุดต้องไม่เกิน 20 นาฬิกา' }],
      });
    }

    Object.assign(booking, changes);
    return booking;
  }

  remove(id: number): void {
    const booking = this.findOne(id);
    this.items.splice(this.items.indexOf(booking), 1);
  }
}
