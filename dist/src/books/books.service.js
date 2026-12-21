var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, ConflictException, Injectable, NotFoundException, } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
let BooksService = class BooksService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll({ category, page, limit }) {
        const where = category ? { category } : {};
        return this.prisma.$transaction(async (tx) => {
            const total = await tx.book.count({ where });
            const totalPages = Math.ceil(total / limit);
            const data = page > totalPages
                ? []
                : await tx.book.findMany({
                    where,
                    skip: (page - 1) * limit,
                    take: limit,
                    orderBy: { id: 'asc' },
                });
            return {
                data: data.map((book) => this.toResponse(book)),
                meta: { page, limit, total, totalPages },
            };
        });
    }
    async search(keyword) {
        const needle = keyword.toLowerCase();
        const rows = await this.prisma.$queryRaw `
      SELECT id, title, author, category, price, year, isbn, stock, createdAt
      FROM books
      WHERE LOCATE(
        CAST(${needle} AS BINARY),
        CAST(LOWER(CONCAT(title, ' ', author)) AS BINARY)
      ) > 0
      ORDER BY id ASC
    `;
        return rows.map((book) => this.toResponse(book));
    }
    async findOne(id) {
        const book = await this.prisma.book.findUnique({ where: { id } });
        if (!book)
            throw new NotFoundException(`ไม่พบหนังสือรหัส ${id}`);
        return this.toResponse(book);
    }
    async create(data) {
        try {
            const book = await this.prisma.book.create({ data });
            return this.toResponse(book);
        }
        catch (error) {
            throw this.toHttpError(error);
        }
    }
    async update(id, data) {
        try {
            const book = await this.prisma.book.update({ where: { id }, data });
            return this.toResponse(book);
        }
        catch (error) {
            throw this.toHttpError(error, id);
        }
    }
    async remove(id) {
        try {
            await this.prisma.book.delete({ where: { id } });
        }
        catch (error) {
            throw this.toHttpError(error, id);
        }
    }
    toResponse(book) {
        return { ...book, price: book.price.toNumber() };
    }
    toHttpError(error, id) {
        if (!(error instanceof Prisma.PrismaClientKnownRequestError)) {
            return error;
        }
        if (error.code === 'P2025' && id !== undefined) {
            return new NotFoundException(`ไม่พบหนังสือรหัส ${id}`);
        }
        if (error.code === 'P2002') {
            return new ConflictException({
                statusCode: 409,
                message: 'ข้อมูลซ้ำกับรายการที่มีอยู่แล้ว',
                errors: [{ field: 'isbn', message: 'ISBN นี้ถูกใช้ไปแล้ว' }],
            });
        }
        if (error.code === 'P2000') {
            const details = error.meta?.driverAdapterError;
            const column = details?.cause?.column ?? error.meta?.column_name;
            return new BadRequestException({
                statusCode: 400,
                message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
                errors: [
                    {
                        field: typeof column === 'string' ? column : 'body',
                        message: 'ข้อความยาวเกินขนาดที่ฐานข้อมูลรับได้',
                    },
                ],
            });
        }
        return error;
    }
};
BooksService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], BooksService);
export { BooksService };
//# sourceMappingURL=books.service.js.map