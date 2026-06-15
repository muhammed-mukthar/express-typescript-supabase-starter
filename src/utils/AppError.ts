/**
 * APP ERROR
 *
 * Typed operational error. Throw these from handlers/controllers with an HTTP
 * status — the central error handler maps them to a clean JSON response.
 * Anything that is NOT an AppError is treated as an unexpected 500 and logged
 * with its stack trace.
 *
 *   throw new AppError(404, 'Item not found');
 *   throw new AppError(401, 'Invalid credentials');
 */

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;

  constructor(statusCode: number, message: string, isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.name = 'AppError';
    Error.captureStackTrace(this, this.constructor);
  }
}
