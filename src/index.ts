/**
 * SERVER ENTRYPOINT
 *
 * Boots the Express app, starts listening, and handles graceful shutdown on
 * SIGTERM/SIGINT so rolling deploys (Render/Railway) drain cleanly.
 */

import { createApp } from './app';
import { env } from './config/env';
import logger from './utils/logger';

const app = createApp();

const server = app.listen(env.PORT, () => {
  logger.info('Server running', {
    port: env.PORT,
    env: env.NODE_ENV,
    health: `http://localhost:${env.PORT}/health`,
  });
});

function shutdown(signal: string): void {
  logger.info(`${signal} received — shutting down gracefully`);
  server.close(() => {
    logger.info('HTTP server closed');
    process.exit(0);
  });
  // Force-exit if connections don't drain in time
  setTimeout(() => {
    logger.error('Forced shutdown after timeout');
    process.exit(1);
  }, 10_000).unref();
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

export default app;
