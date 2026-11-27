import { NextResponse } from "next/server";
import { getInsightsNav } from "@/lib/insightsNav";
import { insightsApi } from "@/lib/insightsApi";

// Rebuilt at most every 5 minutes; the navbar fetches this instead of calling the CMS directly.
export const revalidate = 300;

export async function GET() {
  const [sections, allPosts] = await Promise.all([
    getInsightsNav(),
    insightsApi.getAllPosts(10).catch(() => []),
  ]);

  const topPosts = allPosts
    .sort(
      (a, b) =>
        Number(b.featured) - Number(a.featured) ||
        (b.views || 0) - (a.views || 0) ||
        (b.date || "").localeCompare(a.date || "")
    )
    .slice(0, 3)
    .map((p) => ({
      id: p.id,
      slug: p.slug,
      title: p.title,
      badge: p.category?.name || "Insight",
      image: p.image || "/webp/assets/wavebg/navbar/insightsdrop.webp",
      href: `/insights/${p.category?.slug || "blogs"}/${p.slug || p.id}`,
    }));

  return NextResponse.json({ sections, topPosts });
}
