import bcrypt from "bcryptjs";
import type { Request, Response } from "express";
import jwt, { type SignOptions } from "jsonwebtoken";
import { Prisma } from "@prisma/client";
import { env } from "../config/env";
import { AppError } from "../utils/errors";
import { prisma } from "../utils/prisma";
import { MESSAGES_SW } from "../utils/swahili";
import type { LoginBody, RegisterBody } from "../utils/validators";

const BCRYPT_COST = 12;

// Used to keep login timing similar whether or not the email exists.
let dummyHash: string | undefined;
async function getDummyHash(): Promise<string> {
  dummyHash ??= await bcrypt.hash("not-a-real-password", BCRYPT_COST);
  return dummyHash;
}

function signToken(userId: string): string {
  const options: SignOptions = {
    algorithm: "HS256",
    expiresIn: env.JWT_EXPIRES_IN as SignOptions["expiresIn"],
  };
  return jwt.sign({ sub: userId }, env.JWT_SECRET, options);
}

export async function registerHandler(req: Request, res: Response): Promise<void> {
  const body = req.body as RegisterBody;

  const existing = await prisma.user.findUnique({ where: { email: body.email }, select: { id: true } });
  if (existing) throw new AppError(409, "EMAIL_TAKEN", MESSAGES_SW.emailTaken);

  const passwordHash = await bcrypt.hash(body.password, BCRYPT_COST);

  try {
    const user = await prisma.user.create({
      data: { email: body.email, passwordHash, name: body.name ?? null },
      select: { id: true, email: true, name: true },
    });
    res.status(201).json({ token: signToken(user.id), user });
  } catch (err) {
    // Two simultaneous registrations can both pass the check above.
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      throw new AppError(409, "EMAIL_TAKEN", MESSAGES_SW.emailTaken);
    }
    throw err;
  }
}

export async function loginHandler(req: Request, res: Response): Promise<void> {
  const body = req.body as LoginBody;

  const user = await prisma.user.findUnique({ where: { email: body.email } });
  const hash = user?.passwordHash ?? (await getDummyHash());
  const ok = await bcrypt.compare(body.password, hash);

  if (!user || !ok) {
    // Same error for unknown email and wrong password.
    throw new AppError(401, "INVALID_CREDENTIALS", MESSAGES_SW.invalidCredentials);
  }

  res.json({ token: signToken(user.id), user: { id: user.id, email: user.email, name: user.name } });
}

export async function meHandler(req: Request, res: Response): Promise<void> {
  const userId = req.user?.id;
  if (!userId) throw new AppError(401, "UNAUTHORIZED", MESSAGES_SW.unauthorized);

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, email: true, name: true, createdAt: true },
  });
  // Token is valid but the account was deleted.
  if (!user) throw new AppError(401, "UNAUTHORIZED", MESSAGES_SW.unauthorized);

  res.json({ user });
}
