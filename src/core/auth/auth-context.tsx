"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { createSupabaseBrowserClient } from "@/core/auth/supabase-client";
import type { AppUser, UserRole } from "@/shared/types/auth";

type AuthContextType = {
  session: Session | null;
  user: AppUser | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

function resolveRoleFromEmail(email?: string): UserRole {
  if (!email) return "user";
  if (email.includes("admin")) return "admin";
  if (email.includes("manager")) return "manager";
  return "user";
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(Boolean(supabase));

  useEffect(() => {
    if (!supabase) return;

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session ?? null);
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession ?? null);
    });

    return () => listener.subscription.unsubscribe();
  }, [supabase]);

  const user = useMemo<AppUser | null>(() => {
    const authUser = session?.user;
    if (!authUser || !authUser.email) return null;

    return {
      id: authUser.id,
      email: authUser.email,
      role: resolveRoleFromEmail(authUser.email),
    };
  }, [session]);

  async function signIn(email: string, password: string) {
    if (!supabase) throw new Error("Supabase credentials are not configured.");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  }

  async function signOut() {
    if (!supabase) return;
    await supabase.auth.signOut();
  }

  return (
    <AuthContext.Provider value={{ session, user, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuthContext must be used within AuthProvider.");
  return context;
}
