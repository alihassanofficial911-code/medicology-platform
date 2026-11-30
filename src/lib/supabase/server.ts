import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const isSupabaseServerConfigured = Boolean(
  supabaseUrl && supabaseServiceKey && !supabaseUrl.includes('your-project')
);

/**
 * 1. Admin Service Client (Bypasses RLS)
 * RESTRICTED: Used EXCLUSIVELY on the server for webhooks (Paymob),
 * system migration/seeds, and elevated admin tasks.
 * NEVER exposed to client-side code or NEXT_PUBLIC_* variables.
 */
export const supabaseAdmin: SupabaseClient = isSupabaseServerConfigured
  ? createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
      global: {
        fetch: (url, options = {}) => fetch(url, { ...options, cache: 'no-store' }),
      },
    })
  : (null as any);

/**
 * 2. User-Scoped Client (Strictly Enforces RLS via auth.uid())
 * Used for all student data queries (notes, mistakes, attempts, subscriptions).
 * Queries execute with the student's JWT session, ensuring PostgreSQL
 * Row Level Security (RLS) is strictly evaluated.
 */
export function createUserScopedClient(userToken?: string): SupabaseClient {
  if (!isSupabaseServerConfigured) {
    return null as any;
  }

  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
    global: {
      headers: userToken ? { Authorization: `Bearer ${userToken}` } : {},
      fetch: (url, options = {}) => fetch(url, { ...options, cache: 'no-store' }),
    },
  });
}
