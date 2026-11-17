"use client";

import React from "react";
import Link from "next/link";
import { 
  Sparkles, 
  Building, 
  Layers, 
  Globe, 
  ShieldCheck,
  ArrowRight 
} from "lucide-react";

export const SolutionsBySize: React.FC = () => {
  const tiers = [
    {
      id: "startup",
      seats: "1 – 25 Seats",
      title: "Startups & Scaleups",
      href: "/service-finder?size=startup",
      icon: Sparkles,
      glowColor: "from-rose-600/15 via-red-500/10 to-transparent",
    },
    {
      id: "sme",
      seats: "25 – 150 Seats",
      title: "SMEs & Growing Teams",
      href: "/service-finder?size=sme",
      icon: Building,
      glowColor: "from-amber-600/15 via-orange-500/10 to-transparent",
    },
    {
      id: "midmarket",
      seats: "150 – 500 Seats",
      title: "Mid-Market Enterprises",
      href: "/service-finder?size=midmarket",
      icon: Layers,
      glowColor: "from-blue-600/15 via-sky-500/10 to-transparent",
    },
    {
      id: "enterprise",
      seats: "500+ Seats",
      title: "Global Enterprise Scale",
      href: "/service-finder?size=enterprise",
      icon: Globe,
      glowColor: "from-indigo-600/15 via-purple-500/10 to-transparent",
    },
    {
      id: "pricing",
      seats: "Guaranteed SLAs",
      title: "Flat Transparent Pricing",
      href: "/service-finder",
      icon: ShieldCheck,
      glowColor: "from-emerald-600/20 via-teal-500/10 to-transparent",
      isSpecial: true,
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-black text-white relative overflow-hidden font-sans border-t border-white/[0.06]">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-rose-600/[0.03] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* 3x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          
          {/* Row 1, Col 1: Section Heading */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-rose-500 block mb-3">
                Tailored IT Operations
              </span>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light text-white tracking-wide leading-[1.2] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
                Solutions <br />
                by <span className="font-normal text-rose-500">Scale</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed mt-4">
              Right-sized managed engineering designed for each phase of growth.
            </p>
          </div>

          {/* Scale Cards */}
          {tiers.map((tier) => (
            <Link
              key={tier.id}
              href={tier.href}
              className={`group relative rounded-3xl bg-zinc-950/70 hover:bg-zinc-900/60 backdrop-blur-2xl border ${
                tier.isSpecial 
                  ? "border-emerald-500/30 hover:border-emerald-500/60" 
                  : "border-white/[0.08] hover:border-zinc-700/80"
              } p-7 sm:p-8 flex flex-col justify-between min-h-[250px] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_16px_40px_rgba(0,0,0,0.85)] overflow-hidden cursor-pointer`}
            >
              {/* Corner ambient neon glow on hover */}
              <div
                className={`absolute -top-16 -right-16 w-44 h-44 rounded-full bg-gradient-to-br ${tier.glowColor} blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
              />

              {/* Top Row: Seats Pill + Borderless Icon */}
              <div className="flex items-center justify-between gap-4 relative z-10 mb-6">
                <span className={`text-[11px] sm:text-xs font-medium px-3.5 py-1 rounded-full tracking-wide ${
                  tier.isSpecial 
                    ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400" 
                    : "bg-white/[0.04] border border-white/[0.08] text-zinc-300 group-hover:border-white/[0.16]"
                } transition-colors`}>
                  {tier.seats}
                </span>

                {/* Borderless Large Icon */}
                <div className={`${
                  tier.isSpecial 
                    ? "text-emerald-400 group-hover:text-emerald-300" 
                    : "text-zinc-400 group-hover:text-rose-400"
                } group-hover:scale-110 transition-transform duration-300 shrink-0`}>
                  <tier.icon className="w-7 h-7 stroke-[1.6]" />
                </div>
              </div>

              {/* Center Title (Clean, no sub-text paragraphs) */}
              <div className="my-auto relative z-10">
                <h3 className={`text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug ${
                  tier.isSpecial 
                    ? "group-hover:text-emerald-400" 
                    : "group-hover:text-rose-400"
                } transition-colors`}>
                  {tier.title}
                </h3>
              </div>

              {/* Bottom Clean Action */}
              <div className="pt-4 mt-6 border-t border-white/[0.06] flex items-center justify-between relative z-10 text-xs sm:text-sm font-semibold transition-colors">
                <span className={`flex items-center gap-1.5 ${
                  tier.isSpecial 
                    ? "text-emerald-400 group-hover:text-emerald-300" 
                    : "text-rose-500 group-hover:text-rose-400"
                }`}>
                  {tier.isSpecial ? "View Pricing Structure" : "Explore Tier"}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </span>
              </div>
            </Link>
          ))}

        </div>
      </div>
    </section>
  );
};

export default SolutionsBySize;
