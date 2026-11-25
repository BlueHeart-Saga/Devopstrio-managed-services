import React from "react";
import { Metadata } from "next";
import { PricingHero } from "@/components/pricing/PricingHero";
import { PricingInteractiveClient } from "@/components/pricing/PricingInteractiveClient";
import { PRICING_FAQS, MSP_CATEGORIES } from "@/data/pricingData";

export const metadata: Metadata = {
  title: "Managed Services Pricing Guide 2026 | Devopstrio",
  description:
    "Explore 100% published managed IT, cloud, DevOps, and cybersecurity pricing for 2026. Transparent per-user rates with contractual SLAs and zero hidden fees.",
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    title: "Managed Services Pricing Guide 2026 | Devopstrio",
    description:
      "Explore 100% published managed IT, cloud, DevOps, and cybersecurity pricing for 2026. Transparent per-user rates with contractual SLAs and zero hidden fees.",
    url: "https://msp.devopstrio.co.uk/pricing",
    type: "website",
  },
};

/**
 * Extract a numeric GBP price string from a plan price field.
 * Returns null for non-numeric prices such as "Custom" or percentage-based pricing.
 */
function extractGbpPrice(priceStr: string): string | null {
  const cleaned = priceStr.replace(/[£,]/g, "").trim();
  const num = parseFloat(cleaned);
  return isNaN(num) ? null : String(num);
}

/**
 * Build a Service JSON-LD node from a pricing category.
 * Uses the actual plan data so schema prices always match the page.
 */
function buildServiceSchema(category: (typeof MSP_CATEGORIES)[number]) {
  const numericPlans = category.plans
    .map((plan) => {
      const price = extractGbpPrice(plan.price);
      if (!price) return null;
      return {
        "@type": "Offer",
        name: `${category.name} — ${plan.name}`,
        price,
        priceCurrency: "GBP",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price,
          priceCurrency: "GBP",
          unitCode: "MON",
          unitText: plan.billingUnit,
        },
      };
    })
    .filter(Boolean);

  const prices = numericPlans
    .map((o) => o && parseFloat(o.price))
    .filter((n): n is number => n !== null && !isNaN(n));

  const service: Record<string, unknown> = {
    "@type": "Service",
    "@id": `https://msp.devopstrio.co.uk/pricing#${category.id}`,
    name: category.name,
    description: category.intro,
    provider: {
      "@id": "https://devopstrio.co.uk/#organization",
    },
  };

  if (numericPlans.length > 0 && prices.length > 0) {
    service.offers = {
      "@type": "AggregateOffer",
      priceCurrency: "GBP",
      lowPrice: String(Math.min(...prices)),
      highPrice: String(Math.max(...prices)),
      offerCount: String(numericPlans.length),
      offers: numericPlans,
    };
  }

  return service;
}

export default function PricingPage() {
  const serviceSchemas = MSP_CATEGORIES.map(buildServiceSchema);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...serviceSchemas,
      {
        "@type": "FAQPage",
        "@id": "https://msp.devopstrio.co.uk/pricing#faqs",
        mainEntity: PRICING_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="relative min-h-screen bg-black text-white pb-24 overflow-hidden">
      {/* JSON-LD Structured Data — generated from pricingData.ts so schema always matches page */}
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
