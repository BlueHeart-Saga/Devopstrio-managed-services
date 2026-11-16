"use client";

import React from "react";
import Link from "next/link";
import { 
  Sparkles, 
  Building, 
  Layers, 
  Globe, 
  ArrowRight 
} from "lucide-react";

export const SolutionsBySize: React.FC = () => {
  return (
    <section className="py-24 bg-[#030303] text-white relative overflow-hidden border-t border-white/[0.06]">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-rose-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* 3x2 Grid matching reference image */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          
          {/* Row 1, Col 1: Section Heading (No card background, pure typographic elegance) */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-rose-500 block mb-3">
                Tailored IT Operations
              </span>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light text-white tracking-wide leading-[1.2] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
                Solutions <br />
                by Scale
              </h2>
            </div>
            <p className="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed mt-6">
              Right-sized managed engineering engineered for each phase of growth, eliminating operational bottlenecks from day one.
            </p>
          </div>

          {/* Row 1, Col 2: Card 1 - Startups & Scaleups */}
          <Link
            href="/service-finder?size=startup"
            className="p-7 sm:p-8 rounded-[28px] bg-zinc-900/40 hover:bg-zinc-900/80 border border-white/[0.08] hover:border-zinc-700/80 transition-all duration-300 flex flex-col justify-between min-h-[290px] group relative backdrop-blur-sm shadow-lg hover:shadow-2xl hover:-translate-y-0.5"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[11px] font-bold text-rose-500 uppercase tracking-wider block mb-1">
                  1 – 25 Seats
                </span>
                <h3 className="text-2xl font-light tracking-wide text-white group-hover:text-rose-400 transition-colors">
                  Startups &<br />Scaleups
                </h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-300 group-hover:text-white group-hover:scale-105 transition-all">
                <Sparkles className="w-6 h-6 stroke-[1.6]" />
              </div>
            </div>

            <div className="my-4 flex justify-end">
              <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-white group-hover:translate-x-1.5 transition-all" />
            </div>

            <p className="text-sm text-zinc-400 font-normal leading-relaxed">
              Agile GitOps CI/CD pipelines, cloud credits governance, zero-touch employee onboarding, and shared engineering retainers.
            </p>
          </Link>

          {/* Row 1, Col 3: Card 2 - SMEs & Growing */}
          <Link
            href="/service-finder?size=sme"
            className="p-7 sm:p-8 rounded-[28px] bg-zinc-900/40 hover:bg-zinc-900/80 border border-white/[0.08] hover:border-zinc-700/80 transition-all duration-300 flex flex-col justify-between min-h-[290px] group relative backdrop-blur-sm shadow-lg hover:shadow-2xl hover:-translate-y-0.5"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[11px] font-bold text-rose-500 uppercase tracking-wider block mb-1">
                  25 – 150 Seats
                </span>
                <h3 className="text-2xl font-light tracking-wide text-white group-hover:text-rose-400 transition-colors">
                  SMEs &<br />Growing
                </h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-300 group-hover:text-white group-hover:scale-105 transition-all">
                <Building className="w-6 h-6 stroke-[1.6]" />
              </div>
            </div>

            <div className="my-4 flex justify-end">
              <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-white group-hover:translate-x-1.5 transition-all" />
            </div>

            <p className="text-sm text-zinc-400 font-normal leading-relaxed">
              Complete outsourced IT helpdesk with under 10-minute response, Microsoft 365 device fleet security, and Cyber Essentials.
            </p>
          </Link>

          {/* Row 2, Col 1: Card 3 - Mid-Market Enterprises */}
          <Link
            href="/service-finder?size=midmarket"
            className="p-7 sm:p-8 rounded-[28px] bg-zinc-900/40 hover:bg-zinc-900/80 border border-white/[0.08] hover:border-zinc-700/80 transition-all duration-300 flex flex-col justify-between min-h-[290px] group relative backdrop-blur-sm shadow-lg hover:shadow-2xl hover:-translate-y-0.5"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[11px] font-bold text-rose-500 uppercase tracking-wider block mb-1">
                  150 – 500 Seats
                </span>
                <h3 className="text-2xl font-light tracking-wide text-white group-hover:text-rose-400 transition-colors">
                  Mid-Market<br />Enterprises
                </h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-300 group-hover:text-white group-hover:scale-105 transition-all">
                <Layers className="w-6 h-6 stroke-[1.6]" />
              </div>
            </div>

            <div className="my-4 flex justify-end">
              <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-white group-hover:translate-x-1.5 transition-all" />
            </div>

            <p className="text-sm text-zinc-400 font-normal leading-relaxed">
              Co-managed IT pods augmenting internal teams with cloud architects, DBA specialists, FinOps reviews, and 24/7 coverage.
            </p>
          </Link>

          {/* Row 2, Col 2: Card 4 - Enterprise Scale */}
          <Link
            href="/service-finder?size=enterprise"
            className="p-7 sm:p-8 rounded-[28px] bg-zinc-900/40 hover:bg-zinc-900/80 border border-white/[0.08] hover:border-zinc-700/80 transition-all duration-300 flex flex-col justify-between min-h-[290px] group relative backdrop-blur-sm shadow-lg hover:shadow-2xl hover:-translate-y-0.5"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[11px] font-bold text-rose-500 uppercase tracking-wider block mb-1">
                  500+ Seats
                </span>
                <h3 className="text-2xl font-light tracking-wide text-white group-hover:text-rose-400 transition-colors">
                  Enterprise<br />Scale
                </h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-300 group-hover:text-white group-hover:scale-105 transition-all">
                <Globe className="w-6 h-6 stroke-[1.6]" />
              </div>
            </div>

            <div className="my-4 flex justify-end">
              <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-white group-hover:translate-x-1.5 transition-all" />
            </div>

            <p className="text-sm text-zinc-400 font-normal leading-relaxed">
              Dedicated follow-the-sun SRE operations pods, contractually backed 99.99% uptime SLAs, and ISO 27001 / SOC 2 governance.
            </p>
          </Link>

          {/* Row 2, Col 3: Card 5 - Accent Pricing Card (Solid Green with Wallpaper Currency Watermark Pattern) */}
          <Link
            href="/service-finder"
            className="p-7 sm:p-8 rounded-[28px] bg-emerald-600 hover:bg-emerald-500 text-white transition-all duration-300 flex flex-col justify-between min-h-[290px] group relative overflow-hidden shadow-[0_15px_40px_rgba(16,185,129,0.3)] hover:-translate-y-0.5"
          >
            {/* Currency watermark pattern matching reference */}
            <svg
              className="absolute inset-0 w-full h-full opacity-20 pointer-events-none select-none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern
                  id="currency-pattern"
                  width="64"
                  height="64"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(18)"
                >
                  <text x="12" y="24" fill="white" fontSize="22" fontWeight="900" fontFamily="sans-serif">
                    $
                  </text>
                  <text x="44" y="52" fill="white" fontSize="20" fontWeight="900" fontFamily="sans-serif">
                    £
                  </text>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#currency-pattern)" />
            </svg>

            <div className="relative z-10">
              <span className="text-[11px] font-bold text-emerald-100 uppercase tracking-wider block mb-1">
                Transparent SLAs & Retainers
              </span>
              <h3 className="text-2xl font-extrabold text-white tracking-tight leading-tight">
                Financial-Backed<br />Flat Pricing
              </h3>
            </div>

            <div className="relative z-10 pt-8 flex items-center justify-between text-white font-bold text-base sm:text-lg border-t border-emerald-500/50">
              <span>View pricing</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
            </div>
          </Link>

        </div>
      </div>
    </section>
  );
};
