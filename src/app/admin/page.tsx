"use client";

import { DashboardLayout } from "@/shared/components/layout/dashboard-layout";
import { usePermission } from "@/core/rbac/use-permission";

export default function AdminPage() {
  const canAccess = usePermission("admin:view");

  if (!canAccess) {
    return (
      <DashboardLayout>
        <p className="text-red-600">You do not have permission to access the admin panel.</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <section className="space-y-3">
        <h1 className="text-2xl font-bold">Admin Panel</h1>
        <p className="text-sm text-slate-600">Critical operations and governance settings.</p>
      </section>
    </DashboardLayout>
  );
}
