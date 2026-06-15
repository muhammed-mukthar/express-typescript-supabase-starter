/**
 * AUTH CONTROLLER
 *
 * HTTP layer: validate input with Zod, call the handler, shape the response.
 * No DB access here. Errors thrown by schemas/handlers bubble to errorHandler
 * via asyncHandler.
 */

import { Request, Response } from 'express';
import { registerSchema, loginSchema } from '../schemas/auth.schema';
import * as authHandler from '../handlers/auth.handler';
import { AppError } from '../utils/AppError';

export async function register(req: Request, res: Response): Promise<void> {
  const input = registerSchema.parse(req.body);
  const result = await authHandler.register(input);
  res.status(201).json(result);
}

export async function login(req: Request, res: Response): Promise<void> {
  const input = loginSchema.parse(req.body);
  const result = await authHandler.login(input);
  res.json(result);
}

export async function me(req: Request, res: Response): Promise<void> {
  // requireAuth guarantees req.user, but guard for type-safety
  if (!req.user) throw new AppError(401, 'Unauthorized');
  const user = await authHandler.getMe(req.user.id);
  res.json({ user });
}
