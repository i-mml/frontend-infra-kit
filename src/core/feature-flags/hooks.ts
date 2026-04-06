"use client";

import type { FeatureFlagName } from "@/core/feature-flags/flags";
import { useFeatureFlagStore } from "@/core/feature-flags/feature-flag-store";

export function useFeatureFlag(name: FeatureFlagName): boolean {
  return useFeatureFlagStore((state) => state.flags[name]);
}
