import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { Sparkles, BookOpen, ArrowRight, ShieldCheck, Terminal, Layers } from "lucide-react";
import { insightsApi, TransformedPost } from "@/lib/insightsApi";
import { FeaturedHighlight } from "@/components/insights/FeaturedHighlight";
import { InsightsGrid } from "@/components/insights/InsightsGrid";

export const metadata: Metadata = {
  title: "Managed Cloud & IT Insights | Engineering Publications | Devopstrio MSP",
  description: "Explore engineering deep-dives, cloud architecture benchmarks, SRE runbooks, FinOps playbooks, and cybersecurity operational insights by Devopstrio Managed Services specialists.",
  alternates: {
    canonical: "https://msp.devopstrio.co.uk/insights",
  },
  openGraph: {
    title: "Managed Cloud & IT Insights | Devopstrio MSP",
    description: "Explore engineering deep-dives, cloud architecture benchmarks, SRE runbooks, FinOps playbooks, and cybersecurity operational insights by Devopstrio Managed Services specialists.",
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

  // Top featured post
  const featuredPost = allPosts.find((p) => p.featured) || allPosts[0] || null;

  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-rose-500 selection:text-white space-y-16 sm:space-y-20 pb-24">
      {/* SECTION 01: HERO HEADER */}
      <section className="pt-12 sm:pt-16 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-400 text-xs sm:text-sm font-mono uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          <span>Knowledge &amp; Engineering Operations</span>
        </div>

        <div className="max-w-4xl space-y-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light text-white tracking-tight leading-[1.08]">
            Technical Intelligence &amp;{" "}
            <span className="font-normal text-rose-500">Cloud Operations</span> Insights
          </h1>
          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed max-w-2xl">
            SRE incident runbooks, enterprise cloud architecture benchmarks, FinOps cost telemetry, and 24/7 managed operations playbooks written directly by Devopstrio practitioners.
          </p>
        </div>

        {/* Quick Topics Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 text-xs font-mono text-zinc-400">
          <span className="text-zinc-500">Key Themes:</span>
          {["Azure Governance", "AWS Infrastructure", "GCP Migration", "Kubernetes", "FinOps", "24/7 SOC"].map((tag) => (
            <span key={tag} className="px-2.5 py-1 rounded-md bg-zinc-900 border border-white/[0.08] text-zinc-300">
              {tag}
            </span>
          ))}
        </div>
      </section>

      {/* SECTION 02: FEATURED HERO HIGHLIGHT */}
      {featuredPost && (
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <FeaturedHighlight post={featuredPost} />
        </section>
      )}

      {/* SECTION 03: DYNAMIC FILTERABLE GRID */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl sm:text-3xl font-light text-white tracking-wide">
              All Publications &amp; <span className="font-normal text-rose-500">Articles</span>
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 font-normal mt-1">
              Browse technical resources across all operational domains and cloud providers.
            </p>
          </div>
        </div>

        <InsightsGrid
          initialPosts={allPosts}
          categories={categories}
        />
      </section>

      {/* SECTION 04: CONSULTATION & ARCHITECTURE DISCOVERY CTA */}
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
