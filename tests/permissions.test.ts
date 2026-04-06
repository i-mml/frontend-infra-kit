import { describe, expect, it } from "vitest";
import { hasPermission } from "@/core/rbac/permissions";

describe("RBAC permissions", () => {
  it("allows admins to view admin section", () => {
    expect(hasPermission("admin", "admin:view")).toBe(true);
  });

  it("denies users from accessing admin section", () => {
    expect(hasPermission("user", "admin:view")).toBe(false);
  });
});
