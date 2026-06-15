/**
 * AUTH HANDLER
 *
 * Business logic for registration, login, and token issuance.
 * Talks to the Supabase `users` table. Never touches req/res.
 */

import bcrypt from 'bcryptjs';
import jwt, { SignOptions } from 'jsonwebtoken';
import { supabase } from '../db/supabase';
import { env } from '../config/env';
import { AppError } from '../utils/AppError';
import { AuthUser, JwtPayload } from '../types';
import { RegisterInput, LoginInput } from '../schemas/auth.schema';

const SALT_ROUNDS = 10;

/** Public-safe user shape (never expose password_hash). */
interface UserRow {
  id: string;
  email: string;
  password_hash: string;
  created_at: string;
}

function toPublicUser(row: UserRow): AuthUser {
  return { id: row.id, email: row.email };
}

function signToken(user: AuthUser): string {
  const payload: JwtPayload = { sub: user.id, email: user.email };
  const options: SignOptions = { expiresIn: env.JWT_EXPIRES_IN as SignOptions['expiresIn'] };
  return jwt.sign(payload, env.JWT_SECRET, options);
}

export async function register(input: RegisterInput): Promise<{ token: string; user: AuthUser }> {
  const email = input.email.toLowerCase().trim();

  // Reject duplicates up front for a clean error message
  const { data: existing } = await supabase
    .from('users')
    .select('id')
    .eq('email', email)
    .maybeSingle();

  if (existing) {
    throw new AppError(409, 'An account with this email already exists');
  }

  const password_hash = await bcrypt.hash(input.password, SALT_ROUNDS);

  const { data, error } = await supabase
    .from('users')
    .insert({ email, password_hash })
    .select('id, email, password_hash, created_at')
    .single();

  if (error || !data) {
    throw new AppError(500, 'Failed to create user');
  }

  const user = toPublicUser(data as UserRow);
  return { token: signToken(user), user };
}

export async function login(input: LoginInput): Promise<{ token: string; user: AuthUser }> {
  const email = input.email.toLowerCase().trim();

  const { data, error } = await supabase
    .from('users')
    .select('id, email, password_hash, created_at')
    .eq('email', email)
    .maybeSingle();

  // Same error for "no user" and "wrong password" — avoid leaking which emails exist
  if (error || !data) {
    throw new AppError(401, 'Invalid email or password');
  }

  const row = data as UserRow;
  const ok = await bcrypt.compare(input.password, row.password_hash);
  if (!ok) {
    throw new AppError(401, 'Invalid email or password');
  }

  const user = toPublicUser(row);
  return { token: signToken(user), user };
}

export async function getMe(userId: string): Promise<AuthUser> {
  const { data, error } = await supabase
    .from('users')
    .select('id, email')
    .eq('id', userId)
    .maybeSingle();

  if (error || !data) {
    throw new AppError(404, 'User not found');
  }

  return { id: data.id, email: data.email };
}
