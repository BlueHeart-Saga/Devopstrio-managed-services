"use client";

import { useEffect, useState } from "react";
import { FALLBACK_INSIGHTS_NAV, type InsightsNavSection } from "@/data/insightsCategories";

// One request per page load, shared by the desktop mega menu and the mobile menu.
let cached: InsightsNavSection[] | null = null;
let inflight: Promise<InsightsNavSection[]> | null = null;

function loadNav(): Promise<InsightsNavSection[]> {
  if (cached) return Promise.resolve(cached);
  if (!inflight) {
    inflight = fetch("/api/insights/nav")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((data: { sections?: InsightsNavSection[] }) => {
        const sections = Array.isArray(data.sections) && data.sections.length > 0 ? data.sections : FALLBACK_INSIGHTS_NAV;
        cached = sections;
        return sections;
      })
      .catch(() => {
        inflight = null; // allow a retry on the next mount
        return FALLBACK_INSIGHTS_NAV;
      });
  }
  return inflight;
}

/** Insights sections → categories that have published posts. Starts with a safe fallback. */
export function useInsightsNav(): InsightsNavSection[] {
  const [sections, setSections] = useState<InsightsNavSection[]>(cached ?? FALLBACK_INSIGHTS_NAV);
  useEffect(() => {
    let alive = true;
    loadNav().then((s) => {
      if (alive) setSections(s);
    });
    return () => {
      alive = false;
    };
  }, []);
  return sections;
}
