import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/core/auth/supabase-server";

export async function requireAuth() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");
  return user;
}
