/**
 * ITEM CONTROLLER
 *
 * HTTP layer for the example `items` resource. Validates input, reads the
 * authenticated user from req.user, calls the handler, shapes the response.
 */

import { Request, Response } from 'express';
import { createItemSchema, updateItemSchema } from '../schemas/item.schema';
import * as itemHandler from '../handlers/item.handler';
import { AppError } from '../utils/AppError';

function userId(req: Request): string {
  if (!req.user) throw new AppError(401, 'Unauthorized');
  return req.user.id;
}

function itemId(req: Request): string {
  return String(req.params.id);
}

export async function list(req: Request, res: Response): Promise<void> {
  const items = await itemHandler.listItems(userId(req));
  res.json({ items });
}

export async function get(req: Request, res: Response): Promise<void> {
  const item = await itemHandler.getItem(userId(req), itemId(req));
  res.json({ item });
}

export async function create(req: Request, res: Response): Promise<void> {
  const input = createItemSchema.parse(req.body);
  const item = await itemHandler.createItem(userId(req), input);
  res.status(201).json({ item });
}

export async function update(req: Request, res: Response): Promise<void> {
  const input = updateItemSchema.parse(req.body);
  const item = await itemHandler.updateItem(userId(req), itemId(req), input);
  res.json({ item });
}

export async function remove(req: Request, res: Response): Promise<void> {
  await itemHandler.deleteItem(userId(req), itemId(req));
  res.status(204).send();
}
