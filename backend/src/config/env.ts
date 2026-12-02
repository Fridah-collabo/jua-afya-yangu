import { z } from "zod";

const JWT_PLACEHOLDER = "change-me-in-production";

const schema = z.object({
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
  JWT_SECRET: z.string().min(1, "JWT_SECRET is required"),
  JWT_EXPIRES_IN: z.string().min(1).default("7d"),
  GOOGLE_PLACES_KEY: z.string().min(1, "GOOGLE_PLACES_KEY is required"),
  KENYA_FACILITY_REGISTRY_URL: z
    .string()
    .url()
    .default("https://ilm-dev.dha.go.ke/uat-middleware/api/v1/facilities/search"),
  KENYA_FACILITY_REGISTRY_TIMEOUT_MS: z.coerce.number().int().min(100).max(10000).default(2500),
  FRONTEND_ORIGIN: z.string().url().default("http://localhost:5173"),
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  LOG_LEVEL: z.enum(["fatal", "error", "warn", "info", "debug", "trace", "silent"]).default("info"),
  TRUST_PROXY: z.coerce.number().int().min(0).max(5).default(0),
});

const parsed = schema.safeParse(process.env);

if (!parsed.success) {
  // The logger depends on env, so we cannot use it here.
  // eslint-disable-next-line no-console
  console.error("Invalid environment configuration:", JSON.stringify(parsed.error.flatten().fieldErrors, null, 2));
  process.exit(1);
}

export const env = parsed.data;

if (env.NODE_ENV === "production" && (env.JWT_SECRET === JWT_PLACEHOLDER || env.JWT_SECRET.length < 32)) {
  // eslint-disable-next-line no-console
  console.error("JWT_SECRET must be a unique random string of at least 32 characters in production.");
  process.exit(1);
}

export const isProduction = env.NODE_ENV === "production";
