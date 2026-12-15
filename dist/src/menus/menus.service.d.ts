import { Menu } from './menus.data.js';
import { QueryMenusDto } from './schemas/menu.schema.js';
export declare class MenusService {
    private items;
    private nextId;
    findAll({ category, shop, maxPrice, page, limit }: QueryMenusDto): {
        data: Menu[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(q: string): Menu[];
    findOne(id: number): Menu;
    create(input: Omit<Menu, 'id'>): Menu;
    update(id: number, changes: Partial<Omit<Menu, 'id'>>): Menu;
    remove(id: number): void;
}
