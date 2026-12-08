import { Router } from "express";
import { detailsHandler, nearbyHandler } from "../controllers/hospitals.controller";
import { asyncHandler } from "../middleware/errorHandler";
import { hospitalLimiter } from "../middleware/rateLimiter";
import { nearbyQuery, placeIdParams, validate } from "../utils/validators";

export const hospitalsRouter = Router();

// These routes call paid Google APIs, so they get the tighter limiter.
hospitalsRouter.use(hospitalLimiter);
hospitalsRouter.get("/nearby", validate(nearbyQuery, "query"), asyncHandler(nearbyHandler));
hospitalsRouter.get("/details/:placeId", validate(placeIdParams, "params"), asyncHandler(detailsHandler));
