export const env = {
  appName: process.env.NEXT_PUBLIC_APP_NAME ?? "Frontend Infrastructure Toolkit",
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
};

export const hasSupabaseCredentials =
  Boolean(env.supabaseUrl) && Boolean(env.supabaseAnonKey);
