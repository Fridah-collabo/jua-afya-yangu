import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { AppError } from "../utils/errors";
import { MESSAGES_SW } from "../utils/swahili";

export interface JwtPayload {
  sub: string;
}

function isJwtPayload(value: unknown): value is JwtPayload {
  return typeof value === "object" && value !== null && typeof (value as { sub?: unknown }).sub === "string";
}

/** Requires a valid `Authorization: Bearer <jwt>` header and sets req.user. */
export function requireAuth(req: Request, _res: Response, next: NextFunction): void {
  const header = req.header("authorization");
  const match = header ? /^Bearer\s+(.+)$/i.exec(header) : null;
  const token = match?.[1];

  if (!token) {
    next(new AppError(401, "UNAUTHORIZED", MESSAGES_SW.unauthorized));
    return;
  }

  try {
    // Pin the algorithm so tokens signed with "none" or another alg are rejected.
    const decoded = jwt.verify(token, env.JWT_SECRET, { algorithms: ["HS256"] });
    if (!isJwtPayload(decoded)) {
      next(new AppError(401, "UNAUTHORIZED", MESSAGES_SW.unauthorized));
      return;
    }
    req.user = { id: decoded.sub };
    next();
  } catch {
    next(new AppError(401, "UNAUTHORIZED", MESSAGES_SW.unauthorized));
  }
}
