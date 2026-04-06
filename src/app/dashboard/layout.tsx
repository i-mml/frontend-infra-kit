"use client";

import type { ReactNode } from "react";
import { useFeatureFlagsSync } from "@/shared/hooks/use-feature-flags-sync";

export default function DashboardSegmentLayout({ children }: { children: ReactNode }) {
  useFeatureFlagsSync();
  return <>{children}</>;
}
