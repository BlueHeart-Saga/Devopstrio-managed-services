import { NextResponse } from "next/server";
import { insightsApi } from "@/lib/insightsApi";

export const revalidate = 300; // Cache for 5 minutes

export interface LatestInsightPost {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  categoryName: string;
  categorySlug: string;
  sectionName: string;
  image: string;
  readTime: number;
  date: string;
  href: string;
  isCaseStudy: boolean;
}

export async function GET() {
  try {
    const posts = await insightsApi.getAllPosts(30);

    const transformed: LatestInsightPost[] = posts.map((p) => {
      const catSlug = p.category?.slug || "blogs";
      const catName = p.category?.name || "Insight";
      const isCaseStudy =
        catSlug === "client-transformations" ||
        catSlug === "impact-metrics" ||
        /case study|transformation|resilience|migration|metric/i.test(p.title);

      return {
        id: p.id,
        slug: p.slug || p.id,
        title: p.title,
        subtitle: p.excerpt || "",
        categoryName: catName,
        categorySlug: catSlug,
        sectionName: p.section?.name || "Insights & Knowledge",
        image: p.image || "/webp/assets/wavebg/navbar/insightsdrop.webp",
        readTime: p.readTime || 5,
        date: p.date,
        href: `/insights/${catSlug}/${p.slug || p.id}`,
        isCaseStudy,
      };
    });

    return NextResponse.json({ posts: transformed });
  } catch (err) {
    console.error("Error in /api/insights/latest:", err);
    return NextResponse.json({ posts: [] }, { status: 500 });
  }
}
