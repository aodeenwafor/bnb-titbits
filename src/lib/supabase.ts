import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE_ANON_KEY, SUPABASE_URL, isSupabaseConfigured } from './config';

/**
 * A single shared Supabase client. When the backend is not configured this is
 * `null` and the data layer falls back to bundled seed content (DEMO MODE).
 * Consumers should always guard on `supabase` being non-null or check
 * `isSupabaseConfigured`.
 */
export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;
