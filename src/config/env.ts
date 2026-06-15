/**
 * ENVIRONMENT CONFIG
 *
 * Single source of truth for environment variables.
 * Parsed and validated with Zod on first import — if anything required is
 * missing or malformed, the process logs the error and exits immediately,
 * so a misconfigured deploy fails loudly at boot instead of at first request.
 */

import dotenv from 'dotenv';
import { z } from 'zod';

// Load .env before reading process.env
dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(3000),
  LOG_LEVEL: z.string().default('info'),
  SERVICE_NAME: z.string().default('server-template'),

  // Comma-separated origins; empty string → allow all (dev convenience)
  ALLOWED_ORIGINS: z.string().default(''),

  // Supabase (service-role key, server-side only — bypasses RLS)
  SUPABASE_URL: z.string().url('SUPABASE_URL must be a valid URL'),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1, 'SUPABASE_SERVICE_ROLE_KEY is required'),

  // JWT
  JWT_SECRET: z.string().min(16, 'JWT_SECRET must be at least 16 characters'),
  JWT_EXPIRES_IN: z.string().default('7d'),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error(
    '❌ Invalid environment configuration:\n',
    JSON.stringify(parsed.error.flatten().fieldErrors, null, 2),
  );
  process.exit(1);
}

export const env = parsed.data;

/** Parsed list of allowed CORS origins (empty array → allow all). */
export const allowedOrigins = env.ALLOWED_ORIGINS
  ? env.ALLOWED_ORIGINS.split(',').map((o) => o.trim()).filter(Boolean)
  : [];
