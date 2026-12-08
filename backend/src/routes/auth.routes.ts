import { Router } from "express";
import { loginHandler, meHandler, registerHandler } from "../controllers/auth.controller";
import { requireAuth } from "../middleware/auth";
import { asyncHandler } from "../middleware/errorHandler";
import { loginBody, registerBody, validate } from "../utils/validators";

export const authRouter = Router();

authRouter.post("/register", validate(registerBody, "body"), asyncHandler(registerHandler));
authRouter.post("/login", validate(loginBody, "body"), asyncHandler(loginHandler));
authRouter.get("/me", requireAuth, asyncHandler(meHandler));
