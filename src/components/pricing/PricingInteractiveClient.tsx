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
  STATION_PRICE_BOARD,
  PRICING_TERMS_PILLS,
} from "@/data/pricingData";
import { HoloFlipCard } from "./HoloFlipCard";
import WakeSlider from "@/components/originkit/ui/wake-slider";
import {
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Plus,
  Minus,
  Layers,
  Server,
  Bot,
} from "lucide-react";

export function PricingInteractiveClient() {
  const [activePart, setActivePart] = useState<"all" | "msp" | "ai">("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("msp-workplace");
  const [seatCount, setSeatCount] = useState<number>(35);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Seat band discount calculator
  const getDiscountPercent = (count: number) => {
    if (count >= 500) return null;
    if (count >= 150) return 15;
    if (count >= 25) return 8;
    return 0;
  };

  const discount = getDiscountPercent(seatCount);

  // Currency formatters for proper pence rounding
  const currencyPence = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const currencyRound = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  });

  // Base workplace rate for popular "Business" tier list price is 35
  const baseRate = 35;
  const isCustom = discount === null;
  const discountMultiplier = isCustom ? 0 : (1 - (discount || 0) / 100);
  const effectiveRate = isCustom ? 0 : Math.round(baseRate * discountMultiplier * 100) / 100;
  
  // Workplace minimum: at least 5 users and at least 150 floor
  const billableUsers = Math.max(seatCount, 5);
  const rawMonthlyTotal = billableUsers * effectiveRate;
  const monthlyTotal = isCustom ? 0 : Math.max(rawMonthlyTotal, 150);
  const listTotal = billableUsers * baseRate;
  const monthlySavings = isCustom ? 0 : Math.max(0, listTotal - monthlyTotal);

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
          SECTION 0: 15-PRACTICE STATION PRICE BOARD (Clean Dark Grid)
         ========================================================================= */}
      <section className="relative">
        <div className="max-w-4xl mx-auto mb-8 text-center flex flex-col items-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-wide leading-tight mb-5 text-center">
            Managed services pricing, published in 2026
          </h2>

          {/* Facts Badges / Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            {PRICING_TERMS_PILLS.map((fact) => (
              <span
                key={fact}
                className="inline-flex items-center px-4 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 text-sm font-light text-zinc-200 shadow-sm"
              >
                {fact}
              </span>
            ))}
          </div>
        </div>

        {/* 15 Practice Cards in a 5-Column Grid */}
        <div className="border border-zinc-800/80 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-md bg-zinc-950/60">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {STATION_PRICE_BOARD.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActivePart("msp");
                  setSelectedCategory(item.id);
                  const el = document.getElementById("pricing-catalogue");
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="flex flex-col justify-between p-5 sm:p-6 text-left border-r border-b border-zinc-800/70 transition-colors duration-200 hover:bg-zinc-900/50 group cursor-pointer relative min-h-[130px] sm:min-h-[145px]"
              >
                <div>
                  <h3 className="text-base sm:text-lg font-light text-white group-hover:text-rose-400 transition-colors tracking-wide">
                    {item.name}
                  </h3>
                </div>
                <div className="mt-3 pt-1">
                  <div className="text-rose-500 font-light text-xl sm:text-2xl tracking-tight flex items-baseline gap-1.5 group-hover:scale-[1.02] transition-transform origin-left">
                    <span className="text-xs sm:text-sm font-light text-rose-400/90">from</span>
                    <span className="text-xl sm:text-2xl font-light text-rose-500">{item.fromPrice}</span>
                  </div>
                  <div className="text-xs sm:text-sm text-zinc-300 font-light mt-0.5">
                    {item.unit}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          PART SWITCHER: All / Part 1 MSP / Part 2 AI
         ========================================================================= */}
      <div className="-my-14 sm:-my-16 flex flex-col items-center justify-center gap-4">
        <div className="inline-flex p-1.5 rounded-full bg-zinc-950 border border-zinc-800/80 shadow-2xl backdrop-blur-sm">
          <button
            onClick={() => {
              setActivePart("all");
              setSelectedCategory("msp-workplace");
            }}
            className={`px-7 py-3 rounded-full text-base font-light tracking-wide transition-all duration-200 flex items-center gap-2.5 ${
              activePart === "all"
                ? "bg-rose-500 text-white shadow-[0_0_24px_rgba(244,63,94,0.4)]"
                : "text-zinc-300 hover:text-white"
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
            className={`px-7 py-3 rounded-full text-base font-light tracking-wide transition-all duration-200 flex items-center gap-2.5 ${
              activePart === "msp"
                ? "bg-rose-500 text-white shadow-[0_0_24px_rgba(244,63,94,0.4)]"
                : "text-zinc-300 hover:text-white"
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
            className={`px-7 py-3 rounded-full text-base font-light tracking-wide transition-all duration-200 flex items-center gap-2.5 ${
              activePart === "ai"
                ? "bg-rose-500 text-white shadow-[0_0_24px_rgba(244,63,94,0.4)]"
                : "text-zinc-300 hover:text-white"
            }`}
          >
            <Bot className="w-4 h-4" />
            <span>Part 2 · Enterprise AI</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          SECTION 1: ZERO-COST STARTER SERVICES (Holo Flip Cards)
         ========================================================================= */}
      <section id="zero-cost-starter-services" className="relative scroll-mt-28">
        <div className="text-center max-w-4xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-white tracking-wide leading-tight">
            Start Free. Zero Obligation, Pure Engineering Clarity.
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-6 max-w-7xl mx-auto">
          {(activePart === "ai" ? FREE_SERVICES_AI : FREE_SERVICES_MSP).map((svc, idx) => (
            <div
              key={svc.title}
              className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex"
            >
              <HoloFlipCard service={svc} index={idx} />
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: SEAT-BAND VOLUME CALCULATOR (Clean Heading)
         ========================================================================= */}
      {activePart !== "ai" && (
        <section className="relative rounded-3xl bg-gradient-to-b from-zinc-950 to-black border border-zinc-800/80 p-8 sm:p-12 overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-rose-600/10 blur-[120px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-3xl sm:text-4xl font-light text-white tracking-wide leading-tight">
                Predictable Seat-Band Pricing That Scales With You
              </h2>

              <div className="space-y-4 pt-4">
                <div className="flex items-center justify-between text-base sm:text-lg">
                  <span className="text-zinc-200 font-light tracking-wide">Supported Headcount / Seats:</span>
                  <span className="text-2xl sm:text-3xl font-light text-white px-5 py-2 bg-zinc-900 rounded-xl border border-zinc-800">
                    {seatCount} {seatCount >= 500 ? "+" : ""} Users
                  </span>
                </div>
                {/* Originkit Wake Slider */}
                <div className="w-full py-4 px-2 rounded-2xl bg-zinc-950/70 border border-zinc-800/80 flex flex-col items-center justify-center overflow-hidden">
                  <WakeSlider
                    value={seatCount}
                    min={5}
                    max={500}
                    step={5}
                    bars={46}
                    wake={70}
                    showValue={false}
                    background="transparent"
                    activeColor="#f43f5e"
                    inactiveColor="rgba(255, 255, 255, 0.15)"
                    textColor="#ffffff"
                    scale={130}
                    onChange={(val) => setSeatCount(val)}
                  />
                  <div className="text-xs text-zinc-400 font-light mt-2 tracking-wider uppercase">
                    Drag bars or use Arrow keys to adjust headcount
                  </div>
                </div>
                <div className="flex justify-between text-sm sm:text-base text-zinc-300 font-light px-1">
                  <span>5 Users (Min)</span>
                  <span>25 Users (8% off)</span>
                  <span>150 Users (15% off)</span>
                  <span>500+ (Custom Enterprise)</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-zinc-950/90 border border-zinc-800 rounded-2xl p-7 sm:p-8 space-y-6">
              <div className="text-sm uppercase font-light tracking-wider text-zinc-300">
                Workplace Business Tier Investment
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl sm:text-6xl font-light tracking-tight text-white">
                  {isCustom ? "Custom" : currencyPence.format(effectiveRate)}
                </span>
                {!isCustom && <span className="text-base sm:text-lg font-light text-zinc-300">/ user / month</span>}
              </div>

              <div className="space-y-3.5 pt-4 border-t border-zinc-800/80 text-base sm:text-lg font-light text-zinc-200">
                <div className="flex justify-between">
                  <span>Volume Savings Applied:</span>
                  <span className="font-light text-rose-400">
                    {isCustom
                      ? "Enterprise Custom Agreement"
                      : (discount ?? 0) > 0
                      ? `${discount}% Flat Discount`
                      : "Standard Rate"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Total Monthly Investment:</span>
                  <span className="font-light text-white">
                    {isCustom ? "Custom Quote" : `${currencyRound.format(monthlyTotal)} / mo`}
                  </span>
                </div>
                {!isCustom && monthlySavings > 0 && (
                  <div className="flex justify-between text-emerald-400 font-light">
                    <span>Annual Savings vs List:</span>
                    <span>{currencyRound.format(monthlySavings * 12)} / year saved</span>
                  </div>
                )}
              </div>

              <Link
                href={`/request-consultation?seats=${seatCount}`}
                className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-light text-base uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(244,63,94,0.3)]"
              >
                <span>Lock in This Tiered Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          SECTION 3: SERVICE TIER CATALOGUE (Clean Heading)
         ========================================================================= */}
      <section id="pricing-catalogue" className="relative scroll-mt-24">
        <div className="text-center max-w-4xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide leading-tight">
            Published Rates Across Every Engineering Practice
          </h2>
        </div>

        {/* Category Pills Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
          {visibleCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-6 py-2.5 rounded-full text-base font-light tracking-wide transition-all duration-200 ${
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
            <div className="text-center max-w-3xl mx-auto">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-light text-white tracking-wide mb-3">
                {activeCategoryData.heading}
              </h3>
              <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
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
              } gap-6 pt-4`}
            >
              {activeCategoryData.plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`group relative overflow-visible rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                    plan.isPopular
                      ? "bg-zinc-950/90 border-2 border-rose-500/80 shadow-[0_0_35px_rgba(244,63,94,0.25)]"
                      : "bg-zinc-950/90 border border-zinc-800 hover:border-zinc-700 shadow-xl"
                  }`}
                >
                  <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                    <div
                      className="absolute -top-16 -right-16 w-44 h-44 rounded-full bg-gradient-to-br from-rose-600/25 via-rose-500/10 to-transparent blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />
                  </div>

                  {plan.badge && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-rose-600 text-white text-xs sm:text-sm font-medium uppercase tracking-wider shadow-lg z-20 whitespace-nowrap">
                      {plan.badge}
                    </div>
                  )}

                  <div className="relative z-10">
                    <h4 className="text-2xl sm:text-3xl font-light tracking-wide text-white mb-2">{plan.name}</h4>
                    <p className="text-base sm:text-[17px] font-light text-zinc-300 mb-6 min-h-[48px] leading-relaxed">
                      {plan.description}
                    </p>

                    <div className="mb-6 pb-6 border-b border-zinc-800/80">
                      {plan.fromPrefix && (
                        <div className="text-xs sm:text-sm font-light text-rose-400/90 tracking-wider uppercase mb-1">
                          FROM
                        </div>
                      )}
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl sm:text-5xl font-light tracking-tight text-white">
                          {plan.price}
                        </span>
                        {plan.billingUnit && (
                          <span className="text-base sm:text-lg font-light text-zinc-300">{plan.billingUnit}</span>
                        )}
                      </div>
                      {activeCategoryData.id === "msp-workplace" && (
                        <div className="text-xs sm:text-sm font-light text-zinc-400 mt-1">
                          Covers up to 2 devices per user
                        </div>
                      )}
                      {plan.minimum && (
                        <div className="text-sm sm:text-base font-light text-zinc-300 mt-1.5">{plan.minimum}</div>
                      )}
                    </div>

                    <div className="space-y-3.5 mb-8">
                      {plan.leadFeature && (
                        <div className="text-base sm:text-lg font-light text-rose-300 tracking-wide pb-1">
                          {plan.leadFeature}
                        </div>
                      )}
                      {plan.features.map((feat) => (
                        <div key={feat} className="flex items-start gap-3 text-base sm:text-[17px] font-light text-zinc-200 leading-relaxed">
                          <CheckCircle2 className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-zinc-800/80">
                    <Link
                      href="/request-consultation"
                      className={`inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-xl text-base font-light uppercase tracking-wider transition-all ${
                        plan.isPopular
                          ? "bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-900/30"
                          : "bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800"
                      }`}
                    >
                      <span>{plan.ctaText || "Choose Plan"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Add-ons table */}
            {activeCategoryData.addOns && activeCategoryData.addOns.length > 0 && (
              <div className="rounded-2xl bg-zinc-950/60 border border-zinc-800/80 p-7 sm:p-8">
                <h5 className="text-base sm:text-lg font-light text-white mb-4 uppercase tracking-wider">
                  Available Add-Ons &amp; Modular Extras
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-base font-light">
                  {activeCategoryData.addOns.map((add) => (
                    <div
                      key={add.service}
                      className="flex items-center justify-between p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/60"
                    >
                      <span className="text-zinc-200">{add.service}</span>
                      <span className="font-normal text-white shrink-0 ml-3">{add.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeCategoryData.note && (
              <p className="text-center text-base font-light text-zinc-300">{activeCategoryData.note}</p>
            )}
          </div>
        )}
      </section>

      {/* =========================================================================
          SECTION 4: FOUR WAYS TO BUY (Clean Heading)
         ========================================================================= */}
      <section className="relative rounded-3xl bg-zinc-950/90 border border-zinc-800/80 p-8 sm:p-12">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-light text-white tracking-wide">
            Four Ways to Buy. One Standard of Delivery.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ENGAGEMENT_MODELS_DATA.map((model) => (
            <div
              key={model.title}
              className="rounded-2xl bg-black/60 border border-zinc-800/80 p-7 flex flex-col justify-between"
            >
              <div>
                <h4 className="text-xl sm:text-2xl font-light text-white tracking-wide mb-2">{model.title}</h4>
                <div className="text-base font-light text-rose-400 mb-3">{model.tagline}</div>
                <p className="text-base sm:text-[17px] font-light text-zinc-300 mb-5 leading-relaxed">{model.description}</p>
              </div>
              <div className="pt-4 border-t border-zinc-800/80 text-sm sm:text-base font-light text-zinc-300">
                {model.terms}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: COMPETITIVE MARKET BENCHMARK (Clean Heading)
         ========================================================================= */}
      <section className="relative rounded-3xl bg-zinc-950/90 border border-zinc-800/80 p-8 sm:p-12">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-light text-white tracking-wide">
            Local-Firm Agility. Enterprise-Grade Engineering.
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-base sm:text-lg">
            <thead>
              <tr className="border-b border-zinc-800">
                <th className="py-5 px-6 text-zinc-400 font-light">Evaluation Criteria</th>
                <th className="py-5 px-6 text-rose-300 font-light bg-rose-950/20 rounded-t-xl border-x border-t border-rose-500/30">
                  Devopstrio Managed Services
                </th>
                <th className="py-5 px-6 text-zinc-400 font-light">Typical Local IT Provider</th>
                <th className="py-5 px-6 text-zinc-400 font-light">Typical National MSP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 font-light">
              {MARKET_COMPARISON_DATA.map((row) => (
                <tr key={row.criterion} className="hover:bg-zinc-900/30 transition-colors">
                  <td className="py-5 px-6 text-white font-light">{row.criterion}</td>
                  <td className="py-5 px-6 text-rose-200 font-light bg-rose-950/20 border-x border-rose-500/20">
                    {row.devopstrio}
                  </td>
                  <td className="py-5 px-6 text-zinc-300 font-light">{row.localFirm}</td>
                  <td className="py-5 px-6 text-zinc-300 font-light">{row.nationalMsp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-center text-sm sm:text-base font-light text-zinc-400 mt-6 max-w-4xl mx-auto leading-relaxed">
          Market rates based on published pricing and anonymised client proposals from UK MSPs (2025–2026). In-house costs include base salary, employers&apos; NI (13.8%), pension (3%), recruitment fees (20%), and standard tooling licenses.
        </p>
      </section>

      {/* =========================================================================
          SECTION 6: CONTRACTUAL SLA RESPONSE MATRIX (Clean Heading)
         ========================================================================= */}
      <section className="relative">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-light text-white tracking-wide">
            Contractual SLA Response Times
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SLA_TIERS_DATA.map((sla) => (
            <div
              key={sla.tier}
              className="rounded-2xl bg-zinc-950/80 border border-zinc-800/80 p-7 flex flex-col justify-between"
            >
              <div>
                <div className="text-sm font-light text-rose-400 uppercase tracking-widest mb-3">
                  {sla.tier}
                </div>
                <div className="text-4xl sm:text-5xl font-light text-white tracking-tight mb-3">{sla.sla}</div>
                <p className="text-base sm:text-[17px] font-light text-zinc-300 leading-relaxed">{sla.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: FREQUENTLY ASKED QUESTIONS (Service Subpages Style)
         ========================================================================= */}
      <section className="relative max-w-5xl mx-auto">
        {/* Section Header matching service detail subpages */}
        <div className="mb-10 sm:mb-14 space-y-3 sm:space-y-4 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
            Questions we get asked every day.
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 font-light leading-relaxed">
            Everything you need to know about our pricing, terms, and agreements before we start working together. Can&apos;t find what you&apos;re looking for? Our team responds to every question — usually within the hour.
          </p>
        </div>

        {/* Minimal Accordion List with Hairline Dividers */}
        <div className="border-t border-white/10 divide-y divide-white/10">
          {PRICING_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.question} className="transition-colors group">
                {/* Question Row */}
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left cursor-pointer focus:outline-none transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg md:text-xl font-light text-white tracking-wide group-hover:text-rose-400 transition-colors">
                    {faq.question}
                  </span>
                  <div className="w-6 h-6 flex items-center justify-center text-zinc-400 group-hover:text-white shrink-0 transition-colors">
                    {isOpen ? (
                      <Minus className="w-4 h-4 stroke-[1.5]" />
                    ) : (
                      <Plus className="w-4 h-4 stroke-[1.5]" />
                    )}
                  </div>
                </button>

                {/* Collapsible Answer & Tags */}
                {isOpen && (
                  <div className="pb-6 sm:pb-7 space-y-4 animate-in fade-in duration-200">
                    <div className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed max-w-4xl">
                      {faq.answer}
                    </div>

                    {/* Tag Pills */}
                    {faq.tags && faq.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 sm:gap-2.5 pt-2">
                        {faq.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-3 sm:px-3.5 py-1 rounded-full bg-zinc-900/90 text-zinc-300 border border-white/10 text-xs font-mono font-light tracking-wide shadow-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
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
          <p className="text-zinc-200 text-lg sm:text-xl font-light leading-relaxed tracking-wide">
            Request your free initial IT &amp; Cloud Assessment today. We evaluate your security perimeter, audit cloud waste, and deliver a fixed monthly roadmap with zero obligation.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <Link
              href="/request-it-assessment"
              className="px-8 py-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-light text-base uppercase tracking-wider transition-all shadow-[0_0_25px_rgba(244,63,94,0.4)]"
            >
              Request Free IT Assessment
            </Link>
            <Link
              href="/request-consultation"
              className="px-8 py-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-light text-base uppercase tracking-wider border border-zinc-800 transition-all"
            >
              Speak to a Senior Engineer
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
