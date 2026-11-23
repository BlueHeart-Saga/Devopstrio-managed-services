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
        <nav className="flex items-center gap-2 text-xs text-zinc-400 mb-8">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <span className="text-zinc-200">Pricing Guide 2026</span>
        </nav>

        {/* HERO SECTION - Matched to official Devopstrio Pricing Guide 2026 */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold tracking-wider uppercase mb-5">
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            <span>Official Devopstrio Pricing Guide · November 2026</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white mb-6 leading-tight">
            Flat, Transparent Pricing for <span className="text-rose-500">Managed Services</span> and <span className="text-rose-500">Enterprise AI.</span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-3xl mx-auto mb-4">
            Every Devopstrio service and product with published prices: managed IT, security, cloud, DevOps and FinOps from <span className="text-white font-medium">msp.devopstrio.co.uk</span>, and AI strategy, solutions, agents, MLOps and products from <span className="text-white font-medium">ai.devopstrio.co.uk</span>.
          </p>

          <p className="text-xs text-zinc-500 mb-8">
            All prices in GBP, excluding VAT, on a 12-month term unless stated · London · US · India
          </p>

          {/* Key Value Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs text-zinc-300">
            <div className="flex items-center gap-1.5 bg-zinc-900/80 px-3.5 py-1.5 rounded-full border border-zinc-800">
              <CheckCircle2 className="w-3.5 h-3.5 text-rose-400" />
              <span>100% Published Rates Online</span>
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
              <span>100% Client Root Ownership (No Lock-In)</span>
            </div>
          </div>
        </div>

        {/* INTERACTIVE PRICING CLIENT (Part Switcher, Calculator, Catalogue, Comparison & FAQs) */}
        <PricingInteractiveClient />
      </div>
    </div>
  );
}
