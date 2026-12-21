import { BooksService } from './books.service.js';
import { type BookIdDto, type CreateBookDto, type QueryBooksDto, type SearchBooksDto, type UpdateBookDto } from './schemas/book.schema.js';
export declare class BooksController {
    private readonly booksService;
    constructor(booksService: BooksService);
    findAll(query: QueryBooksDto): Promise<{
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
    search({ q }: SearchBooksDto): Promise<{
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
    }>;
    findOne({ id }: BookIdDto): Promise<{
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
    create(dto: CreateBookDto): Promise<{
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
    update({ id }: BookIdDto, dto: UpdateBookDto): Promise<{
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
    remove({ id }: BookIdDto): Promise<void>;
}
