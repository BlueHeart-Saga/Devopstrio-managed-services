import React from "react";
import { Metadata } from "next";
import { PricingHero } from "@/components/pricing/PricingHero";
import { PricingInteractiveClient } from "@/components/pricing/PricingInteractiveClient";
import { PRICING_FAQS } from "@/data/pricingData";

export const metadata: Metadata = {
  title: "Managed Services Pricing Guide 2026 | Devopstrio",
  description:
    "Explore 100% published 2026 managed IT, cloud, DevOps, and cybersecurity pricing. Transparent per-user and tiered rates with contractual SLAs and zero surprises.",
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    title: "Managed Services Pricing Guide 2026 | Devopstrio",
    description:
      "Explore 100% published 2026 managed IT, cloud, DevOps, and cybersecurity pricing. Transparent per-user and tiered rates with contractual SLAs and zero surprises.",
    url: "https://msp.devopstrio.co.uk/pricing",
    type: "website",
  },
};

export default function PricingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://msp.devopstrio.co.uk/pricing#workplace-it",
        "name": "Managed Workplace IT Services",
        "description": "Comprehensive workplace IT management, device fleet monitoring, remote helpdesk, and Microsoft 365 administration.",
        "provider": {
          "@id": "https://devopstrio.co.uk/#organization"
        },
        "offers": {
          "@type": "AggregateOffer",
          "priceCurrency": "GBP",
          "lowPrice": "32",
          "highPrice": "75",
          "offerCount": "3",
          "offers": [
            {
              "@type": "Offer",
              "name": "Workplace IT Essentials",
              "price": "32",
              "priceCurrency": "GBP",
              "priceSpecification": {
                "@type": "UnitPriceSpecification",
                "price": "32",
                "priceCurrency": "GBP",
                "unitCode": "MON",
                "unitText": "user/month"
              }
            },
            {
              "@type": "Offer",
              "name": "Workplace IT Advanced",
              "price": "55",
              "priceCurrency": "GBP",
              "priceSpecification": {
                "@type": "UnitPriceSpecification",
                "price": "55",
                "priceCurrency": "GBP",
                "unitCode": "MON",
                "unitText": "user/month"
              }
            },
            {
              "@type": "Offer",
              "name": "Workplace IT Complete",
              "price": "75",
              "priceCurrency": "GBP",
              "priceSpecification": {
                "@type": "UnitPriceSpecification",
                "price": "75",
                "priceCurrency": "GBP",
                "unitCode": "MON",
                "unitText": "user/month"
              }
            }
          ]
        }
      },
      {
        "@type": "Service",
        "@id": "https://msp.devopstrio.co.uk/pricing#cloud-operations",
        "name": "Managed Cloud Operations",
        "description": "Enterprise cloud operations across AWS, Azure, and Google Cloud with continuous FinOps cost optimization and 24/7 SRE support.",
        "provider": {
          "@id": "https://devopstrio.co.uk/#organization"
        },
        "offers": {
          "@type": "AggregateOffer",
          "priceCurrency": "GBP",
          "lowPrice": "650",
          "highPrice": "2850",
          "offerCount": "3",
          "offers": [
            {
              "@type": "Offer",
              "name": "Cloud Operations Essentials",
              "price": "650",
              "priceCurrency": "GBP"
            },
            {
              "@type": "Offer",
              "name": "Cloud Operations Advanced",
              "price": "1450",
              "priceCurrency": "GBP"
            },
            {
              "@type": "Offer",
              "name": "Cloud Operations Complete",
              "price": "2850",
              "priceCurrency": "GBP"
            }
          ]
        }
      },
      {
        "@type": "Service",
        "@id": "https://msp.devopstrio.co.uk/pricing#cybersecurity-soc",
        "name": "Managed Cybersecurity & SOC",
        "description": "Round-the-clock SOC defense, automated MDR threat containment, and continuous Cyber Essentials compliance.",
        "provider": {
          "@id": "https://devopstrio.co.uk/#organization"
        },
        "offers": {
          "@type": "AggregateOffer",
          "priceCurrency": "GBP",
          "lowPrice": "25",
          "highPrice": "65",
          "offerCount": "3"
        }
      },
      {
        "@type": "FAQPage",
        "@id": "https://msp.devopstrio.co.uk/pricing#faqs",
        "mainEntity": PRICING_FAQS.map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer,
          },
        })),
      }
    ]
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

