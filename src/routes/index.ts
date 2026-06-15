/**
 * ROUTES INDEX
 *
 * Aggregates every resource router under /api.
 * Add new resources here: router.use('/things', thingRoutes);
 */

import { Router } from 'express';
import authRoutes from './auth.routes';
import itemRoutes from './item.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/items', itemRoutes);

export default router;
