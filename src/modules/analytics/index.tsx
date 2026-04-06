import type { AppPlugin } from "@/core/plugins/types";

function AnalyticsPage() {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold">Analytics Plugin</h2>
      <p className="text-sm text-slate-600">Revenue trends, active users, and conversion data live here.</p>
    </section>
  );
}

export const analyticsPlugin: AppPlugin = {
  id: "analytics",
  name: "Analytics",
  enabled: true,
  routes: [
    {
      path: "/dashboard/analytics",
      label: "Analytics",
      permission: "analytics:view",
      component: AnalyticsPage,
    },
  ],
};
