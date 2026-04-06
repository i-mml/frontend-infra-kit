import { analyticsPlugin } from "@/modules/analytics";
import { userManagementPlugin } from "@/modules/user-management";
import type { AppPlugin } from "@/core/plugins/types";

const plugins: AppPlugin[] = [analyticsPlugin, userManagementPlugin];

export function getRegisteredPlugins() {
  return plugins.filter((plugin) => plugin.enabled);
}

export function getPluginRoutes() {
  return getRegisteredPlugins().flatMap((plugin) => plugin.routes);
}
