import { Booking, CreateBookingInput, UpdateBookingInput } from './booking.data.js';
import type { QueryBookingsDto } from './schemas/booking.schema.js';
export declare class BookingService {
    private items;
    private nextId;
    findAll({ room, date, page, limit }: QueryBookingsDto): {
        data: Booking[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(keyword: string): Booking[];
    findOne(id: number): Booking;
    create(input: CreateBookingInput): Booking;
    update(id: number, changes: UpdateBookingInput): Booking;
    remove(id: number): void;
}
