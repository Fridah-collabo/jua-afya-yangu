import type { Request, Response } from "express";
import rateLimit from "express-rate-limit";
import { MESSAGES_SW } from "../utils/swahili";

function limitHandler(_req: Request, res: Response): void {
  res.status(429).json({ error: { code: "RATE_LIMITED", message: MESSAGES_SW.tooManyRequests } });
}

/** 100 requests / 15 minutes / IP for everything except /api/health. */
export const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  skip: (req) => req.path === "/api/health" || req.originalUrl.split("?")[0] === "/api/health",
  handler: limitHandler,
});

/** Tighter limit for routes that trigger paid Google API calls: 30 / minute / IP. */
export const hospitalLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 30,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  handler: limitHandler,
});
