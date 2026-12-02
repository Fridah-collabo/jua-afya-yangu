import type { NextFunction, Request, Response } from "express";
import { isProduction } from "../config/env";
import { AppError } from "../utils/errors";
import { logger } from "../utils/logger";
import { MESSAGES_SW } from "../utils/swahili";

/** Wraps async route handlers so rejected promises reach the error handler. */
export function asyncHandler<T extends Request = Request>(
  fn: (req: T, res: Response, next: NextFunction) => Promise<unknown>,
) {
  return (req: T, res: Response, next: NextFunction): void => {
    fn(req, res, next).catch(next);
  };
}

export function notFoundHandler(_req: Request, _res: Response, next: NextFunction): void {
  next(new AppError(404, "ROUTE_NOT_FOUND", MESSAGES_SW.notFoundRoute));
}

function isBodyParserError(err: unknown): err is Error & { type: string; status?: number } {
  return err instanceof Error && typeof (err as { type?: unknown }).type === "string";
}

/** Must be registered last. Produces the uniform { error: { code, message, details? } } body. */
export function errorHandler(err: unknown, req: Request, res: Response, next: NextFunction): void {
  if (res.headersSent) {
    next(err);
    return;
  }

  let status = 500;
  let code = "INTERNAL_ERROR";
  let message: string = MESSAGES_SW.internal;
  let details: unknown;

  if (err instanceof AppError) {
    status = err.status;
    code = err.code;
    message = err.message;
    details = err.details;
  } else if (isBodyParserError(err) && (err.type === "entity.parse.failed" || err.type === "entity.too.large")) {
    status = err.type === "entity.too.large" ? 413 : 400;
    code = err.type === "entity.too.large" ? "PAYLOAD_TOO_LARGE" : "INVALID_JSON";
    message = MESSAGES_SW.invalidJson;
  } else if (!isProduction && err instanceof Error) {
    // In development the real message helps debugging; production stays generic.
    message = err.message;
  }

  const log = {
    requestId: req.id,
    route: `${req.method} ${req.route?.path ? req.baseUrl + String(req.route.path) : req.originalUrl.split("?")[0]}`,
    status,
    userId: req.user?.id,
    code,
  };

  if (status >= 500) {
    logger.error({ ...log, err }, "request failed");
  } else {
    logger.warn({ ...log, err: err instanceof Error ? err.message : String(err) }, "request rejected");
  }

  res.status(status).json({ error: { code, message, ...(details !== undefined ? { details } : {}) } });
}
