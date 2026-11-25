import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { 
  CheckCircle2, 
  HelpCircle, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  Coins, 
  Sparkles,
  Calculator,
  ChevronRight
} from "lucide-react";
import {
  LONDON_IT_SUPPORT_PRICING_TIERS,
  LONDON_COST_COMPARISON,
  LONDON_IT_SUPPORT_FAQS
} from "@/data/pricingData";

export const metadata: Metadata = {
  title: "IT Support London Pricing Guide 2026 | Devopstrio",
  description:
    "Compare transparent London IT support pricing and per-user tiers. Evaluate outsourced savings, 30-day rolling terms, and sub-15 minute contractual SLAs.",
  alternates: {
    canonical: "/pricing/it-support-london-pricing",
  },
  openGraph: {
    title: "IT Support London Pricing Guide 2026 | Devopstrio",
    description:
      "Compare transparent London IT support pricing and per-user tiers. Evaluate outsourced savings, 30-day rolling terms, and sub-15 minute contractual SLAs.",
    url: "https://msp.devopstrio.co.uk/pricing/it-support-london-pricing",
    siteName: "Devopstrio Managed Services",
    locale: "en_GB",
    type: "website",
  },
};

export default function PricingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://msp.devopstrio.co.uk/pricing/it-support-london-pricing#service",
        "name": "London Managed IT Support",
        "description": "Transparent per-user IT support in London, fast helpdesk triage, and Central London on-site engineer dispatch.",
        "provider": {
          "@id": "https://devopstrio.co.uk/#organization"
        },
        "offers": {
          "@type": "AggregateOffer",
          "priceCurrency": "GBP",
          "lowPrice": "45",
          "highPrice": "110",
          "offerCount": "3"
        }
      },
      {
        "@type": "FAQPage",
        "@id": "https://msp.devopstrio.co.uk/pricing/it-support-london-pricing#faqs",
        "mainEntity": LONDON_IT_SUPPORT_FAQS.map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      }
    ]
  };

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20 selection:bg-rose-500 selection:text-white">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* ─────────────────────────────────────────────────────────────
          SECTION 01: Hero & Pricing Transparency
      ───────────────────────────────────────────────────────────── */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-8 pb-16">
        {/* Ambient glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-400 mb-6">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
          <span className="text-zinc-200 font-medium">IT Support London Pricing</span>
        </nav>

        <div className="max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-rose-500/30 text-xs sm:text-sm font-medium text-rose-400">
            <Coins className="w-4 h-4 text-rose-500" />
            <span>2026 London Market Pricing Benchmark</span>
            <span className="text-zinc-500">|</span>
            <span className="text-zinc-400 font-normal">No Hidden Setup Fees</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight text-white leading-[1.1]">
            Transparent <span className="font-semibold text-rose-500">IT Support London Pricing</span> & Cost Guide
          </h1>

          <p className="text-base sm:text-xl text-zinc-300 font-normal leading-relaxed max-w-3xl">
            How much should managed IT services cost in London? Explore transparent per-user tiers, 30-day rolling contracts, and why outsourced IT saves growing firms up to 65% compared to hiring in-house staff.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-zinc-900/80 border border-white/[0.08] text-xs font-medium text-zinc-300">
              <Clock className="w-4 h-4 text-rose-400" />
              <span>30-Day Rolling Contracts Available</span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-zinc-900/80 border border-white/[0.08] text-xs font-medium text-zinc-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Contractual Financial-Backed SLAs</span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-zinc-900/80 border border-white/[0.08] text-xs font-medium text-zinc-300">
              <Calculator className="w-4 h-4 text-cyan-400" />
              <span>Transparent Per-User Pricing</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 02: Pricing Tiers Grid
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {LONDON_IT_SUPPORT_PRICING_TIERS.map((tier, idx) => (
            <div
              key={idx}
              className={`rounded-3xl p-8 flex flex-col justify-between transition-all relative ${
                tier.popular
                  ? "bg-gradient-to-b from-zinc-900 via-zinc-950 to-black border-2 border-rose-500 shadow-[0_0_40px_rgba(225,29,72,0.25)]"
                  : "bg-zinc-950/80 border border-white/[0.08] hover:border-zinc-700"
              }`}
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className={`text-xs px-3 py-1 rounded-full font-medium border ${tier.badgeColor}`}>
                    {tier.badge}
                  </span>
                  {tier.popular && (
                    <span className="flex items-center gap-1 text-[11px] text-rose-400 font-semibold uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5 text-rose-400" />
                      Best Value
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-xl font-medium text-white">{tier.name}</h3>
                  <p className="text-xs text-zinc-400 font-normal mt-1 leading-relaxed">{tier.description}</p>
                </div>

                <div className="pt-2 border-t border-white/[0.06]">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-light text-white tracking-tight">{tier.priceRange}</span>
                    <span className="text-xs text-zinc-400">{tier.unit}</span>
                  </div>
                  <p className="text-[11px] text-zinc-500 mt-1">Billed monthly • No long-term lock-in</p>
                </div>

                <div className="space-y-3 pt-4 border-t border-white/[0.06]">
                  <p className="text-xs font-semibold text-white uppercase tracking-wider">What&apos;s Included:</p>
                  <ul className="space-y-2.5">
                    {tier.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-8">
                <Link
                  href={tier.ctaHref}
                  className={`w-full py-3.5 px-4 rounded-xl text-center text-xs font-semibold uppercase tracking-wider block transition-all ${
                    tier.popular
                      ? "bg-rose-600 hover:bg-rose-500 text-white shadow-[0_0_20px_rgba(225,29,72,0.4)]"
                      : "bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-white/[0.1]"
                  }`}
                >
                  {tier.ctaText}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 03: In-House IT vs Outsourced MSP Cost Comparison
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-16">
        <div className="max-w-3xl space-y-4 mb-10">
          <span className="text-xs uppercase font-semibold tracking-wider text-rose-500">
            Financial Analysis & ROI
          </span>
          <h2 className="text-2xl sm:text-4xl font-light text-white tracking-tight">
            Cost of In-House IT vs. <span className="font-normal text-rose-500">Devopstrio Managed IT</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
            Hiring and retaining senior IT talent in London is expensive. See how our fully managed operational model delivers a full team of senior architects for a fraction of the cost of one senior hire.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-zinc-950/60">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-900/90 text-xs uppercase tracking-wider text-zinc-400 border-b border-white/[0.08]">
              <tr>
                <th className="py-4 px-6 font-semibold">Expense Component</th>
                <th className="py-4 px-6 font-semibold text-zinc-300">In-House IT Team (London)</th>
                <th className="py-4 px-6 font-semibold text-rose-400">Devopstrio Managed Partnership</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-xs sm:text-sm text-zinc-300">
              {LONDON_COST_COMPARISON.map((row, idx) => (
                <tr key={idx} className="hover:bg-zinc-900/40 transition-colors">
                  <td className="py-4 px-6 font-medium text-white">{row.item}</td>
                  <td className="py-4 px-6 text-zinc-400">{row.inHouse}</td>
                  <td className="py-4 px-6 font-semibold text-rose-400">{row.outsourced}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 04: Key Pricing FAQs
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-16 border-t border-white/[0.06]">
        <div className="max-w-3xl space-y-4 mb-10">
          <span className="text-xs uppercase font-semibold tracking-wider text-rose-500">
            Transparent Answers
          </span>
          <h2 className="text-2xl sm:text-4xl font-light text-white tracking-tight">
            Frequently Asked Questions About IT Support Costs
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LONDON_IT_SUPPORT_FAQS.map((faq, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-zinc-950/70 border border-white/[0.06] space-y-2">
              <h3 className="text-base font-medium text-white flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{faq.question}</span>
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 05: Bottom Assessment CTA
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-zinc-950 border border-rose-500/30 text-center space-y-6">
          <div className="max-w-2xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-4xl font-light text-white tracking-tight">
              Get an Exact Custom Quote for Your Team
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
              Request a fast 15-minute scoping call. We will review your current seat count, infrastructure complexity, and provide a binding fixed-fee proposal within 24 hours.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/request-it-assessment"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-medium text-sm transition-all shadow-[0_0_20px_rgba(225,29,72,0.4)]"
            >
              Get Free Instant Quote
            </Link>
            <Link
              href="/service-finder"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-white/[0.1] font-medium text-sm transition-colors"
            >
              Use Interactive Service Finder
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
