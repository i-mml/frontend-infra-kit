export type UserRole = "admin" | "manager" | "user";

export type Permission =
  | "dashboard:view"
  | "admin:view"
  | "analytics:view"
  | "users:view"
  | "users:manage";

export type AppUser = {
  id: string;
  email: string;
  role: UserRole;
};
