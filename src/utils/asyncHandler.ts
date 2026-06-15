/**
 * ASYNC HANDLER
 *
 * Wraps an async controller so any thrown error (or rejected promise) is
 * forwarded to Express's central error handler via next(). Lets controllers
 * stay free of try/catch boilerplate.
 *
 *   router.get('/', asyncHandler(listItems));
 */

import { Request, Response, NextFunction, RequestHandler } from 'express';

type AsyncFn = (req: Request, res: Response, next: NextFunction) => Promise<unknown>;

export const asyncHandler =
  (fn: AsyncFn): RequestHandler =>
  (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
