// DRAFT seed: idempotent upsert of all 210 conditions. Place next to seed.ts and call it from there.
import { PrismaClient } from '@prisma/client';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const prisma = new PrismaClient();

export async function seedConditions() {
  const rows = JSON.parse(readFileSync(join(__dirname, 'data', 'diseases.json'), 'utf8'));
  for (const r of rows) {
    const { no, ...rest } = r;
    await prisma.condition.upsert({ where: { no }, update: rest, create: { no, ...rest } });
  }
  console.log(`Seeded ${rows.length} conditions`);
}

if (require.main === module) {
  seedConditions().finally(() => prisma.$disconnect());
}
