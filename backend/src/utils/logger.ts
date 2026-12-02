import pino from "pino";
import { env, isProduction } from "../config/env";

export const logger = pino({
  level: env.LOG_LEVEL,
  redact: {
    paths: ["req.headers.authorization", "password", "*.password", "token"],
    censor: "[redacted]",
  },
  // Pretty output only in development; production stays JSON for log shippers.
  ...(isProduction ? {} : { transport: { target: "pino-pretty", options: { colorize: true } } }),
});
