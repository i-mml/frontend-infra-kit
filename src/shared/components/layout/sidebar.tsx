"use client";

import Link from "next/link";
import { useUser } from "@/core/auth/hooks";
import { hasPermission } from "@/core/rbac/permissions";
import { getPluginRoutes } from "@/core/plugins/registry";

const baseNav = [{ href: "/dashboard", label: "Overview" }, { href: "/admin", label: "Admin" }];

export function Sidebar() {
  const pluginRoutes = getPluginRoutes();
  const user = useUser();
  const role = user?.role;
  const canViewAdmin = role ? hasPermission(role, "admin:view") : false;

  return (
    <aside className="w-64 border-r border-slate-200 bg-white p-4">
      <h1 className="mb-6 text-lg font-bold">FIT Dashboard</h1>
      <nav className="space-y-2 text-sm">
        {baseNav
          .filter((item) => (item.href === "/admin" ? canViewAdmin : true))
          .map((item) => (
            <Link key={item.href} href={item.href} className="block rounded px-3 py-2 hover:bg-slate-100">
              {item.label}
            </Link>
          ))}

        {pluginRoutes.map((route) => {
          const canAccess = role ? hasPermission(role, route.permission) : false;
          if (!canAccess) return null;
          return (
            <Link key={route.path} href={route.path} className="block rounded px-3 py-2 hover:bg-slate-100">
              {route.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
