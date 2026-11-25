import React from "react";
import { Metadata } from "next";
import { PricingHero } from "@/components/pricing/PricingHero";
import { PricingInteractiveClient } from "@/components/pricing/PricingInteractiveClient";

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
    <div className="relative min-h-screen bg-black text-white pb-24 overflow-hidden">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ULTRA-CLEAN FULL-SCREEN HERO WITH REACT BITS GRIDSCAN UI BACKGROUND */}
      <PricingHero />

      {/* INTERACTIVE PRICING CLIENT (Part Switcher, Calculator, Catalogue, Comparison & FAQs) */}
      <div id="pricing-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-2 sm:pt-4 scroll-mt-20">
        <PricingInteractiveClient />
      </div>
    </div>
  );
}

