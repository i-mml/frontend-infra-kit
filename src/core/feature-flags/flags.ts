export type FeatureFlagName = "analytics_plugin" | "user_management_plugin" | "admin_panel";

export const staticFeatureFlags: Record<FeatureFlagName, boolean> = {
  analytics_plugin: true,
  user_management_plugin: true,
  admin_panel: true,
};
