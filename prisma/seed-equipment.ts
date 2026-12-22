import 'dotenv/config';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { equipments } from '../src/equipments/equipment.data.js';

const url = process.env.DATABASE_URL;
if (!url) throw new Error('ต้องกำหนด DATABASE_URL');
const prisma = new PrismaClient({ adapter: new PrismaMariaDb(url) });

try {
  await prisma.$transaction(
    equipments.map(({ id, name, category, pricePerDay, stock }) =>
      prisma.equipment.upsert({
        where: { id },
        create: { id, name, category, pricePerDay, stock },
        update: {},
      }),
    ),
  );
  console.log('ข้อมูลตั้งต้นพร้อมแล้ว', equipments.length, 'รายการ');
} finally {
  await prisma.$disconnect();
}
