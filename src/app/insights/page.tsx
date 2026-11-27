import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { insightsApi, TransformedPost } from "@/lib/insightsApi";
import { FeaturedCarousel } from "@/components/insights/FeaturedCarousel";
import { InsightsGrid } from "@/components/insights/InsightsGrid";
import { InsightsHero } from "@/components/insights/InsightsHero";
import { NewsletterSubscription } from "@/components/NewsletterSubscription";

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
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-12">
        <div className="relative rounded-3xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border border-rose-500/30 p-8 sm:p-12 lg:p-16 overflow-hidden">
          <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-2xl space-y-6 relative z-10">
            <span className="text-xs font-mono uppercase tracking-widest text-rose-400 font-semibold block">
              Architectural Advisory &amp; Operations
            </span>
            <h3 className="text-3xl sm:text-4xl font-light text-white tracking-wide leading-snug">
              Need technical guidance on your cloud architecture or MSP support?
            </h3>
            <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
              Schedule a direct discovery call with our Senior Solutions Architects. We evaluate current infrastructure bottlenecks, security gaps, and FinOps savings opportunities under mutual NDA.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/request-consultation"
                className="px-8 py-4 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-semibold shadow-[0_0_20px_rgba(225,29,72,0.4)] transition-all flex items-center gap-2 group cursor-pointer"
              >
                <span>Request Architecture Discovery</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/pricing"
                className="px-8 py-4 rounded-full bg-zinc-900 hover:bg-zinc-800 text-white text-xs sm:text-sm font-semibold border border-white/[0.1] transition-all cursor-pointer"
              >
                View MSP Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
