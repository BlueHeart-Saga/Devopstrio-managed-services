import { NextResponse } from "next/server";
import { getInsightsNav } from "@/lib/insightsNav";

// Rebuilt at most every 5 minutes; the navbar fetches this instead of calling the CMS directly.
export const revalidate = 300;

export async function GET() {
  const sections = await getInsightsNav();
  return NextResponse.json({ sections });
}
