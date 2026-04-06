import type { ComponentType } from "react";
import type { Permission } from "@/shared/types/auth";

export type PluginRoute = {
  path: string;
  label: string;
  permission: Permission;
  component: ComponentType;
};

export type AppPlugin = {
  id: string;
  name: string;
  enabled: boolean;
  routes: PluginRoute[];
};
