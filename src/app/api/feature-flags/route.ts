import { NextResponse } from "next/server";
import { staticFeatureFlags } from "@/core/feature-flags/flags";

export async function GET() {
  return NextResponse.json(staticFeatureFlags);
}
