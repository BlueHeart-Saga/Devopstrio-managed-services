// Single source of truth for Insights category navigation.
// Built from PUBLISHED posts, so every link points to a category page that has
// articles (and therefore never 404s). Used by /api/insights/nav (navbar) and
// can be called directly from server components.

import { insightsApi, TransformedPost } from "@/lib/insightsApi";
import { FALLBACK_INSIGHTS_NAV, type InsightsNavSection } from "@/data/insightsCategories";

export function buildInsightsNav(posts: TransformedPost[]): InsightsNavSection[] {
  const sections = new Map<string, InsightsNavSection>();
  for (const post of posts) {
    const cat = post.category;
    if (!cat?.slug || !cat.name) continue;
    const secSlug = post.section?.slug || "more";
    if (!sections.has(secSlug)) {
      sections.set(secSlug, { slug: secSlug, name: post.section?.name || "More", categories: [] });
    }
    const sec = sections.get(secSlug)!;
    const existing = sec.categories.find((c) => c.slug === cat.slug);
    if (existing) existing.count += 1;
    else sec.categories.push({ slug: cat.slug, name: cat.name, count: 1 });
  }
  return Array.from(sections.values());
}

/** Navigation from live posts; falls back to the known categories if the API is unavailable. */
export async function getInsightsNav(): Promise<InsightsNavSection[]> {
  try {
    const posts = await insightsApi.getAllPosts(500);
    const nav = buildInsightsNav(posts);
    return nav.length > 0 ? nav : FALLBACK_INSIGHTS_NAV;
  } catch {
    return FALLBACK_INSIGHTS_NAV;
  }
}

/** True if the CMS defines this category, even when it has no published posts yet. */
export async function categoryExistsInCms(slug: string): Promise<boolean> {
  try {
    const res = await insightsApi.getSections();
    const sections: { slug: string }[] = res?.sections || [];
    const lists = await Promise.all(
      sections.map((s) => insightsApi.getCategories(s.slug).catch(() => null)),
    );
    return lists.some((l) => (l?.categories || []).some((c: { slug: string }) => c.slug === slug));
  } catch {
    return false;
  }
}
