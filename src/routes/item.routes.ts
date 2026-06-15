/**
 * ITEM ROUTES (example resource — all protected by requireAuth)
 *
 *   GET    /api/items
 *   POST   /api/items
 *   GET    /api/items/:id
 *   PUT    /api/items/:id
 *   DELETE /api/items/:id
 */

import { Router } from 'express';
import * as itemController from '../controllers/item.controller';
import { requireAuth } from '../middleware/requireAuth';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

// Every item route requires authentication
router.use(requireAuth);

router.get('/', asyncHandler(itemController.list));
router.post('/', asyncHandler(itemController.create));
router.get('/:id', asyncHandler(itemController.get));
router.put('/:id', asyncHandler(itemController.update));
router.delete('/:id', asyncHandler(itemController.remove));

export default router;
