"use client";

import { useEffect } from "react";
import { useFeatureFlagStore } from "@/core/feature-flags/feature-flag-store";

export function useFeatureFlagsSync() {
  const hydrate = useFeatureFlagStore((state) => state.hydrate);

  useEffect(() => {
    fetch("/api/feature-flags")
      .then((res) => res.json())
      .then((flags) => hydrate(flags))
      .catch(() => null);
  }, [hydrate]);
}
