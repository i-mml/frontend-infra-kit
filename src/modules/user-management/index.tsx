import type { AppPlugin } from "@/core/plugins/types";

function UserManagementPage() {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold">User Management Plugin</h2>
      <p className="text-sm text-slate-600">Manage users, roles, and organization memberships.</p>
    </section>
  );
}

export const userManagementPlugin: AppPlugin = {
  id: "user-management",
  name: "User Management",
  enabled: true,
  routes: [
    {
      path: "/dashboard/users",
      label: "Users",
      permission: "users:view",
      component: UserManagementPage,
    },
  ],
};
