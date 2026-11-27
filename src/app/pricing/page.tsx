import React from "react";
import { Metadata } from "next";
import { PricingHero } from "@/components/pricing/PricingHero";
import { PricingInteractiveClient } from "@/components/pricing/PricingInteractiveClient";
import { PRICING_FAQS, MSP_CATEGORIES } from "@/data/pricingData";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { RepresentativeCTA } from "@/components/ui/RepresentativeCTA";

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
 * Extract a numeric GBP price string from a price field.
 * Returns null for non-numeric prices such as "Custom" or percentage-based pricing.
 */
function extractGbpPrice(priceStr?: string): string | null {
  if (!priceStr || priceStr.includes("%")) return null;
  const match = priceStr.match(/£\s*([\d,]+(?:\.\d+)?)/);
  if (match) {
    return match[1].replace(/,/g, "");
  }
  const cleaned = priceStr.replace(/[£,]/g, "").trim();
  const directMatch = cleaned.match(/^\d+(?:\.\d+)?/);
  return directMatch ? directMatch[0] : null;
}

/**
 * Extract an explicit minimum monthly fee amount from a plan's minimum string.
 * Returns null if the plan has no explicit GBP fee (e.g. threshold note without minimum).
 */
function extractMinimumFee(minStr?: string): string | null {
  if (!minStr) return null;
  const match = minStr.match(/minimum\s*£\s*([\d,]+)/i);
  return match ? match[1].replace(/,/g, "") : null;
}

/**
 * Check if a plan is percentage-based.
 */
function isPercentagePlan(price: string, billingUnit: string): boolean {
  return (
    price.includes("%") ||
    billingUnit.includes("%") ||
    billingUnit.toLowerCase().startsWith("of ")
  );
}

/**
 * Build a Service JSON-LD node from a pricing category.
 * Uses the actual plan data so schema prices always match the page.
 */
function buildServiceSchema(category: (typeof MSP_CATEGORIES)[number]) {
  const allOffers = category.plans.map((plan) => {
    const isPercent = isPercentagePlan(plan.price, plan.billingUnit);

    if (isPercent) {
      const minFee = extractMinimumFee(plan.minimum);
      const desc = plan.minimum
        ? `${plan.price} ${plan.billingUnit}, ${plan.minimum}`
        : `${plan.price} ${plan.billingUnit}`;

      if (minFee) {
        return {
          "@type": "Offer",
          name: `${category.name} — ${plan.name}`,
          description: desc,
          price: minFee,
          priceCurrency: "GBP",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: minFee,
            priceCurrency: "GBP",
            unitText: "minimum per month",
          },
        };
      }

      // Percentage plan without a fixed minimum fee (e.g. Gain Share)
      return {
        "@type": "Offer",
        name: `${category.name} — ${plan.name}`,
        description: desc,
      };
    }

    const gbpPrice = extractGbpPrice(plan.price);
    if (!gbpPrice) {
      // E.g. "Custom" pricing tier
      return {
        "@type": "Offer",
        name: `${category.name} — ${plan.name}`,
        description: plan.description,
      };
    }

    return {
      "@type": "Offer",
      name: `${category.name} — ${plan.name}`,
      description: plan.description,
      price: gbpPrice,
      priceCurrency: "GBP",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: gbpPrice,
        priceCurrency: "GBP",
        unitCode: "MON",
        unitText: plan.billingUnit,
      },
    };
  });

  const validPrices = allOffers
    .map((o) => (o && "price" in o && typeof o.price === "string" ? parseFloat(o.price) : null))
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

  if (validPrices.length > 0) {
    service.offers = {
      "@type": "AggregateOffer",
      priceCurrency: "GBP",
      lowPrice: String(Math.min(...validPrices)),
      highPrice: String(Math.max(...validPrices)),
      offerCount: String(allOffers.length),
      offers: allOffers,
    };
  } else if (allOffers.length > 0) {
    service.offers = allOffers;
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
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 relative z-10">
        <Breadcrumbs currentPath="/pricing" items={[{ name: "Pricing" }]} />
      </div>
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

      {/* Representative CTA */}
      <div className="relative z-10 pt-12">
        <RepresentativeCTA
          title="Transparent Pricing With Zero"
          highlightText="Hidden Surprises."
          description="Request a tailored scope assessment with our certified architects to calculate exact monthly billing for your users, cloud infrastructure, and enterprise SLAs."
          primaryButtonText="Request Scope Assessment"
          primaryButtonLink="/request-it-assessment"
          secondaryButtonText="Book Architecture Call"
          secondaryButtonLink="/request-consultation"
        />
      </div>
    </div>
    </>
  );
}
