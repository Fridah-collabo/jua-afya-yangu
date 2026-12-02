import { randomUUID } from "node:crypto";
import type { NextFunction, Request, Response } from "express";
import { logger } from "../utils/logger";

/** Assigns a request id (req.id + X-Request-Id) and logs one line per finished request. */
export function requestContext(req: Request, res: Response, next: NextFunction): void {
  req.id = randomUUID();
  res.setHeader("X-Request-Id", req.id);
  const startedAt = process.hrtime.bigint();

  res.on("finish", () => {
    const route = req.route?.path ? `${req.baseUrl}${String(req.route.path)}` : req.originalUrl.split("?")[0];
    logger.info(
      {
        requestId: req.id,
        route: `${req.method} ${route}`,
        status: res.statusCode,
        userId: req.user?.id,
        durationMs: Number((process.hrtime.bigint() - startedAt) / 1_000_000n),
      },
      "request completed",
    );
  });

  next();
}
