"use client";

import { DashboardLayout } from "@/shared/components/layout/dashboard-layout";
import { analyticsPlugin } from "@/modules/analytics";

const AnalyticsPageComponent = analyticsPlugin.routes[0]?.component;

export default function AnalyticsRoutePage() {
  return (
    <DashboardLayout>
      {AnalyticsPageComponent ? <AnalyticsPageComponent /> : <p>Analytics module unavailable.</p>}
    </DashboardLayout>
  );
}
