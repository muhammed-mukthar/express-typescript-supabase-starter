-- Users table for self-issued JWT auth.
-- Passwords are bcrypt-hashed by the API; this table never stores plaintext.

create extension if not exists "pgcrypto";

create table if not exists public.users (
  id            uuid primary key default gen_random_uuid(),
  email         text not null unique,
  password_hash text not null,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists users_email_idx on public.users (email);

-- NOTE: This server uses the Supabase service-role key and is the security
-- boundary itself (RLS is bypassed server-side). RLS is intentionally not
-- relied upon here. If you expose this table to client-side anon keys, add
-- RLS policies before doing so.
