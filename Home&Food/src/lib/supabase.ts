/**
 * The Supabase client — KitchenMate's one connection to the backend.
 *
 * Reads its URL and anon (publishable) key from Vite env (`.env.local`). The
 * anon key is a public, browser-safe key; row-level security in Postgres is
 * what actually guards the data, scoping every row to the caller's household.
 *
 * `src/lib/db.ts` re-exports this as `db`, typed against the generated schema,
 * so the hooks keep speaking the same PostgREST dialect the local client used.
 */
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

if (!url || !anonKey) {
  throw new Error(
    "Missing VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY. Copy .env.example to " +
      ".env.local and fill them in from your Supabase project's API settings.",
  );
}

export const supabase = createClient<Database>(url, anonKey, {
  auth: {
    // Keep the session in localStorage and refresh it silently, so a reload
    // stays logged in. detectSessionInUrl handles the magic-link callback.
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});
