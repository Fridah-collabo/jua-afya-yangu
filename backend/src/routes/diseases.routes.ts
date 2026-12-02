import { Router } from "express";
import { asyncHandler } from "../middleware/errorHandler";
import { getDiseaseHandler, getFiltersHandler, listDiseasesHandler } from "../controllers/diseases.controller";
import { diseaseSlugParams, listDiseasesQuery, validate } from "../utils/validators";

export const diseasesRouter = Router();

// Declared before "/:slug" for clarity even though the paths differ in depth.
diseasesRouter.get("/meta/filters", getFiltersHandler);
diseasesRouter.get("/", validate(listDiseasesQuery, "query"), asyncHandler(listDiseasesHandler));
diseasesRouter.get("/:slug", validate(diseaseSlugParams, "params"), asyncHandler(getDiseaseHandler));
