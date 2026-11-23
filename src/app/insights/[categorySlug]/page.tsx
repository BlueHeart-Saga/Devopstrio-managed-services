import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, ArrowLeft } from "lucide-react";
import { insightsApi, TransformedPost } from "@/lib/insightsApi";
import { InsightsGrid } from "@/components/insights/InsightsGrid";

interface CategoryPageProps {
  params: Promise<{
    categorySlug: string;
  }>;
}

export const revalidate = 60;

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { categorySlug } = await params;
  const formattedTitle = categorySlug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return {
    title: `${formattedTitle} Insights | Devopstrio Managed Services`,
    description: `Browse ${formattedTitle.toLowerCase()} engineering articles, cloud architecture guides, and operational insights from Devopstrio MSP.`,
    alternates: {
      canonical: `https://msp.devopstrio.co.uk/insights/${categorySlug}`,
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { categorySlug } = await params;

  let allPosts: TransformedPost[] = [];
  try {
    allPosts = await insightsApi.getAllPosts(500);
  } catch (err) {
    console.error("Failed to fetch posts for category page:", err);
  }

  // Derive categories
  const categoryMap = new Map<string, string>();
  allPosts.forEach((post) => {
    if (post.category && post.category.slug && post.category.name) {
      categoryMap.set(post.category.slug, post.category.name);
    }
  });

  const categories = Array.from(categoryMap.entries()).map(([slug, name]) => ({
    slug,
    name,
  }));

  const currentCategoryName =
    categoryMap.get(categorySlug) ||
    categorySlug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");

  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-rose-500 selection:text-white space-y-12 sm:space-y-16 pb-24">
      {/* Top Header */}
      <section className="pt-12 sm:pt-16 pb-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
        <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 flex-wrap">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
          <Link href="/insights" className="hover:text-white transition-colors">
            Insights
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
          <span className="text-rose-400">{currentCategoryName}</span>
        </div>

        <div className="max-w-3xl space-y-3">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">
            {currentCategoryName} <span className="font-normal text-rose-500">Publications</span>
          </h1>
          <p className="text-base text-zinc-300 font-normal leading-relaxed">
            Curated technical write-ups, blueprints, and managed service operational lessons in {currentCategoryName.toLowerCase()}.
          </p>
        </div>
      </section>

      {/* Grid filtered to this category */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <InsightsGrid
          initialPosts={allPosts}
          initialCategory={categorySlug}
          categories={categories}
        />
      </section>
    </div>
  );
}
