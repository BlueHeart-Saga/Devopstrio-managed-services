"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface IndustryCard {
  id: string;
  category: string;
  title: string;
  btnText: string;
  href: string;
  image: string;
  bgGradient: string;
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
      title: "FCA & PCI-DSS Compliant Banking Cloud Operations",
      btnText: "Explore Banking IT",
      href: "/industries/financial-services",
      image: "/assets/industries/Banking-and-Finance.webp",
      bgGradient: "bg-gradient-to-br from-[#244A46] via-[#1A3835] to-[#122A28]",
      isWide: true,
    },
    {
      id: "healthcare",
      category: "HEALTHCARE & LIFE SCIENCES",
      title: "NHS DSPT & HIPAA Clinical Data Infrastructure",
      btnText: "Explore Healthcare",
      href: "/industries/healthcare",
      image: "/assets/industries/Healthcare-and-Life-Sciences.webp",
      bgGradient: "bg-gradient-to-br from-[#1E2838] via-[#151D2A] to-[#0D131C]",
      isWide: false,
    },
    {
      id: "retail",
      category: "RETAIL & E-COMMERCE",
      title: "Zero-Downtime Auto-Scaling & DB Failover",
      btnText: "Explore Retail",
      href: "/industries/retail-ecommerce",
      image: "/assets/industries/Retail-and-E-Commerce.webp",
      bgGradient: "bg-gradient-to-br from-[#5C3821] via-[#4A2D1A] to-[#2D1B10]",
      isWide: false,
    },
    {
      id: "legal",
      category: "LEGAL & PROFESSIONAL",
      title: "Zero-Trust Legal Vaults & Cyber Essentials Plus",
      btnText: "Explore Legal IT",
      href: "/industries/professional-services",
      image: "/assets/industries/Government-and-Public-Sector.webp",
      bgGradient: "bg-gradient-to-br from-[#244C63] via-[#1C3B4E] to-[#122734]",
      isWide: false,
    },
    {
      id: "manufacturing",
      category: "MANUFACTURING & OT",
      title: "Industrial IoT & Air-Gapped Factory Networks",
      btnText: "Explore Manufacturing",
      href: "/industries/manufacturing",
      image: "/assets/industries/Manufacturing.webp",
      bgGradient: "bg-gradient-to-br from-[#6D2E37] via-[#5A242B] to-[#3B171C]",
      isWide: false,
    },
    {
      id: "tech",
      category: "TECHNOLOGY & SAAS",
      title: "Cloud-Native SaaS, Kubernetes & 99.999% SLAs",
      btnText: "Explore SaaS Ops",
      href: "/industries/technology-software",
      image: "/assets/industries/Telecommunications.webp",
      bgGradient: "bg-gradient-to-br from-[#205187] via-[#19406B] to-[#102B49]",
      isWide: true,
    },
  ];

  return (
    <section className="py-24 bg-[#030303] text-white relative overflow-hidden">
      {/* Background ambient lighting halo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[95vw] max-w-[1300px] h-[500px] bg-gradient-to-r from-red-600/10 via-rose-500/15 to-red-600/10 rounded-[100%] blur-[140px] pointer-events-none opacity-70" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Category Navigation Filter */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-4 mb-8 no-scrollbar gap-2 sm:gap-4 border-b border-white/[0.06]">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap transition-all duration-300 ${
                activeTab === cat.id
                  ? "bg-white text-black shadow-md"
                  : "text-zinc-400 hover:text-white hover:bg-white/[0.06]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Section Heading matching reference typography */}
        <div className="max-w-3xl mb-12">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-white tracking-wide font-sans drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            Industries.
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 mt-3 font-normal leading-relaxed">
            The latest and best technology operations, compliance frameworks, and cloud architectures selected for your vertical.
          </p>
        </div>

        {/* Asymmetrical 6-Card Magazine / Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {cards.map((card) => {
            if (card.isWide) {
              return (
                <Link
                  key={card.id}
                  href={card.href}
                  className={`lg:col-span-2 rounded-3xl ${card.bgGradient} relative overflow-hidden flex flex-col justify-between p-7 sm:p-9 min-h-[340px] border border-white/10 hover:border-white/30 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 group cursor-pointer`}
                >
                  {/* Left Column Content */}
                  <div className="relative z-10 max-w-sm flex flex-col justify-between h-full">
                    <div>
                      <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-white/75 block mb-2">
                        {card.category}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug">
                        {card.title}
                      </h3>
                    </div>

                    <div className="pt-10">
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-zinc-950 text-xs sm:text-sm font-bold shadow-md group-hover:bg-brand-red group-hover:text-white transition-all duration-300">
                        <span>{card.btnText}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>

                  {/* Right Image Cutout */}
                  <div className="absolute right-0 top-0 bottom-0 w-1/2 flex items-center justify-end overflow-hidden pointer-events-none p-4 sm:p-6">
                    <div className="relative w-full h-full max-w-[280px] rounded-2xl overflow-hidden shadow-2xl opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700">
                      <Image
                        src={card.image}
                        alt={card.title}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />
                    </div>
                  </div>
                </Link>
              );
            }

            return (
              <Link
                key={card.id}
                href={card.href}
                className={`lg:col-span-1 rounded-3xl ${card.bgGradient} relative overflow-hidden flex flex-col justify-between p-6 sm:p-7 min-h-[340px] border border-white/10 hover:border-white/30 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 group cursor-pointer`}
              >
                {/* Text Content */}
                <div className="relative z-10">
                  <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-white/75 block mb-2">
                    {card.category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">
                    {card.title}
                  </h3>
                </div>

                {/* Lower Section Image */}
                <div className="absolute inset-x-0 bottom-0 h-44 overflow-hidden pointer-events-none">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover object-center opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                </div>

                {/* Floating Bottom Button */}
                <div className="relative z-10 pt-32">
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-zinc-950 text-xs sm:text-sm font-bold shadow-md group-hover:bg-brand-red group-hover:text-white transition-all duration-300">
                    <span>{card.btnText}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
