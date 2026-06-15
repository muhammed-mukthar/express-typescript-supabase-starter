/**
 * ITEM HANDLER
 *
 * CRUD business logic for the example `items` resource, scoped to the owning
 * user. Talks to the Supabase `items` table. Never touches req/res.
 * Replace with your own domain logic.
 */

import { supabase } from '../db/supabase';
import { AppError } from '../utils/AppError';
import { CreateItemInput, UpdateItemInput } from '../schemas/item.schema';

const COLUMNS = 'id, user_id, name, description, created_at';

export async function listItems(userId: string) {
  const { data, error } = await supabase
    .from('items')
    .select(COLUMNS)
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw new AppError(500, 'Failed to load items');
  return data;
}

export async function getItem(userId: string, id: string) {
  const { data, error } = await supabase
    .from('items')
    .select(COLUMNS)
    .eq('id', id)
    .eq('user_id', userId)
    .maybeSingle();

  if (error) throw new AppError(500, 'Failed to load item');
  if (!data) throw new AppError(404, 'Item not found');
  return data;
}

export async function createItem(userId: string, input: CreateItemInput) {
  const { data, error } = await supabase
    .from('items')
    .insert({ user_id: userId, name: input.name, description: input.description ?? null })
    .select(COLUMNS)
    .single();

  if (error || !data) throw new AppError(500, 'Failed to create item');
  return data;
}

export async function updateItem(userId: string, id: string, input: UpdateItemInput) {
  // Ensure the item exists and belongs to the user (404 otherwise)
  await getItem(userId, id);

  const { data, error } = await supabase
    .from('items')
    .update(input)
    .eq('id', id)
    .eq('user_id', userId)
    .select(COLUMNS)
    .single();

  if (error || !data) throw new AppError(500, 'Failed to update item');
  return data;
}

export async function deleteItem(userId: string, id: string) {
  await getItem(userId, id);

  const { error } = await supabase.from('items').delete().eq('id', id).eq('user_id', userId);
  if (error) throw new AppError(500, 'Failed to delete item');
}
