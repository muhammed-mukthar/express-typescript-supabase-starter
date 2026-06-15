/**
 * ERROR HANDLING MIDDLEWARE
 *
 * notFound:      catch-all 404 for unmatched routes.
 * errorHandler:  central error handler. Maps AppError → its status/message,
 *                ZodError → 400 with field errors, everything else → 500
 *                (logged with stack trace, message hidden in production).
 */

import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../utils/AppError';
import { env } from '../config/env';
import logger from '../utils/logger';

export function notFound(req: Request, res: Response): void {
  res.status(404).json({ error: 'Endpoint not found', path: req.path });
}

export function errorHandler(err: unknown, req: Request, res: Response, _next: NextFunction): void {
  // Validation errors
  if (err instanceof ZodError) {
    res.status(400).json({ error: 'Validation failed', details: err.flatten().fieldErrors });
    return;
  }

  // Known operational errors
  if (err instanceof AppError) {
    if (err.statusCode >= 500) {
      logger.error('Operational error', { message: err.message, stack: err.stack });
    }
    res.status(err.statusCode).json({ error: err.message });
    return;
  }

  // Unknown / unexpected errors
  const message = err instanceof Error ? err.message : 'Unknown error';
  const stack = err instanceof Error ? err.stack : undefined;
  logger.error('Unhandled error', { message, stack });

  res.status(500).json({
    error: 'Internal server error',
    ...(env.NODE_ENV !== 'production' ? { message } : {}),
  });
}
