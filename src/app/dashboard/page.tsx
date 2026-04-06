"use client";

import { DashboardLayout } from "@/shared/components/layout/dashboard-layout";
import { Table } from "@/shared/components/ui/table";
import { useFeatureFlag } from "@/core/feature-flags/hooks";

export default function DashboardPage() {
  const analyticsEnabled = useFeatureFlag("analytics_plugin");

  return (
    <DashboardLayout>
      <section className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Dashboard Overview</h1>
          <p className="text-sm text-slate-600">This app demonstrates the toolkit infrastructure.</p>
        </div>

        <Table
          headers={["System", "Status", "Notes"]}
          rows={[
            ["Authentication", "Active", "Supabase auth context + hooks"],
            ["RBAC", "Active", "Route/UI access with permissions"],
            ["Feature Flags", analyticsEnabled ? "Enabled" : "Disabled", "Runtime toggles"],
          ]}
        />
      </section>
    </DashboardLayout>
  );
}
