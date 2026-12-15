var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { bookings } from './booking.data.js';
let BookingService = class BookingService {
    items = bookings.map((b) => ({ ...b }));
    nextId = 11;
    findAll({ room, date, page, limit }) {
        const filtered = this.items.filter((b) => (room === undefined || b.room === room) && (date === undefined || b.date === date));
        const start = (page - 1) * limit;
        return {
            data: filtered.slice(start, start + limit),
            meta: { page, limit, total: filtered.length, totalPages: Math.ceil(filtered.length / limit) },
        };
    }
    search(keyword) {
        const k = keyword.toLowerCase();
        return this.items.filter((b) => b.bookedBy.toLowerCase().includes(k));
    }
    findOne(id) {
        const booking = this.items.find((b) => b.id === id);
        if (!booking) {
            throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
        }
        return booking;
    }
    create(input) {
        const booking = { id: this.nextId++, ...input };
        this.items.push(booking);
        return booking;
    }
    update(id, changes) {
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
    remove(id) {
        const booking = this.findOne(id);
        this.items.splice(this.items.indexOf(booking), 1);
    }
};
BookingService = __decorate([
    Injectable()
], BookingService);
export { BookingService };
//# sourceMappingURL=booking.service.js.map