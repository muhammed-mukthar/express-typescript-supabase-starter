/**
 * SUPABASE CLIENT
 *
 * Single shared Supabase client, created with the service-role key so
 * server-side code can read/write freely (bypasses Row Level Security).
 * Import `supabase` anywhere a handler needs the database.
 */

import { createClient } from '@supabase/supabase-js';
import { env } from '../config/env';

export const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});
