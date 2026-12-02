// DRAFT route: GET /api/conditions?group=&age=&sex=&county=&zone=&category=&urgent=&search=&page=&limit=
import { Router } from 'express';
import { z } from 'zod';
import { PrismaClient, Prisma } from '@prisma/client';

const prisma = new PrismaClient();
export const conditionsRouter = Router();

const q = z.object({
  group: z.enum(['COMMUNICABLE','NCD','HIV','CANCER_PATIENTS','UNDER_FIVE','PREGNANCY']).optional(),
  age: z.enum(['NB','U5','SCH','TEEN','AD','EL']).optional(),
  sex: z.enum(['F','M']).optional(),
  county: z.string().min(2).max(40).optional(),
  zone: z.string().min(2).max(30).optional(),
  category: z.string().min(2).max(20).optional(),
  urgent: z.enum(['true','false']).optional(),
  search: z.string().trim().min(2).max(60).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
});

conditionsRouter.get('/', async (req, res) => {
  const p = q.safeParse(req.query);
  if (!p.success) return res.status(400).json({ error: { code: 'VALIDATION_ERROR', message: 'Vigezo si sahihi', details: p.error.flatten() } });
  const { group, age, sex, county, zone, category, urgent, search, page, limit } = p.data;

  const where: Prisma.ConditionWhereInput = {
    ...(group && { group }),
    ...(category && { category }),
    ...(urgent && { urgent: urgent === 'true' }),
    ...(age && { OR: [{ ages: { has: age } }, { ages: { has: 'ALL' } }] }),
    ...(sex && { sex: { in: ['ALL', sex] } }),
    ...(county && { counties: { has: county } }),
    ...(zone && { OR: [{ zones: { has: zone } }, { zones: { has: 'ALL' } }] }),
    ...(search && { OR: [
      { nameEn: { contains: search, mode: 'insensitive' } },
      { nameSw: { contains: search, mode: 'insensitive' } },
      { aboutSw: { contains: search, mode: 'insensitive' } },
    ] }),
  };
  const [total, items] = await Promise.all([
    prisma.condition.count({ where }),
    prisma.condition.findMany({ where, orderBy: { no: 'asc' }, skip: (page - 1) * limit, take: limit }),
  ]);
  res.json({ total, page, limit, items });
});

conditionsRouter.get('/:slug', async (req, res) => {
  const item = await prisma.condition.findUnique({ where: { slug: req.params.slug } });
  if (!item) return res.status(404).json({ error: { code: 'CONDITION_NOT_FOUND', message: 'Ugonjwa huu haupatikani' } });
  res.json(item);
});
