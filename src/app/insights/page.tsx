import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { insightsApi, TransformedPost } from "@/lib/insightsApi";
import { FeaturedCarousel } from "@/components/insights/FeaturedCarousel";
import { InsightsGrid } from "@/components/insights/InsightsGrid";
import { InsightsHero } from "@/components/insights/InsightsHero";
import { NewsletterSubscription } from "@/components/NewsletterSubscription";
import { RepresentativeCTA } from "@/components/ui/RepresentativeCTA";

export const metadata: Metadata = {
  title: "Managed Cloud & IT Insights | Devopstrio",
  description: "Explore engineering deep-dives, cloud benchmarks, SRE runbooks, and cybersecurity operational insights authored by Devopstrio managed service engineers.",
  alternates: {
    canonical: "/insights",
  },
  openGraph: {
    title: "Managed Cloud & IT Insights | Devopstrio",
    description: "Explore engineering deep-dives, cloud benchmarks, SRE runbooks, and cybersecurity operational insights authored by Devopstrio managed service engineers.",
    url: "https://msp.devopstrio.co.uk/insights",
    type: "website",
  },
};

export const revalidate = 60; // Revalidate every minute

export default async function InsightsPage() {
  let allPosts: TransformedPost[] = [];
  try {
    allPosts = await insightsApi.getAllPosts(500);
  } catch (err) {
    console.error("Failed to load MSP insights posts:", err);
  }

  // Derive unique categories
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

  // Top 10 for the slider: featured posts first, then most viewed, then newest.
  const topPosts = [...allPosts]
    .sort(
      (a, b) =>
        Number(b.featured) - Number(a.featured) ||
        (b.views || 0) - (a.views || 0) ||
        (b.date || "").localeCompare(a.date || ""),
    )
    .slice(0, 10);

  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-rose-500 selection:text-white space-y-16 sm:space-y-20 pb-24">
      {/* SECTION 01: HERO */}
      <InsightsHero breadcrumbs={[{ name: "Insights" }]} currentPath="/insights" />

      {/* SECTION 02: TOP ARTICLES SLIDER */}
      {topPosts.length > 0 && (
        <section aria-labelledby="top-reads-heading" className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
            <h2 id="top-reads-heading" className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight">
              Must-Read <span className="font-normal text-rose-500">Insights</span>
            </h2>
            <p className="text-base sm:text-lg font-light text-zinc-400">
              Our most popular articles, hand-picked to help you run IT and cloud with confidence.
            </p>
          </div>
          <FeaturedCarousel posts={topPosts} />
        </section>
      )}

      {/* SECTION 03: DYNAMIC FILTERABLE GRID */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <InsightsGrid
          initialPosts={allPosts}
          categories={categories}
        />
      </section>

      {/* SECTION 04: NEWSLETTER INSIGHT SUBSCRIPTION */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <NewsletterSubscription className="my-8" />
      </section>

      {/* SECTION 05: CONSULTATION & ARCHITECTURE DISCOVERY CTA */}
      <RepresentativeCTA
        title="Need Technical Guidance On"
        highlightText="Cloud Architecture & MSP?"
        description="Schedule a direct discovery call with our Senior Solutions Architects. We evaluate current infrastructure bottlenecks, security gaps, and FinOps savings opportunities under mutual NDA."
        primaryButtonText="Request Architecture Discovery"
        primaryButtonLink="/request-consultation"
        secondaryButtonText="Explore MSP Pricing"
        secondaryButtonLink="/pricing"
      />
    </div>
  );
}
