/**
 * AUTH ROUTES
 *
 *   POST /api/auth/register
 *   POST /api/auth/login   (rate-limited against brute force)
 *   GET  /api/auth/me      (requires a valid JWT)
 */

import { Router } from 'express';
import * as authController from '../controllers/auth.controller';
import { requireAuth } from '../middleware/requireAuth';
import { strictLimiter } from '../middleware/rateLimiter';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

router.post('/register', strictLimiter(), asyncHandler(authController.register));
router.post('/login', strictLimiter(), asyncHandler(authController.login));
router.get('/me', requireAuth, asyncHandler(authController.me));

export default router;
