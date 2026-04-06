"use client";

import { DashboardLayout } from "@/shared/components/layout/dashboard-layout";
import { userManagementPlugin } from "@/modules/user-management";

const UserManagementPageComponent = userManagementPlugin.routes[0]?.component;

export default function UsersRoutePage() {
  return (
    <DashboardLayout>
      {UserManagementPageComponent ? <UserManagementPageComponent /> : <p>User module unavailable.</p>}
    </DashboardLayout>
  );
}
