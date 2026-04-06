"use client";

import { create } from "zustand";
import type { FeatureFlagName } from "@/core/feature-flags/flags";
import { staticFeatureFlags } from "@/core/feature-flags/flags";

type FeatureFlagState = {
  flags: Record<FeatureFlagName, boolean>;
  setFlag: (name: FeatureFlagName, enabled: boolean) => void;
  hydrate: (flags: Partial<Record<FeatureFlagName, boolean>>) => void;
};

export const useFeatureFlagStore = create<FeatureFlagState>((set) => ({
  flags: staticFeatureFlags,
  setFlag: (name, enabled) =>
    set((state) => ({ flags: { ...state.flags, [name]: enabled } })),
  hydrate: (flags) =>
    set((state) => ({ flags: { ...state.flags, ...flags } as Record<FeatureFlagName, boolean> })),
}));
