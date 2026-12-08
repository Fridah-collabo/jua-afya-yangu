import cors from "cors";
import express, { type Express, type Request, type Response } from "express";
import helmet from "helmet";
import { env } from "./config/env";
import { authRouter } from "./routes/auth.routes";
import { diseasesRouter } from "./routes/diseases.routes";
import { hospitalsRouter } from "./routes/hospitals.routes";
import { asyncHandler, errorHandler, notFoundHandler } from "./middleware/errorHandler";
import { globalLimiter } from "./middleware/rateLimiter";
import { requestContext } from "./middleware/requestContext";
import { AppError } from "./utils/errors";
import { logger } from "./utils/logger";
import { prisma } from "./utils/prisma";
import { MESSAGES_SW } from "./utils/swahili";

async function healthHandler(_req: Request, res: Response): Promise<void> {
  try {
    await prisma.$queryRaw`SELECT 1`;
  } catch (err) {
    logger.error({ err }, "health check: database unreachable");
    throw new AppError(503, "DB_UNAVAILABLE", MESSAGES_SW.dbUnavailable);
  }
  res.json({ status: "ok", uptime: process.uptime(), timestamp: new Date().toISOString(), db: "up" });
}

export function createApp(): Express {
  const app = express();

  app.disable("x-powered-by");
  app.set("trust proxy", env.TRUST_PROXY);

  app.use(requestContext);
  app.use(helmet());
  app.use(
    cors({
      origin: env.FRONTEND_ORIGIN,
      credentials: true,
      exposedHeaders: ["X-Request-Id"],
    }),
  );

  // Registered before the rate limiter so orchestrator health checks are never throttled.
  app.get("/api/health", asyncHandler(healthHandler));

  app.use(globalLimiter);
  app.use(express.json({ limit: "10kb" }));

  app.use("/api/diseases", diseasesRouter);
  app.use("/api/hospitals", hospitalsRouter);
  app.use("/api/auth", authRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
