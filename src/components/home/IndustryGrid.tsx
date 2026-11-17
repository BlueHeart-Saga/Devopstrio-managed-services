"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Shield, Sparkles, LayoutGrid } from "lucide-react";

interface IndustryCard {
  id: string;
  category: string;
  title: string;
  shortSubtitle: string;
  description: string;
  btnText: string;
  href: string;
  image: string;
  highlights: string[];
  slaTag: string;
  glowColor: string;
  isWide?: boolean;
}

export const IndustryGrid: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Industries" },
    { id: "financial", label: "Financial Services" },
    { id: "healthcare", label: "Healthcare" },
    { id: "retail", label: "Retail & E-commerce" },
    { id: "legal", label: "Legal & Professional" },
    { id: "manufacturing", label: "Manufacturing" },
    { id: "tech", label: "Technology & SaaS" },
  ];

  const cards: IndustryCard[] = [
    {
      id: "financial",
      category: "FINANCIAL SERVICES",
      title: "Banking & Financial Services",
      shortSubtitle: "FCA & PCI-DSS Compliant Infrastructure",
      description:
        "Bank-grade cloud operations engineered for zero-trust isolation, continuous compliance auditing, and sub-millisecond resiliency.",
      btnText: "Explore Banking",
      href: "/industries/financial-services",
      image: "/assets/industries/Banking-and-Finance.webp",
      highlights: ["PCI-DSS Level 1", "FCA Regulatory Audits", "Sub-ms Latency", "Immutable Vaults"],
      slaTag: "99.999% Banking SLA",
      glowColor: "from-rose-600/15 via-red-500/5 to-transparent",
      isWide: true,
    },
    {
      id: "healthcare",
      category: "HEALTHCARE & LIFE SCIENCES",
      title: "Healthcare & Life Sciences",
      shortSubtitle: "NHS DSPT & HIPAA Clinical Data",
      description:
        "Confidential computing and encrypted data pipelines ensuring patient confidentiality and NHS Information Governance compliance.",
      btnText: "Explore Healthcare",
      href: "/industries/healthcare",
      image: "/assets/industries/Healthcare-and-Life-Sciences.webp",
      highlights: ["HIPAA & NHS DSPT", "Confidential Compute", "Caldicott Ready", "Air-Gapped Backups"],
      slaTag: "100% Encrypted",
      glowColor: "from-sky-600/15 via-blue-500/5 to-transparent",
      isWide: false,
    },
    {
      id: "retail",
      category: "RETAIL & E-COMMERCE",
      title: "Retail & E-Commerce",
      shortSubtitle: "Sub-Second Auto-Scaling & DB Failover",
      description:
        "High-concurrency infrastructure engineered to effortlessly withstand massive traffic surges during peak events.",
      btnText: "Explore Retail",
      href: "/industries/retail-ecommerce",
      image: "/assets/industries/Retail-and-E-Commerce.webp",
      highlights: ["Sub-second Auto-scale", "Multi-Region DB", "Global Edge CDN", "FinOps Savings"],
      slaTag: "Zero Downtime Peak",
      glowColor: "from-amber-600/15 via-orange-500/5 to-transparent",
      isWide: false,
    },
    {
      id: "legal",
      category: "LEGAL & PROFESSIONAL",
      title: "Legal & Professional Services",
      shortSubtitle: "Zero-Trust Vaults & SRA Compliance",
      description:
        "Client confidentiality architectures, matter-level isolation, and automated identity governance meeting SRA standards.",
      btnText: "Explore Legal IT",
      href: "/industries/professional-services",
      image: "/assets/industries/Government-and-Public-Sector.webp",
      highlights: ["Cyber Essentials Plus", "Matter Isolation", "Automated DLP", "SRA Compliant"],
      slaTag: "Zero-Trust Access",
      glowColor: "from-indigo-600/15 via-purple-500/5 to-transparent",
      isWide: false,
    },
    {
      id: "manufacturing",
      category: "MANUFACTURING & OT",
      title: "Manufacturing & Industrial OT",
      shortSubtitle: "Factory Networks & IoT Telemetry",
      description:
        "Secure convergence of IT and OT networks, telemetry ingestion pipelines, and resilient shop-floor operational continuity.",
      btnText: "Explore Manufacturing",
      href: "/industries/manufacturing",
      image: "/assets/industries/Manufacturing.webp",
      highlights: ["IEC 62443 Security", "Edge IoT Ingestion", "Air-Gapped Networks", "24/7 OT Monitoring"],
      slaTag: "24/7 Factory Uptime",
      glowColor: "from-rose-600/15 via-red-500/5 to-transparent",
      isWide: false,
    },
    {
      id: "tech",
      category: "TECHNOLOGY & SAAS",
      title: "Technology, SaaS & Software",
      shortSubtitle: "Kubernetes, GitOps & 24/7 SRE",
      description:
        "Multi-tenant cloud architecture, automated GitOps CI/CD delivery, and 24/7 follow-the-sun SRE coverage for modern software teams.",
      btnText: "Explore SaaS Ops",
      href: "/industries/technology-software",
      image: "/assets/industries/Telecommunications.webp",
      highlights: ["Kubernetes Platform", "ArgoCD GitOps", "Multi-Cloud FinOps", "24/7 SRE Coverage"],
      slaTag: "99.999% SLA",
      glowColor: "from-emerald-600/15 via-teal-500/5 to-transparent",
      isWide: true,
    },
  ];

  // Selected single industry card when a specific tab is active
  const selectedIndustry = cards.find((c) => c.id === activeTab);

  return (
    <section className="pt-8 sm:pt-10 pb-12 sm:pb-16 bg-black text-white relative overflow-hidden font-sans border-t border-white/[0.06]">
      {/* Background ambient lighting halo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-[1200px] h-[450px] bg-gradient-to-r from-red-600/[0.04] via-rose-500/[0.06] to-red-600/[0.04] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="max-w-3xl mb-6">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light text-white tracking-wide leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            Industries <span className="font-normal text-rose-500">We Empower</span>
          </h2>
        </div>

        {/* Tab List - Moved directly below heading */}
        <div className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto pb-3 mb-8 no-scrollbar border-b border-white/[0.06]">
          {categories.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium tracking-wide whitespace-nowrap transition-all duration-300 flex items-center gap-1.5 ${
                  isActive
                    ? "bg-rose-600 text-white shadow-[0_0_20px_rgba(225,29,72,0.4)] border border-rose-500/80"
                    : "bg-zinc-950/60 text-zinc-400 hover:text-white hover:bg-zinc-900 border border-white/[0.08] backdrop-blur-md"
                }`}
              >
                {cat.id === "all" ? (
                  <LayoutGrid className="w-3.5 h-3.5" />
                ) : (
                  <Sparkles className="w-3 h-3 opacity-70" />
                )}
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Dynamic Display: Single Big Card OR Bento Grid */}
        {activeTab !== "all" && selectedIndustry ? (
          /* ========================================================= */
          /* SINGLE BIG FEATURED CARD VIEW                             */
          /* ========================================================= */
          <div className="w-full relative group">
            {/* Subtle glow behind card */}
            <div className={`absolute -inset-0.5 bg-gradient-to-r ${selectedIndustry.glowColor} rounded-[32px] blur-xl opacity-60 group-hover:opacity-100 transition duration-700`} />

            <div className="relative rounded-[28px] bg-zinc-950/85 backdrop-blur-2xl border border-white/[0.1] hover:border-zinc-700/80 p-6 sm:p-8 shadow-2xl transition-all duration-300 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                {/* Left Side: Content */}
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    {/* Category & SLA Badge */}
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider text-rose-400 bg-rose-500/10 border border-rose-500/20">
                        <Shield className="w-3.5 h-3.5 text-rose-400" />
                        {selectedIndustry.category}
                      </span>
                      <span className="px-3 py-1 rounded-full text-[11px] font-medium text-zinc-300 bg-white/[0.04] border border-white/[0.08]">
                        {selectedIndustry.slaTag}
                      </span>
                    </div>

                    {/* Headline */}
                    <h3 className="text-2xl sm:text-3xl font-light text-white tracking-wide leading-snug">
                      {selectedIndustry.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-1 font-medium">
                      {selectedIndustry.shortSubtitle}
                    </p>

                    {/* Description */}
                    <p className="text-sm text-zinc-300 font-normal leading-relaxed mt-3 max-w-xl">
                      {selectedIndustry.description}
                    </p>

                    {/* Feature Highlights Pills */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-5">
                      {selectedIndustry.highlights.map((highlight, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs font-medium text-zinc-200"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-rose-500 flex-shrink-0" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-4 mt-6 pt-5 border-t border-white/[0.06]">
                    <Link
                      href={selectedIndustry.href}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-semibold shadow-[0_0_20px_rgba(225,29,72,0.35)] transition-all duration-300 hover:scale-[1.02]"
                    >
                      <span>{selectedIndustry.btnText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    <button
                      onClick={() => setActiveTab("all")}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 hover:text-white text-xs sm:text-sm font-medium border border-white/[0.08] transition-all"
                    >
                      <LayoutGrid className="w-3.5 h-3.5" />
                      <span>View All Industries</span>
                    </button>
                  </div>
                </div>

                {/* Right Side: Image Container */}
                <div className="lg:col-span-5 relative w-full h-[220px] sm:h-[280px] rounded-2xl overflow-hidden border border-white/[0.08] shadow-2xl group-hover:border-zinc-700/80 transition-all duration-500">
                  <Image
                    src={selectedIndustry.image}
                    alt={selectedIndustry.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-all duration-700"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Floating Corner Overlay */}
                  <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-between">
                    <span className="text-xs font-semibold text-white">Dedicated Pods</span>
                    <span className="text-xs font-bold text-rose-400">24/7/365 SRE</span>
                  </div>
                </div>

              </div>
            </div>
          </div>
        ) : (
          /* ========================================================= */
          /* ALL INDUSTRIES GLASSIC BENTO GRID VIEW                    */
          /* ========================================================= */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {cards.map((card) => {
              if (card.isWide) {
                return (
                  <Link
                    key={card.id}
                    href={card.href}
                    className="lg:col-span-2 rounded-[28px] bg-zinc-950/70 hover:bg-zinc-900/60 backdrop-blur-2xl border border-white/[0.08] hover:border-zinc-700/80 relative overflow-hidden p-6 sm:p-7 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
                  >
                    {/* Subtle ambient card glow */}
                    <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${card.glowColor} rounded-full blur-3xl pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity`} />

                    {/* Dedicated 2-Column Split: Text strictly in Col 1, Image strictly in Col 2 */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center relative z-10 h-full">
                      
                      {/* Left: Text & CTA (7 Columns) */}
                      <div className="sm:col-span-7 flex flex-col justify-between h-full">
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-rose-500 block mb-1.5">
                            {card.category}
                          </span>
                          <h3 className="text-lg sm:text-xl font-light text-white tracking-wide leading-snug group-hover:text-rose-400 transition-colors">
                            {card.title}
                          </h3>
                          <p className="text-xs text-zinc-400 font-normal mt-1 line-clamp-1">
                            {card.shortSubtitle}
                          </p>
                        </div>

                        {/* Bottom CTA Action */}
                        <div className="pt-4 mt-4 border-t border-white/[0.06] flex items-center justify-between">
                          <span className="text-xs sm:text-sm font-semibold text-rose-500 group-hover:text-rose-400 flex items-center gap-1.5 transition-colors">
                            <span>{card.btnText}</span>
                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                          </span>
                          <span className="text-[10px] text-zinc-400 font-medium px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.06]">
                            {card.slaTag}
                          </span>
                        </div>
                      </div>

                      {/* Right: Image Preview Container (5 Columns - Completely separate from text) */}
                      <div className="sm:col-span-5 relative w-full h-36 sm:h-40 rounded-2xl overflow-hidden shadow-xl border border-white/[0.08] group-hover:border-zinc-700/80 transition-all">
                        <Image
                          src={card.image}
                          alt={card.title}
                          fill
                          className="object-cover object-center group-hover:scale-105 transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      </div>

                    </div>
                  </Link>
                );
              }

              return (
                <Link
                  key={card.id}
                  href={card.href}
                  className="lg:col-span-1 rounded-[28px] bg-zinc-950/70 hover:bg-zinc-900/60 backdrop-blur-2xl border border-white/[0.08] hover:border-zinc-700/80 relative overflow-hidden flex flex-col justify-between p-5 sm:p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
                >
                  {/* Subtle ambient card glow */}
                  <div className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-br ${card.glowColor} rounded-full blur-2xl pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity`} />

                  {/* Top Text Content */}
                  <div className="relative z-10">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-rose-500 block mb-1.5">
                      {card.category}
                    </span>
                    <h3 className="text-base sm:text-lg font-light text-white tracking-wide leading-snug group-hover:text-rose-400 transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs text-zinc-400 font-normal mt-1 line-clamp-1">
                      {card.shortSubtitle}
                    </p>
                  </div>

                  {/* Middle Image Preview Container */}
                  <div className="relative w-full h-28 sm:h-32 rounded-xl overflow-hidden my-3 border border-white/[0.06] opacity-85 group-hover:opacity-100 transition-all duration-500">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  </div>

                  {/* Bottom CTA Action */}
                  <div className="relative z-10 pt-3 border-t border-white/[0.06] flex items-center justify-between">
                    <span className="text-xs font-semibold text-rose-500 group-hover:text-rose-400 flex items-center gap-1.5 transition-colors">
                      <span>{card.btnText}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};

export default IndustryGrid;
