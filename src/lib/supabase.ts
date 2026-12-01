import { createClient, type SupabaseClient } from '@supabase/supabase-js';

/**
 * Normalizes a Supabase URL so that accidental API path suffixes such as
 * "/rest/v1/" or "/auth/v1/" are stripped back to the project root URL
 * required by @supabase/supabase-js.
 */
function normalizeSupabaseUrl(rawUrl: string | undefined): string {
  const trimmed = (rawUrl ?? '').trim();
  if (!trimmed) {
    return '';
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return '';
    }
    const cleanedPath = parsed.pathname.replace(
      /\/(rest|auth|storage|realtime)\/v\d+\/?$/i,
      '',
    );
    return `${parsed.origin}${cleanedPath}`.replace(/\/+$/, '');
  } catch {
    return '';
  }
}

const supabaseUrl = normalizeSupabaseUrl(import.meta.env.VITE_SUPABASE_URL);
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY ?? '').trim();

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        flowType: 'pkce',
      },
    })
  : null;
