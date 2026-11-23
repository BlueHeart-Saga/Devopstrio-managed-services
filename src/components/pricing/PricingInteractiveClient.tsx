"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ALL_PRICING_CATEGORIES,
  MSP_CATEGORIES,
  AI_CATEGORIES,
  FREE_SERVICES_MSP,
  FREE_SERVICES_AI,
  MARKET_COMPARISON_DATA,
  SLA_TIERS_DATA,
  ENGAGEMENT_MODELS_DATA,
  PRICING_FAQS,
} from "@/data/pricingData";
import {
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Clock,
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
    if (count >= 500) return 20;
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
    <div className="space-y-28">
      {/* =========================================================================
          PART SWITCHER: All / Part 1 MSP / Part 2 AI
         ========================================================================= */}
      <div className="flex flex-col items-center justify-center gap-4">
        <div className="inline-flex p-1.5 rounded-full bg-zinc-950 border border-zinc-800/80 shadow-2xl backdrop-blur-sm">
          <button
            onClick={() => {
              setActivePart("all");
              setSelectedCategory("msp-workplace");
            }}
            className={`px-6 py-2.5 rounded-full text-sm font-light tracking-wide transition-all duration-200 flex items-center gap-2 ${
              activePart === "all"
                ? "bg-rose-500 text-white shadow-[0_0_24px_rgba(244,63,94,0.4)]"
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
            className={`px-6 py-2.5 rounded-full text-sm font-light tracking-wide transition-all duration-200 flex items-center gap-2 ${
              activePart === "msp"
                ? "bg-rose-500 text-white shadow-[0_0_24px_rgba(244,63,94,0.4)]"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Server className="w-4 h-4" />
            <span>Part 1 · Managed Services</span>
          </button>
          <button
            onClick={() => {
              setActivePart("ai");
              setSelectedCategory("ai-strategy");
            }}
            className={`px-6 py-2.5 rounded-full text-sm font-light tracking-wide transition-all duration-200 flex items-center gap-2 ${
              activePart === "ai"
                ? "bg-rose-500 text-white shadow-[0_0_24px_rgba(244,63,94,0.4)]"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Bot className="w-4 h-4" />
            <span>Part 2 · Enterprise AI</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          SECTION 1: ZERO-COST STARTER SERVICES (Advisory & Architectural Audit)
         ========================================================================= */}
      <section className="relative">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-normal tracking-widest uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            <span>Zero-Cost Initial Advisory</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide mb-4 leading-tight">
            Start Free. Zero Obligation, Pure Engineering Clarity.
          </h2>
          <p className="text-zinc-300 text-base sm:text-lg font-light leading-relaxed tracking-wide">
            Every partnership begins with senior-led, confidential advisory. Discover your infrastructure gaps, cloud savings potential, and fixed monthly roadmap before committing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {(activePart === "ai" ? FREE_SERVICES_AI : FREE_SERVICES_MSP).map((svc) => (
            <div
              key={svc.title}
              className="group relative overflow-hidden rounded-2xl bg-zinc-950/80 border border-zinc-800/80 p-7 flex flex-col justify-between hover:border-rose-500/40 hover:bg-zinc-900/30 transition-all duration-300"
            >
              {/* Subtle top-right ambient glow on hover */}
              <div
                className="absolute -top-16 -right-16 w-44 h-44 rounded-full bg-gradient-to-br from-rose-600/20 via-rose-500/10 to-transparent blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-normal uppercase tracking-wider px-3 py-1 rounded-full bg-rose-500/10 text-rose-300 border border-rose-500/20">
                    {svc.badge}
                  </span>
                  <span className="text-sm text-zinc-400 font-light">{svc.unit}</span>
                </div>
                <h3 className="text-xl font-light text-white tracking-wide mb-3">{svc.title}</h3>
                <p className="text-sm font-light text-zinc-300 mb-6 leading-relaxed">{svc.description}</p>
                <div className="space-y-3 mb-8">
                  {svc.features.map((feat) => (
                    <div key={feat} className="flex items-start gap-2.5 text-sm font-light text-zinc-300">
                      <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-5 border-t border-zinc-800/80">
                <Link
                  href={svc.ctaHref}
                  className="inline-flex items-center justify-between w-full text-sm font-normal text-rose-400 hover:text-rose-300 group tracking-wide"
                >
                  <span>{svc.ctaText}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: SEAT-BAND VOLUME CALCULATOR
         ========================================================================= */}
      {activePart !== "ai" && (
        <section className="relative rounded-3xl bg-gradient-to-b from-zinc-950 to-black border border-zinc-800/80 p-8 sm:p-12 overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-rose-600/10 blur-[120px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-normal tracking-widest uppercase">
                <Calculator className="w-3.5 h-3.5 text-rose-400" />
                <span>Volume Discount Calculator</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-light text-white tracking-wide leading-tight">
                Predictable Seat-Band Pricing That Scales With You
              </h2>
              <p className="text-zinc-300 text-base font-light leading-relaxed tracking-wide">
                Per-user investment decreases automatically as your team expands. Slide to calculate guaranteed monthly rates across our workplace support and security tiers.
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex items-center justify-between text-base">
                  <span className="text-zinc-300 font-light tracking-wide">Supported Headcount / Seats:</span>
                  <span className="text-2xl font-light text-white px-4 py-1.5 bg-zinc-900 rounded-xl border border-zinc-800">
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
                  className="w-full h-2.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-rose-500 focus:outline-none"
                />
                <div className="flex justify-between text-xs sm:text-sm text-zinc-400 font-light px-1">
                  <span>5 Users (Min)</span>
                  <span>25 Users (8% off)</span>
                  <span>150 Users (15% off)</span>
                  <span>500+ (Custom Enterprise)</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-zinc-950/90 border border-zinc-800 rounded-2xl p-7 sm:p-8 space-y-6">
              <div className="text-xs uppercase font-normal tracking-widest text-zinc-400">
                Workplace Business Tier Investment
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl sm:text-6xl font-light tracking-tight text-white">
                  £{effectiveRate}
                </span>
                <span className="text-sm font-light text-zinc-400">/ user / month</span>
              </div>

              <div className="space-y-3 pt-4 border-t border-zinc-800/80 text-sm font-light text-zinc-300">
                <div className="flex justify-between">
                  <span>Volume Savings Applied:</span>
                  <span className="font-normal text-rose-400">
                    {discount > 0 ? `${discount}% Flat Discount` : "Standard Rate"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Total Monthly Investment:</span>
                  <span className="font-normal text-white">£{monthlyTotal.toLocaleString()} / mo</span>
                </div>
                {monthlySavings > 0 && (
                  <div className="flex justify-between text-emerald-400 font-normal">
                    <span>Guaranteed Annual Savings:</span>
                    <span>£{(monthlySavings * 12).toLocaleString()} / year saved</span>
                  </div>
                )}
              </div>

              <Link
                href={`/request-consultation?seats=${seatCount}`}
                className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-normal text-sm uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(244,63,94,0.3)]"
              >
                <span>Lock in This Tiered Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          SECTION 3: SERVICE TIER CATALOGUE (Clean, Thin, Spacious Cards)
         ========================================================================= */}
      <section className="relative">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-normal tracking-widest uppercase mb-4">
            <Building2 className="w-3.5 h-3.5 text-rose-400" />
            <span>Complete Catalogue</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide mb-4 leading-tight">
            Published Rates Across Every Engineering Practice
          </h2>
          <p className="text-zinc-300 text-base sm:text-lg font-light leading-relaxed tracking-wide">
            Select a practice below to inspect transparent pricing, clear deliverables, contractual SLAs, and modular options.
          </p>
        </div>

        {/* Category Pills Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14">
          {visibleCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-light tracking-wide transition-all duration-200 ${
                activeCategoryData.id === cat.id
                  ? "bg-rose-500 text-white shadow-[0_0_20px_rgba(244,63,94,0.4)]"
                  : "bg-zinc-950/80 text-zinc-300 hover:text-white hover:bg-zinc-900 border border-zinc-800/80"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Selected Category Content */}
        {activeCategoryData && (
          <div className="space-y-10 animate-fadeIn">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-normal text-rose-400 uppercase tracking-widest block mb-2">
                {activeCategoryData.categoryTag}
              </span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-light text-white tracking-wide mb-3">
                {activeCategoryData.heading}
              </h3>
              <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
                {activeCategoryData.intro}
              </p>
            </div>

            {/* Plans Grid */}
            <div
              className={`grid grid-cols-1 md:grid-cols-2 ${
                activeCategoryData.plans.length === 3
                  ? "lg:grid-cols-3"
                  : activeCategoryData.plans.length >= 4
                  ? "lg:grid-cols-4"
                  : "lg:grid-cols-2"
              } gap-6`}
            >
              {activeCategoryData.plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`group relative overflow-hidden rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                    plan.isPopular
                      ? "bg-gradient-to-b from-zinc-950 to-black border-2 border-rose-500/80 shadow-[0_0_35px_rgba(244,63,94,0.25)]"
                      : "bg-zinc-950/80 border border-zinc-800/80 hover:border-zinc-700"
                  }`}
                >
                  {/* Subtle top-right corner ambient brand glow on hover */}
                  <div
                    className="absolute -top-16 -right-16 w-44 h-44 rounded-full bg-gradient-to-br from-rose-600/25 via-rose-500/10 to-transparent blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  />

                  {plan.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-0.5 rounded-full bg-rose-500 text-white text-xs font-normal uppercase tracking-wider shadow-md z-10">
                      {plan.badge}
                    </div>
                  )}

                  <div className="relative z-10">
                    <h4 className="text-2xl font-light tracking-wide text-white mb-2">{plan.name}</h4>
                    <p className="text-sm font-light text-zinc-300 mb-6 min-h-[44px] leading-relaxed">
                      {plan.description}
                    </p>

                    <div className="mb-6 pb-6 border-b border-zinc-800/80">
                      {plan.fromPrefix && (
                        <div className="text-xs font-light text-zinc-400 tracking-wider uppercase mb-1">
                          FROM
                        </div>
                      )}
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl sm:text-5xl font-light tracking-tight text-white">
                          {plan.price}
                        </span>
                        {plan.billingUnit && (
                          <span className="text-sm font-light text-zinc-400">{plan.billingUnit}</span>
                        )}
                      </div>
                      {plan.minimum && (
                        <div className="text-xs font-light text-zinc-400 mt-1.5">{plan.minimum}</div>
                      )}
                    </div>

                    <div className="space-y-3.5 mb-8">
                      {plan.leadFeature && (
                        <div className="text-sm font-normal text-rose-300 tracking-wide pb-1">
                          {plan.leadFeature}
                        </div>
                      )}
                      {plan.features.map((feat) => (
                        <div key={feat} className="flex items-start gap-2.5 text-sm font-light text-zinc-300">
                          <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-zinc-800/80">
                    <Link
                      href="/request-consultation"
                      className={`inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-xl text-sm font-normal uppercase tracking-wider transition-all ${
                        plan.isPopular
                          ? "bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-900/30"
                          : "bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800"
                      }`}
                    >
                      <span>Choose Plan</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Add-ons table */}
            {activeCategoryData.addOns && activeCategoryData.addOns.length > 0 && (
              <div className="rounded-2xl bg-zinc-950/60 border border-zinc-800/80 p-7">
                <h5 className="text-sm font-light text-white mb-4 uppercase tracking-wider">
                  Available Add-Ons &amp; Modular Extras
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm font-light">
                  {activeCategoryData.addOns.map((add) => (
                    <div
                      key={add.service}
                      className="flex items-center justify-between p-3.5 rounded-xl bg-zinc-900/40 border border-zinc-800/60"
                    >
                      <span className="text-zinc-300">{add.service}</span>
                      <span className="font-normal text-white shrink-0 ml-3">{add.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeCategoryData.note && (
              <p className="text-center text-sm font-light text-zinc-400">{activeCategoryData.note}</p>
            )}
          </div>
        )}
      </section>

      {/* =========================================================================
          SECTION 4: FOUR WAYS TO BUY (Engagement Models)
         ========================================================================= */}
      <section className="relative rounded-3xl bg-zinc-950/90 border border-zinc-800/80 p-8 sm:p-12">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-normal text-rose-400 uppercase tracking-widest block mb-2">
            HOW WE ENGAGE
          </span>
          <h2 className="text-3xl sm:text-4xl font-light text-white tracking-wide mb-3">
            Four Ways to Buy. One Standard of Delivery.
          </h2>
          <p className="text-zinc-300 text-base font-light leading-relaxed tracking-wide">
            Whether you require a fixed-price architectural outcome, a dedicated engineering squad, or 24/7 proactive managed operations, our commercial models ensure zero surprise invoices.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ENGAGEMENT_MODELS_DATA.map((model) => (
            <div
              key={model.title}
              className="rounded-2xl bg-black/60 border border-zinc-800/80 p-7 flex flex-col justify-between"
            >
              <div>
                <h4 className="text-xl font-light text-white tracking-wide mb-1">{model.title}</h4>
                <div className="text-sm font-normal text-rose-400 mb-3">{model.tagline}</div>
                <p className="text-sm font-light text-zinc-300 mb-5 leading-relaxed">{model.description}</p>
              </div>
              <div className="pt-4 border-t border-zinc-800/80 text-xs font-light text-zinc-400">
                {model.terms}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: COMPETITIVE MARKET BENCHMARK
         ========================================================================= */}
      <section className="relative rounded-3xl bg-zinc-950/90 border border-zinc-800/80 p-8 sm:p-12">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-normal text-rose-400 uppercase tracking-widest block mb-2">
            HOW WE COMPARE
          </span>
          <h2 className="text-3xl sm:text-4xl font-light text-white tracking-wide mb-3">
            Local-Firm Agility. Enterprise-Grade Engineering.
          </h2>
          <p className="text-zinc-300 text-base font-light leading-relaxed tracking-wide">
            Traditional local providers stop at basic helpdesks. Legacy national MSPs charge exorbitant retainers and conceal rates. Devopstrio combines published rates with elite DevOps and AI capabilities.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm sm:text-base">
            <thead>
              <tr className="border-b border-zinc-800">
                <th className="py-4 px-6 text-zinc-400 font-light">Evaluation Criteria</th>
                <th className="py-4 px-6 text-rose-300 font-normal bg-rose-950/20 rounded-t-xl border-x border-t border-rose-500/30">
                  Devopstrio Managed Services
                </th>
                <th className="py-4 px-6 text-zinc-400 font-light">Typical Local IT Provider</th>
                <th className="py-4 px-6 text-zinc-400 font-light">Typical National MSP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 font-light">
              {MARKET_COMPARISON_DATA.map((row) => (
                <tr key={row.criterion} className="hover:bg-zinc-900/30 transition-colors">
                  <td className="py-4 px-6 text-white">{row.criterion}</td>
                  <td className="py-4 px-6 text-rose-200 font-normal bg-rose-950/20 border-x border-rose-500/20">
                    {row.devopstrio}
                  </td>
                  <td className="py-4 px-6 text-zinc-300">{row.localFirm}</td>
                  <td className="py-4 px-6 text-zinc-300">{row.nationalMsp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-center text-xs font-light text-zinc-400 mt-6">
          Market figures based on verified UK managed service provider price lists and industry benchmark guides, 2026.
        </p>
      </section>

      {/* =========================================================================
          SECTION 6: CONTRACTUAL SLA RESPONSE MATRIX
         ========================================================================= */}
      <section className="relative">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-normal text-rose-400 uppercase tracking-widest block mb-2">
            FINANCIALLY GUARANTEED
          </span>
          <h2 className="text-3xl sm:text-4xl font-light text-white tracking-wide mb-3">
            Contractual SLA Response Times
          </h2>
          <p className="text-zinc-300 text-base font-light leading-relaxed">
            Every agreement includes legally backed response and resolution times, codified in your Master Services Agreement.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SLA_TIERS_DATA.map((sla) => (
            <div
              key={sla.tier}
              className="rounded-2xl bg-zinc-950/80 border border-zinc-800/80 p-7 flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-normal text-rose-400 uppercase tracking-widest mb-3">
                  {sla.tier}
                </div>
                <div className="text-4xl font-light text-white tracking-tight mb-3">{sla.sla}</div>
                <p className="text-sm font-light text-zinc-300 leading-relaxed">{sla.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: FREQUENTLY ASKED QUESTIONS
         ========================================================================= */}
      <section className="relative max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-normal tracking-widest uppercase mb-4">
            <HelpCircle className="w-3.5 h-3.5 text-rose-400" />
            <span>Commercial Clarity</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-light text-white tracking-wide mb-3">
            Frequently Asked Pricing Questions
          </h2>
          <p className="text-zinc-300 text-base font-light">
            Clear answers on terms, onboarding, licensing, and billing.
          </p>
        </div>

        <div className="space-y-4">
          {PRICING_FAQS.map((faq, idx) => (
            <div
              key={faq.question}
              className="rounded-xl border border-zinc-800/80 bg-zinc-950/70 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-left text-base sm:text-lg font-light text-white hover:text-rose-300 transition-colors tracking-wide"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-4 h-4 text-zinc-400 transition-transform duration-200 shrink-0 ml-4 ${
                    openFaq === idx ? "rotate-180 text-rose-500" : ""
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-6 pt-1 text-sm sm:text-base font-light text-zinc-300 leading-relaxed border-t border-zinc-900">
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
      <section className="relative rounded-3xl bg-gradient-to-r from-red-950/40 via-black to-zinc-950 border border-rose-500/30 p-10 sm:p-14 text-center overflow-hidden">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-3xl sm:text-5xl font-light text-white tracking-wide leading-tight">
            Ready for Transparent, Senior-Led Management?
          </h2>
          <p className="text-zinc-300 text-base sm:text-lg font-light leading-relaxed tracking-wide">
            Request your free initial IT &amp; Cloud Assessment today. We evaluate your security perimeter, audit cloud waste, and deliver a fixed monthly roadmap with zero obligation.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <Link
              href="/request-it-assessment"
              className="px-7 py-3.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-normal text-sm uppercase tracking-wider transition-all shadow-[0_0_25px_rgba(244,63,94,0.4)]"
            >
              Request Free IT Assessment
            </Link>
            <Link
              href="/request-consultation"
              className="px-7 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-normal text-sm uppercase tracking-wider border border-zinc-800 transition-all"
            >
              Speak to a Senior Engineer
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
