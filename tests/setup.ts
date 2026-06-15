/**
 * TEST SETUP
 *
 * Provides dummy env vars so the app can boot in tests without a real .env.
 * Runs before any test file (configured in vitest.config.ts).
 *
 * These values let the app construct its Supabase client and sign/verify JWTs.
 * Tests that would hit Supabase are limited to paths that fail before any DB
 * call (e.g. 401 / 400), so no live database is required for the default suite.
 */

process.env.NODE_ENV = 'test';
process.env.PORT = '3001';
process.env.SUPABASE_URL = 'https://example.supabase.co';
process.env.SUPABASE_SERVICE_ROLE_KEY = 'test-service-role-key';
process.env.JWT_SECRET = 'test-secret-at-least-16-chars-long';
process.env.JWT_EXPIRES_IN = '1h';
process.env.LOG_LEVEL = 'error';
