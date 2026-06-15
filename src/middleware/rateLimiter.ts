/**
 * RATE LIMITING MIDDLEWARE
 *
 * In-memory limiters (sufficient for a single instance). For multi-instance
 * deployments, swap the store for Redis via the `store` option.
 *
 * - globalLimiter: safety net applied to every request.
 * - strictLimiter(): factory for tighter limits on sensitive routes
 *   (e.g. login / register) to slow brute-force attempts.
 */

import rateLimit, { Options } from 'express-rate-limit';

/** Global safety net — 300 requests per 15 minutes per IP. */
export const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests, please try again later' },
});

/**
 * Factory for stricter per-route limits.
 * Defaults to 10 requests / minute per IP.
 */
export const strictLimiter = (overrides: Partial<Options> = {}) =>
  rateLimit({
    windowMs: 60 * 1000,
    max: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many requests, please slow down' },
    ...overrides,
  });
