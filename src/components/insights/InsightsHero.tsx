"use client";

import React from "react";
import dynamic from "next/dynamic";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/ui/Breadcrumbs";

// WebGL butterfly field runs client-side only; a dark placeholder keeps the layout stable while it loads.
const ButterflyDrift = dynamic(() => import("@/components/ui/ButterflyDrift"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-black" />,
});

interface InsightsHeroProps {
  title?: string;
  subtitle?: string;
  /** Optional trail after "Home", e.g. [{ name: "Insights", href: "/insights" }, { name: "Blogs" }]. */
  breadcrumbs?: BreadcrumbItem[];
  /** Page path for the breadcrumb schema, e.g. "/insights/blogs". */
  currentPath?: string;
}

export function InsightsHero({
  title = "Insights",
  subtitle = "Practical guides on cloud, security and IT operations, written by our engineers.",
  breadcrumbs,
  currentPath = "/insights",
}: InsightsHeroProps) {
  return (
    <section className="relative w-full bg-black overflow-hidden border-b border-white/[0.06]">
      {/* Background: drifting butterfly field (reacts to the cursor) */}
      <div className="absolute inset-0">
        <ButterflyDrift
          background="#000000"
          // Fill the hero instead of the component's default 1200x800 minimum
          style={{ minWidth: 0, minHeight: 0, width: "100%", height: "100%" }}
        />
      </div>

      {/* Soft centre shade + bottom fade so the title stays readable and the hero blends into the page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_40%_at_50%_50%,rgba(0,0,0,0.55)_0%,transparent_100%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-black" />

      {/* Breadcrumb: top-left, just under the navbar */}
      {breadcrumbs && (
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
          <Breadcrumbs items={breadcrumbs} currentPath={currentPath} />
        </div>
      )}

      {/* Text ignores the pointer so the butterflies still react underneath it */}
      <div
        className={`pointer-events-none relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-5 pb-20 sm:pb-24 ${
          breadcrumbs ? "pt-12 sm:pt-16" : "pt-16 sm:pt-20"
        }`}
      >
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-light text-white tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
          {title}
        </h1>
        <p className="text-lg sm:text-xl font-light text-zinc-200 leading-relaxed max-w-xl mx-auto drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
