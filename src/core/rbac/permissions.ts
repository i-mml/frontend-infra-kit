import type { Permission, UserRole } from "@/shared/types/auth";

export const rolePermissions: Record<UserRole, Permission[]> = {
  admin: ["dashboard:view", "admin:view", "analytics:view", "users:view", "users:manage"],
  manager: ["dashboard:view", "analytics:view", "users:view"],
  user: ["dashboard:view"],
};

export function hasPermission(role: UserRole, permission: Permission): boolean {
  return rolePermissions[role].includes(permission);
}
