"use client";

import { useUser } from "@/core/auth/hooks";

export function useCurrentUserRole() {
  return useUser()?.role ?? "user";
}
