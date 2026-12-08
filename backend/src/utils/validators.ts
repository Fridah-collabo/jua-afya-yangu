import type { NextFunction, Request, RequestHandler, Response } from "express";
import { z, type ZodTypeAny } from "zod";
import { AppError } from "./errors";

export type ValidationSource = "body" | "query" | "params";

/**
 * Validates req[source] against a zod schema. On success the parsed (coerced,
 * defaulted) value replaces the original so controllers see clean data.
 */
export function validate(schema: ZodTypeAny, source: ValidationSource): RequestHandler {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[source]);
    if (!result.success) {
      next(new AppError(400, "VALIDATION_ERROR", "Taarifa ulizotuma si sahihi. Tafadhali angalia kisha ujaribu tena.", result.error.flatten()));
      return;
    }
    (req as unknown as Record<ValidationSource, unknown>)[source] = result.data;
    next();
  };
}

// ---------- Diseases ----------

export const diseaseCategoryEnum = z.enum(["COMMUNICABLE", "NCD", "CHILD_UNDER5", "OTHER"]);
export const ageGroupEnum = z.enum(["INFANT", "CHILD", "TEEN", "ADULT", "ELDERLY"]);
export const genderEnum = z.enum(["ALL", "MALE", "FEMALE"]);

export const listDiseasesQuery = z.object({
  category: diseaseCategoryEnum.optional(),
  ageGroup: ageGroupEnum.optional(),
  gender: genderEnum.optional(),
  search: z.string().trim().min(2).max(100).optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(50).default(20),
});
export type ListDiseasesQuery = z.infer<typeof listDiseasesQuery>;

export const diseaseSlugParams = z.object({
  slug: z
    .string()
    .min(1)
    .max(120)
    .regex(/^[a-z0-9-]+$/),
});

// ---------- Hospitals ----------

export const nearbyQuery = z.object({
  lat: z.coerce.number().min(-90).max(90),
  lng: z.coerce.number().min(-180).max(180),
  radius: z.coerce.number().int().min(500).max(20000).default(5000),
  type: z.enum(["public", "private", "all"]).default("all"),
});
export type NearbyQuery = z.infer<typeof nearbyQuery>;

export const placeIdParams = z.object({
  placeId: z.string().min(1).max(255),
});

// ---------- Auth ----------

export const registerBody = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  password: z.string().min(8).max(128),
  name: z.string().trim().min(1).max(100).optional(),
});
export type RegisterBody = z.infer<typeof registerBody>;

export const loginBody = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  password: z.string().min(1).max(128),
});
export type LoginBody = z.infer<typeof loginBody>;
