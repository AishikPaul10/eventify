import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase URL or Key missing. Check your .env file.');
  alert('CRITICAL WARNING: Supabase API keys are missing! Data will NOT be saved. Please check your .env file and restart the server.');
}

// Fail gracefully if keys are missing (prevents crash during dev)
export const supabase = (supabaseUrl && supabaseAnonKey)
  ? createClient(supabaseUrl, supabaseAnonKey)
  : {
    from: () => ({ select: () => ({ data: [], error: null }), insert: () => ({ error: null }) }),
    auth: { getSession: () => ({ data: { session: null }, error: null }) }
  };
