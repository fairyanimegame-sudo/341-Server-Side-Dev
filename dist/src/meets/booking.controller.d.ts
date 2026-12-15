import { BookingService } from './booking.service.js';
import { type CreateBookingDto, type QueryBookingsDto, type SearchBookingsDto, type UpdateBookingDto } from './schemas/booking.schema.js';
export declare class BookingController {
    private readonly bookingService;
    constructor(bookingService: BookingService);
    findAll(query: QueryBookingsDto): {
        data: import("./booking.data.js").Booking[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(query: SearchBookingsDto): {
        data: import("./booking.data.js").Booking[];
    };
    findOne(id: number): import("./booking.data.js").Booking;
    create(dto: CreateBookingDto): import("./booking.data.js").Booking;
    update(id: number, dto: UpdateBookingDto): import("./booking.data.js").Booking;
    remove(id: number): void;
}
