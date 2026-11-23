import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { PricingInteractiveClient } from "@/components/pricing/PricingInteractiveClient";
import { Sparkles, ShieldCheck, Clock, CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Devopstrio Pricing Guide 2026 | Transparent Managed Services & Enterprise AI",
  description:
    "Published, transparent prices for every Devopstrio service: managed IT, security, cloud, DevOps and FinOps from msp.devopstrio.co.uk, and AI strategy, solutions, agents, MLOps and products from ai.devopstrio.co.uk.",
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    title: "Devopstrio Pricing Guide 2026 | Flat, Transparent Pricing for Managed Services and Enterprise AI",
    description:
      "Every Devopstrio service and product with published prices: managed IT, security, cloud, DevOps, FinOps, and enterprise AI solutions.",
    url: "https://devopstrio.co.uk/pricing",
    type: "website",
  },
};

export default function PricingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "PriceSpecification",
    "name": "Devopstrio Pricing Guide 2026",
    "description": "Flat, transparent enterprise pricing for Managed Services and Enterprise AI.",
    "priceCurrency": "GBP",
    "minPrice": "0",
    "provider": {
      "@type": "Organization",
      "name": "Devopstrio",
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
        <nav className="flex items-center gap-2 text-sm font-light tracking-wide text-zinc-400 mb-10">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <span className="text-zinc-600">/</span>
          <span className="text-zinc-200">Pricing Guide 2026</span>
        </nav>

        {/* HERO SECTION - Elegant, Thin Font Matching Home Page */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-normal tracking-widest uppercase mb-6">
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            <span>Official Devopstrio Pricing Guide · 2026 Edition</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white tracking-wide leading-[1.2] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)] mb-6">
            Flat, Transparent Pricing for{" "}
            <span className="font-normal text-rose-500">Managed Services</span>{" "}
            and{" "}
            <span className="font-normal text-rose-500">Enterprise AI.</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-zinc-300 font-light leading-relaxed tracking-wide max-w-3xl mx-auto mb-6">
            Every service published with upfront, guaranteed rates. Zero hidden ticket fees, zero lock-in, and contractual senior-engineer response times.
          </p>

          <p className="text-sm font-light text-zinc-400 tracking-wide mb-10">
            Published rates in GBP, ex-VAT, on 12-month rolling terms · Serving London, UK, US &amp; Global Enterprises
          </p>

          {/* Key Value Badges - Clean, Viewable, Thin Font */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-sm font-light text-zinc-200">
            <div className="flex items-center gap-2 bg-zinc-950/80 px-4 py-2 rounded-full border border-zinc-800/80 shadow-sm">
              <CheckCircle2 className="w-4 h-4 text-rose-400" />
              <span>100% Published Rates</span>
            </div>
            <div className="flex items-center gap-2 bg-zinc-950/80 px-4 py-2 rounded-full border border-zinc-800/80 shadow-sm">
              <Clock className="w-4 h-4 text-rose-400" />
              <span>Contractual P1 &lt; 15m SLA</span>
            </div>
            <div className="flex items-center gap-2 bg-zinc-950/80 px-4 py-2 rounded-full border border-zinc-800/80 shadow-sm">
              <ShieldCheck className="w-4 h-4 text-rose-400" />
              <span>Zero Ticket or Call-Out Fees</span>
            </div>
            <div className="flex items-center gap-2 bg-zinc-950/80 px-4 py-2 rounded-full border border-zinc-800/80 shadow-sm">
              <CheckCircle2 className="w-4 h-4 text-rose-400" />
              <span>100% Client Root Ownership</span>
            </div>
          </div>
        </div>

        {/* INTERACTIVE PRICING CLIENT (Part Switcher, Calculator, Catalogue, Comparison & FAQs) */}
        <PricingInteractiveClient />
      </div>
    </div>
  );
}
