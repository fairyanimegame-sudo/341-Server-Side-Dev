import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Menu, menus, MenuCategory } from './menus.data.js';
import { QueryMenusDto } from './schemas/menu.schema.js';

@Injectable()
export class MenusService {
    private items: Menu[] = [...menus];
    private nextId = 11;

    findAll({ category, shop, maxPrice, page, limit }: QueryMenusDto) {
        const filtered = this.items.filter((m) =>
            (category === undefined || m.category === category) &&
            (shop === undefined || m.shop === shop) &&
            (maxPrice === undefined || m.price <= maxPrice),
        );
        const start = (page - 1) * limit;
        return {
            data: filtered.slice(start, start + limit),
            meta: { page, limit, total: filtered.length, totalPages: Math.ceil(filtered.length / limit) },
        };
    }

    search(q: string) {
        const k = q.toLowerCase();
        return this.items.filter((m) => {
            const text = `${m.name} ${m.shop}`.toLowerCase();
            return text.includes(k);
        });
    }

    findOne(id: number): Menu {
        const menu = this.items.find((m) => m.id === id);
        if (!menu) {
            throw new NotFoundException(`Menu with id ${id} not found`);
        }
        return menu;
    }

    create(input: Omit<Menu, 'id'>): Menu {
        const menu: Menu = {
            id: this.nextId++,
            ...input
        };
        this.items.push(menu);
        return menu;
    }

    update(id: number, changes: Partial<Omit<Menu, 'id'>>): Menu {
        const menu = this.findOne(id);
        const merged = { ...menu, ...changes };

        if (merged.spicyLevel !== 0 && (merged.category === 'drink' || merged.category === 'dessert')) {
            throw new BadRequestException({
                statusCode: 400,
                message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
                errors: [{ field: 'spicyLevel', message: 'drink และ dessert ต้องมี spicyLevel เป็น 0' }],
            });
        }
        Object.assign(menu, changes);
        return menu;
    }

    remove(id: number): void {
        const menu = this.findOne(id);
        this.items.splice(this.items.indexOf(menu), 1);
    }
}