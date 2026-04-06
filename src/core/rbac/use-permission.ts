"use client";

import { hasPermission } from "@/core/rbac/permissions";
import { useUser } from "@/core/auth/hooks";
import type { Permission, UserRole } from "@/shared/types/auth";

export function usePermission(permission: Permission) {
  const user = useUser();
  if (!user) return false;
  return hasPermission(user.role, permission);
}

export function hasRole(userRole: UserRole | undefined, requiredRole: UserRole) {
  return userRole === requiredRole;
}
