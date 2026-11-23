import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { PricingInteractiveClient } from "@/components/pricing/PricingInteractiveClient";
import { Sparkles, ShieldCheck, Clock, CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Managed Services Pricing Guide 2026 | Transparent IT & Cloud Pricing | Devopstrio",
  description:
    "Published, transparent prices for every Devopstrio managed service. Workplace IT from £25/user, 24/7 SOC from £12/user, Managed Cloud from 10%, FinOps cost reduction, and free architecture assessments.",
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    title: "Managed Services Pricing Guide 2026 | Transparent IT & Cloud Pricing | Devopstrio",
    description:
      "Published, transparent prices for every Devopstrio managed service. Workplace IT, 24/7 SOC, Managed Cloud, FinOps, DevOps, and Free Assessments.",
    url: "https://devopstrio.co.uk/pricing",
    type: "website",
  },
};

export default function PricingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "PriceSpecification",
    "name": "Devopstrio Managed Services Pricing 2026",
    "description": "Published, transparent enterprise pricing for Workplace IT, Co-Managed IT, Cybersecurity SOC, Managed Cloud, FinOps, and SRE operations.",
    "priceCurrency": "GBP",
    "minPrice": "0",
    "provider": {
      "@type": "Organization",
      "name": "Devopstrio Managed Services",
      "url": "https://devopstrio.co.uk",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "128 City Road",
        "addressLocality": "London",
        "postalCode": "EC1V 2NX",
        "addressCountry": "GB",
      },
    },
  };

  return (
    <div className="relative min-h-screen bg-black text-white pt-24 pb-20 overflow-hidden">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Atmospheric Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[850px] h-[400px] bg-gradient-to-b from-rose-600/15 via-rose-500/5 to-transparent blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-zinc-400 mb-8">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <span className="text-zinc-200">Pricing</span>
        </nav>

        {/* HERO SECTION */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold tracking-wider uppercase mb-5">
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            <span>Official Managed Services Pricing Guide · 2026</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white mb-6 leading-tight">
            We Manage Your <span className="text-rose-500">Technology.</span><br />
            You Focus on Growth.
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-3xl mx-auto mb-8">
            Published, transparent prices for every Devopstrio service: free assessments, workplace &amp; co-managed IT, Microsoft 365, 24/7 SOC, cloud architecture, Azure migration, managed cloud, Kubernetes, DevOps, FinOps, and AI operations.
          </p>

          {/* Key Value Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs text-zinc-300">
            <div className="flex items-center gap-1.5 bg-zinc-900/80 px-3.5 py-1.5 rounded-full border border-zinc-800">
              <CheckCircle2 className="w-3.5 h-3.5 text-rose-400" />
              <span>Published Rates Across All Tiers</span>
            </div>
            <div className="flex items-center gap-1.5 bg-zinc-900/80 px-3.5 py-1.5 rounded-full border border-zinc-800">
              <Clock className="w-3.5 h-3.5 text-rose-400" />
              <span>Contractual P1 &lt; 15 Min SLA</span>
            </div>
            <div className="flex items-center gap-1.5 bg-zinc-900/80 px-3.5 py-1.5 rounded-full border border-zinc-800">
              <ShieldCheck className="w-3.5 h-3.5 text-rose-400" />
              <span>Zero Ticket or Call-Out Fees</span>
            </div>
            <div className="flex items-center gap-1.5 bg-zinc-900/80 px-3.5 py-1.5 rounded-full border border-zinc-800">
              <CheckCircle2 className="w-3.5 h-3.5 text-rose-400" />
              <span>100% Client Root Ownership</span>
            </div>
          </div>
        </div>

        {/* INTERACTIVE PRICING CLIENT (Tabs, Calculator, Comparison & FAQs) */}
        <PricingInteractiveClient />
      </div>
    </div>
  );
}
