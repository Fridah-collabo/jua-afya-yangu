import type { Request, Response } from "express";
import { getDiseaseBySlug, getFilterOptions, listDiseases } from "../services/diseases.service";
import type { ListDiseasesQuery } from "../utils/validators";

export async function listDiseasesHandler(req: Request, res: Response): Promise<void> {
  // req.query has already been parsed and coerced by validate(listDiseasesQuery, "query").
  const result = await listDiseases(req.query as unknown as ListDiseasesQuery);
  res.json(result);
}

export async function getDiseaseHandler(req: Request, res: Response): Promise<void> {
  const slug = String(req.params["slug"]);
  res.json(await getDiseaseBySlug(slug));
}

export function getFiltersHandler(_req: Request, res: Response): void {
  res.set("Cache-Control", "public, max-age=3600");
  res.json(getFilterOptions());
}
