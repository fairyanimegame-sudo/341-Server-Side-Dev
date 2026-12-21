import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateBookDto, QueryBooksDto, UpdateBookDto } from './schemas/book.schema.js';
export declare class BooksService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll({ category, page, limit }: QueryBooksDto): Promise<{
        data: {
            price: number;
            category: string;
            title: string;
            author: string;
            year: number;
            isbn: string | null;
            stock: number;
            id: number;
            createdAt: Date;
        }[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    }>;
    search(keyword: string): Promise<{
        price: number;
        category: string;
        title: string;
        author: string;
        year: number;
        isbn: string | null;
        stock: number;
        id: number;
        createdAt: Date;
    }[]>;
    findOne(id: number): Promise<{
        price: number;
        category: string;
        title: string;
        author: string;
        year: number;
        isbn: string | null;
        stock: number;
        id: number;
        createdAt: Date;
    }>;
    create(data: CreateBookDto): Promise<{
        price: number;
        category: string;
        title: string;
        author: string;
        year: number;
        isbn: string | null;
        stock: number;
        id: number;
        createdAt: Date;
    }>;
    update(id: number, data: UpdateBookDto): Promise<{
        price: number;
        category: string;
        title: string;
        author: string;
        year: number;
        isbn: string | null;
        stock: number;
        id: number;
        createdAt: Date;
    }>;
    remove(id: number): Promise<void>;
    private toResponse;
    private toHttpError;
}
