import { createBrowserClient } from "@supabase/ssr";
import { env, hasSupabaseCredentials } from "@/core/config/env";

export function createSupabaseBrowserClient() {
  if (!hasSupabaseCredentials) return null;

  return createBrowserClient(env.supabaseUrl, env.supabaseAnonKey, {
    auth: { persistSession: true, autoRefreshToken: true },
  });
}
