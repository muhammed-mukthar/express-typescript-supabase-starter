/**
 * APP
 *
 * Builds and configures the Express application (middleware + routes + error
 * handling) but does NOT start listening. Kept separate from index.ts so tests
 * can import the app without binding a port.
 */

import express, { Application } from 'express';
import cors from 'cors';
import { allowedOrigins } from './config/env';
import logger from './utils/logger';
import { globalLimiter } from './middleware/rateLimiter';
import { notFound, errorHandler } from './middleware/errorHandler';
import apiRoutes from './routes';

export function createApp(): Application {
  const app = express();

  // CORS — allow listed origins, no-origin requests (curl/server-to-server),
  // and everything when no allowlist is configured (dev convenience).
  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin) return callback(null, true);
        if (allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
          return callback(null, true);
        }
        callback(new Error('CORS: Origin not allowed'));
      },
    }),
  );

  app.use(express.json({ limit: '1mb' }));

  // Request logging
  app.use((req, _res, next) => {
    logger.info(`${req.method} ${req.path}`);
    next();
  });

  // Global rate-limit safety net
  app.use(globalLimiter);

  // Health check (no auth, no rate concerns — for uptime monitors)
  app.get('/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // API routes
  app.use('/api', apiRoutes);

  // 404 + central error handler (must be last)
  app.use(notFound);
  app.use(errorHandler);

  return app;
}
