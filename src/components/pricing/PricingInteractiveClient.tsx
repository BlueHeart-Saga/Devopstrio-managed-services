"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ALL_PRICING_CATEGORIES,
  MSP_CATEGORIES,
  AI_CATEGORIES,
  FREE_SERVICES_MSP,
  FREE_SERVICES_AI,
  SEAT_BAND_DATA,
  MARKET_COMPARISON_DATA,
  SLA_TIERS_DATA,
  ENGAGEMENT_MODELS_DATA,
  PRICING_FAQS,
  PricingCategory,
} from "@/data/pricingData";
import {
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Clock,
  Laptop,
  Users,
  ChevronDown,
  Calculator,
  Building2,
  Bot,
  Server,
  Layers,
  HelpCircle,
} from "lucide-react";

export function PricingInteractiveClient() {
  const [activePart, setActivePart] = useState<"all" | "msp" | "ai">("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("msp-workplace");
  const [seatCount, setSeatCount] = useState<number>(35);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Seat band discount calculator
  const getDiscountPercent = (count: number) => {
    if (count >= 500) return 20; // Enterprise
    if (count >= 150) return 15;
    if (count >= 25) return 8;
    return 0;
  };

  const discount = getDiscountPercent(seatCount);

  // Base workplace rate for popular "Business" tier is £35
  const baseRate = 35;
  const effectiveRate = seatCount >= 500 ? 28 : Math.round(baseRate * (1 - discount / 100));
  const monthlyTotal = seatCount * effectiveRate;
  const standardTotal = seatCount * baseRate;
  const monthlySavings = standardTotal - monthlyTotal;

  // Filter categories based on activePart
  const visibleCategories =
    activePart === "msp"
      ? MSP_CATEGORIES
      : activePart === "ai"
      ? AI_CATEGORIES
      : ALL_PRICING_CATEGORIES;

  const activeCategoryData = visibleCategories.find((c) => c.id === selectedCategory) || visibleCategories[0];

  return (
    <div className="space-y-24">
      {/* =========================================================================
          PART SWITCHER: All / Part 1 MSP / Part 2 AI
         ========================================================================= */}
      <div className="flex flex-col items-center justify-center gap-4">
        <div className="inline-flex p-1.5 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-xl">
          <button
            onClick={() => {
              setActivePart("all");
              setSelectedCategory("msp-workplace");
            }}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
              activePart === "all"
                ? "bg-rose-500 text-white shadow-[0_0_20px_rgba(244,63,94,0.4)]"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>All Published Services</span>
          </button>
          <button
            onClick={() => {
              setActivePart("msp");
              setSelectedCategory("msp-workplace");
            }}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
              activePart === "msp"
                ? "bg-rose-500 text-white shadow-[0_0_20px_rgba(244,63,94,0.4)]"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Server className="w-4 h-4" />
            <span>Part 1 · Managed Services (MSP)</span>
          </button>
          <button
            onClick={() => {
              setActivePart("ai");
              setSelectedCategory("ai-strategy");
            }}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
              activePart === "ai"
                ? "bg-rose-500 text-white shadow-[0_0_20px_rgba(244,63,94,0.4)]"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Bot className="w-4 h-4" />
            <span>Part 2 · Enterprise AI Solutions</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          SECTION 1: ZERO-COST STARTER SERVICES
         ========================================================================= */}
      <section className="relative">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold tracking-wider uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            <span>Zero-Cost Initial Advisory</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Start Free. Zero Obligation, No Sales Pressure.
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Every engagement starts with free, NDA-covered advice from senior engineers. You see the technical gaps and the fixed price before signing anything.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {(activePart === "ai" ? FREE_SERVICES_AI : FREE_SERVICES_MSP).map((svc) => (
            <div
              key={svc.title}
              className="rounded-2xl bg-zinc-950/70 border border-zinc-800 p-6 flex flex-col justify-between hover:border-rose-500/40 hover:bg-zinc-900/40 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20">
                    {svc.badge}
                  </span>
                  <span className="text-xs text-zinc-500 font-medium">{svc.unit}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{svc.title}</h3>
                <p className="text-xs text-zinc-400 mb-5 leading-relaxed">{svc.description}</p>
                <div className="space-y-2.5 mb-6">
                  {svc.features.map((feat) => (
                    <div key={feat} className="flex items-start gap-2 text-xs text-zinc-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-zinc-800/80">
                <Link
                  href={svc.ctaHref}
                  className="inline-flex items-center justify-between w-full text-xs font-semibold text-rose-400 hover:text-rose-300 group"
                >
                  <span>{svc.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: INTERACTIVE SEAT-BAND CALCULATOR (For Workplace & Security)
         ========================================================================= */}
      {activePart !== "ai" && (
        <section className="relative rounded-3xl bg-gradient-to-b from-zinc-900/90 to-zinc-950/90 border border-zinc-800 p-6 sm:p-10 overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-rose-600/10 blur-[90px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold tracking-wider uppercase">
                <Calculator className="w-3.5 h-3.5 text-rose-400" />
                <span>Volume Discount Calculator</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Transparent Seat-Band Pricing That Scales With You
              </h2>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Per-user rates decrease automatically as your headcount grows. Select your current team size to see instant volume discount tiering across our most popular workplace and security plans.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-300 font-medium">Headcount / Supported Seats:</span>
                  <span className="text-2xl font-bold text-white px-3 py-1 bg-zinc-800 rounded-lg border border-zinc-700">
                    {seatCount} {seatCount === 500 ? "+" : ""} Users
                  </span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={500}
                  step={5}
                  value={seatCount}
                  onChange={(e) => setSeatCount(Number(e.target.value))}
                  className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-rose-500 focus:outline-none"
                />
                <div className="flex justify-between text-[11px] text-zinc-500 font-medium px-1">
                  <span>5 Seats (Min)</span>
                  <span>25 Seats (8% off)</span>
                  <span>150 Seats (15% off)</span>
                  <span>500+ (Enterprise)</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-black/60 border border-zinc-800/90 rounded-2xl p-6 sm:p-7 space-y-5">
              <div className="text-xs uppercase font-bold tracking-wider text-zinc-400">
                Estimated Monthly Investment (Workplace Business Plan)
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl sm:text-5xl font-black text-white">
                  £{effectiveRate}
                </span>
                <span className="text-sm text-zinc-400">/ user / month</span>
              </div>

              <div className="space-y-2 pt-2 border-t border-zinc-800 text-xs text-zinc-300">
                <div className="flex justify-between">
                  <span>Applied Volume Discount:</span>
                  <span className="font-bold text-rose-400">
                    {discount > 0 ? `${discount}% Discount` : "Standard Tier Rate"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Monthly Investment:</span>
                  <span className="font-bold text-white">£{monthlyTotal.toLocaleString()} / mo</span>
                </div>
                {monthlySavings > 0 && (
                  <div className="flex justify-between text-emerald-400 font-semibold">
                    <span>Annual Savings:</span>
                    <span>£{(monthlySavings * 12).toLocaleString()} / year saved</span>
                  </div>
                )}
              </div>

              <Link
                href={`/request-consultation?seats=${seatCount}`}
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(244,63,94,0.3)]"
              >
                <span>Lock in This Tiered Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          SECTION 3: FULL SERVICE TIER BROWSER (Interactive Category Tabs)
         ========================================================================= */}
      <section className="relative">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold tracking-wider uppercase mb-3">
            <Building2 className="w-3.5 h-3.5 text-rose-400" />
            <span>Complete Catalogue</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Explore Published Pricing Across Every Practice
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Select a service practice below to view detailed plans, deliverables, contractual SLA tiers, and transparent pricing.
          </p>
        </div>

        {/* Category Pills Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {visibleCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 ${
                activeCategoryData.id === cat.id
                  ? "bg-rose-500 text-white shadow-[0_0_20px_rgba(244,63,94,0.4)]"
                  : "bg-zinc-900/90 text-zinc-300 hover:text-white hover:bg-zinc-800 border border-zinc-800"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Selected Category Content */}
        {activeCategoryData && (
          <div className="space-y-8 animate-fadeIn">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-bold text-rose-400 uppercase tracking-widest block mb-1">
                {activeCategoryData.categoryTag}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                {activeCategoryData.heading}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {activeCategoryData.intro}
              </p>
            </div>

            {/* Plans Grid */}
            <div className={`grid grid-cols-1 md:grid-cols-2 ${activeCategoryData.plans.length === 3 ? "lg:grid-cols-3" : activeCategoryData.plans.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-2"} gap-6`}>
              {activeCategoryData.plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                    plan.isPopular
                      ? "bg-gradient-to-b from-zinc-900 to-zinc-950 border-2 border-rose-500 shadow-[0_0_30px_rgba(244,63,94,0.25)] relative"
                      : "bg-zinc-950/80 border border-zinc-800 hover:border-zinc-700"
                  }`}
                >
                  {plan.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-bold uppercase tracking-wider shadow-md">
                      {plan.badge}
                    </div>
                  )}

                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">{plan.name}</h4>
                    <p className="text-xs text-zinc-400 mb-6 min-h-[36px]">{plan.description}</p>

                    <div className="mb-6 pb-6 border-b border-zinc-800">
                      {plan.fromPrefix && (
                        <div className="text-[10px] font-bold text-zinc-500 tracking-wider uppercase">
                          FROM
                        </div>
                      )}
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-3xl sm:text-4xl font-extrabold text-white">
                          {plan.price}
                        </span>
                        {plan.billingUnit && (
                          <span className="text-xs text-zinc-400">{plan.billingUnit}</span>
                        )}
                      </div>
                      {plan.minimum && (
                        <div className="text-[11px] text-zinc-400 mt-1">{plan.minimum}</div>
                      )}
                    </div>

                    <div className="space-y-3 mb-6">
                      {plan.leadFeature && (
                        <div className="text-xs font-semibold text-rose-300">
                          {plan.leadFeature}
                        </div>
                      )}
                      {plan.features.map((feat) => (
                        <div key={feat} className="flex items-start gap-2.5 text-xs text-zinc-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-zinc-800/80">
                    <Link
                      href="/request-consultation"
                      className={`inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                        plan.isPopular
                          ? "bg-rose-500 hover:bg-rose-600 text-white shadow-lg"
                          : "bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700"
                      }`}
                    >
                      <span>Choose Plan</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Add-ons table if present */}
            {activeCategoryData.addOns && activeCategoryData.addOns.length > 0 && (
              <div className="rounded-2xl bg-zinc-950/60 border border-zinc-800/80 p-6">
                <h5 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">
                  Available Add-Ons &amp; Modular Extras
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {activeCategoryData.addOns.map((add) => (
                    <div
                      key={add.service}
                      className="flex items-center justify-between p-3 rounded-lg bg-zinc-900/60 border border-zinc-800/60"
                    >
                      <span className="text-zinc-300">{add.service}</span>
                      <span className="font-bold text-white shrink-0 ml-2">{add.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeCategoryData.note && (
              <p className="text-center text-xs text-zinc-500">{activeCategoryData.note}</p>
            )}
          </div>
        )}
      </section>

      {/* =========================================================================
          SECTION 4: FOUR WAYS TO BUY (AI & Managed Services Engagement Models)
         ========================================================================= */}
      <section className="relative rounded-3xl bg-zinc-950/90 border border-zinc-800 p-6 sm:p-10">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold text-rose-400 uppercase tracking-widest block mb-1">
            HOW WE ENGAGE
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Four Ways to Buy. One Standard of Delivery.
          </h2>
          <p className="text-zinc-400 text-sm leading-relaxed">
            Whether you need a fixed-price build, an embedded engineering squad, or a 24/7 managed retainer, our commercial models are built for zero overrun and maximum agility.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ENGAGEMENT_MODELS_DATA.map((model) => (
            <div
              key={model.title}
              className="rounded-2xl bg-black/60 border border-zinc-800 p-6 flex flex-col justify-between"
            >
              <div>
                <h4 className="text-lg font-bold text-white mb-1">{model.title}</h4>
                <div className="text-xs font-semibold text-rose-400 mb-3">{model.tagline}</div>
                <p className="text-xs text-zinc-400 mb-4 leading-relaxed">{model.description}</p>
              </div>
              <div className="pt-3 border-t border-zinc-800 text-[11px] text-zinc-500">
                {model.terms}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: COMPETITIVE MARKET BENCHMARK (Devopstrio vs Local vs National)
         ========================================================================= */}
      <section className="relative rounded-3xl bg-zinc-950/90 border border-zinc-800 p-6 sm:p-10">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold text-rose-400 uppercase tracking-widest block mb-1">
            HOW WE COMPARE
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Local-Firm Pricing. Enterprise-Grade Engineering.
          </h2>
          <p className="text-zinc-400 text-sm leading-relaxed">
            Small local IT providers are affordable but stop at the helpdesk. National MSPs offer broad services but charge hefty premiums and rarely publish prices. Devopstrio delivers both in one unified engagement.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-zinc-800">
                <th className="py-4 px-4 text-zinc-400 font-semibold">Evaluation Criteria</th>
                <th className="py-4 px-4 text-rose-400 font-bold bg-rose-950/20 rounded-t-xl border-x border-t border-rose-500/30">
                  Devopstrio Managed Services
                </th>
                <th className="py-4 px-4 text-zinc-400 font-semibold">Typical Local IT Firm</th>
                <th className="py-4 px-4 text-zinc-400 font-semibold">Typical National MSP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {MARKET_COMPARISON_DATA.map((row) => (
                <tr key={row.criterion} className="hover:bg-zinc-900/30 transition-colors">
                  <td className="py-3.5 px-4 font-medium text-white">{row.criterion}</td>
                  <td className="py-3.5 px-4 font-semibold text-rose-200 bg-rose-950/20 border-x border-rose-500/20">
                    {row.devopstrio}
                  </td>
                  <td className="py-3.5 px-4 text-zinc-400">{row.localFirm}</td>
                  <td className="py-3.5 px-4 text-zinc-400">{row.nationalMsp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-center text-[11px] text-zinc-500 mt-4">
          Market figures based on verified UK managed service provider price lists and industry benchmark guides, November 2026.
        </p>
      </section>

      {/* =========================================================================
          SECTION 6: CONTRACTUAL SLA RESPONSE MATRIX
         ========================================================================= */}
      <section className="relative">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-rose-400 uppercase tracking-widest block mb-1">
            CONTRACTUAL COMMITMENT
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Every Plan Backed by Financially Guaranteed SLAs
          </h2>
          <p className="text-zinc-400 text-sm">
            We don&apos;t hide behind best-effort targets. Our response and resolution times are formally codified in your Master Services Agreement.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SLA_TIERS_DATA.map((sla) => (
            <div
              key={sla.tier}
              className="rounded-2xl bg-zinc-950/80 border border-zinc-800 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="text-[11px] font-bold text-rose-400 uppercase tracking-wider mb-2">
                  {sla.tier}
                </div>
                <div className="text-3xl font-black text-white mb-3">{sla.sla}</div>
                <p className="text-xs text-zinc-400 leading-relaxed">{sla.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: FREQUENTLY ASKED QUESTIONS
         ========================================================================= */}
      <section className="relative max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold tracking-wider uppercase mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-rose-400" />
            <span>Commercial Clarity</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            Pricing &amp; Contract Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {PRICING_FAQS.map((faq, idx) => (
            <div
              key={faq.question}
              className="rounded-xl border border-zinc-800 bg-zinc-950/70 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between p-5 text-left text-sm font-semibold text-white hover:text-rose-300 transition-colors"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-4 h-4 text-zinc-400 transition-transform duration-200 shrink-0 ml-4 ${
                    openFaq === idx ? "rotate-180 text-rose-500" : ""
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-zinc-400 leading-relaxed border-t border-zinc-900">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 8: FINAL CONVERSION BANNER
         ========================================================================= */}
      <section className="relative rounded-3xl bg-gradient-to-r from-red-950/40 via-black to-zinc-950 border border-rose-500/30 p-8 sm:p-12 text-center overflow-hidden">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Ready for Transparent IT &amp; Enterprise AI Management?
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
            Request your free IT &amp; Cloud Assessment today. We evaluate your security perimeter, audit cloud waste, and deliver a fixed monthly quote with zero obligation.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/request-it-assessment"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-[0_0_25px_rgba(244,63,94,0.4)]"
            >
              Request Free IT Assessment
            </Link>
            <Link
              href="/request-consultation"
              className="px-6 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs uppercase tracking-wider border border-zinc-700 transition-all"
            >
              Speak to a Senior Engineer
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
