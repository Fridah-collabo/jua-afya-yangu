import type { Prisma } from "@prisma/client";
import type { Disease } from "@prisma/client";
import { AppError } from "../utils/errors";
import { prisma } from "../utils/prisma";
import {
  AGE_GROUP_LABELS_SW,
  CATEGORY_LABELS_SW,
  GENDER_LABELS_SW,
  MESSAGES_SW,
} from "../utils/swahili";
import type { ListDiseasesQuery } from "../utils/validators";

const summarySelect = {
  id: true,
  slug: true,
  nameSw: true,
  nameEn: true,
  category: true,
  ageGroups: true,
  gender: true,
  severity: true,
} satisfies Prisma.DiseaseSelect;

export type DiseaseSummaryRow = Prisma.DiseaseGetPayload<{ select: typeof summarySelect }>;

export interface PaginatedDiseases {
  data: DiseaseSummaryRow[];
  meta: { page: number; pageSize: number; total: number; totalPages: number };
}

export async function listDiseases(query: ListDiseasesQuery): Promise<PaginatedDiseases> {
  const where: Prisma.DiseaseWhereInput = {};

  if (query.category) where.category = query.category;
  if (query.ageGroup) where.ageGroups = { has: query.ageGroup };
  // A MALE/FEMALE filter also includes conditions that affect everyone.
  if (query.gender && query.gender !== "ALL") where.gender = { in: [query.gender, "ALL"] };
  if (query.search) {
    where.OR = [
      { nameSw: { contains: query.search, mode: "insensitive" } },
      { nameEn: { contains: query.search, mode: "insensitive" } },
    ];
  }

  const [total, data] = await prisma.$transaction([
    prisma.disease.count({ where }),
    prisma.disease.findMany({
      where,
      select: summarySelect,
      orderBy: { nameSw: "asc" },
      skip: (query.page - 1) * query.pageSize,
      take: query.pageSize,
    }),
  ]);

  return {
    data,
    meta: {
      page: query.page,
      pageSize: query.pageSize,
      total,
      totalPages: Math.max(1, Math.ceil(total / query.pageSize)),
    },
  };
}

export async function getDiseaseBySlug(slug: string): Promise<Disease> {
  const disease = await prisma.disease.findUnique({ where: { slug } });
  if (!disease) throw new AppError(404, "DISEASE_NOT_FOUND", MESSAGES_SW.diseaseNotFound);
  return disease;
}

export function getFilterOptions() {
  return {
    categories: CATEGORY_LABELS_SW,
    ageGroups: AGE_GROUP_LABELS_SW,
    genders: GENDER_LABELS_SW,
  };
}
