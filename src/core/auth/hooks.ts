"use client";

import { useAuthContext } from "@/core/auth/auth-context";

export function useAuth() {
  return useAuthContext();
}

export function useUser() {
  return useAuthContext().user;
}
