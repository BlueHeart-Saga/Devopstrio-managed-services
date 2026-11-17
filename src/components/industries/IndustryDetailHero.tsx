"use client";

import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, ShieldCheck, ChevronRight, CheckCircle2, Clock } from "lucide-react";
import { IndustryItem } from "@/data/industriesData";

const PixelSnow = dynamic(() => import("@/components/ui/PixelSnow"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-black" />,
});

export interface IndustryDetailHeroProps {
  industry: IndustryItem;
}

export const IndustryDetailHero: React.FC<IndustryDetailHeroProps> = ({ industry }) => {
  return (
    <section className="relative w-full py-16 md:py-24 bg-black overflow-hidden border-b border-white/[0.06]">
      {/* 1. React Bits PixelSnow Interactive Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-auto">
        <PixelSnow
          color="#f43f5e"
          variant="snowflake"
          density={0.45}
          speed={0.9}
          wind={0.2}
          sway={0.5}
          flakeSize={1}
          pixelSize={3}
          glow={0.8}
          twinkle={0.35}
          mouseInteraction={true}
          opacity={0.8}
          className="w-full h-full"
        />
        {/* Vignette Gradients for Legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/75 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent pointer-events-none" />
      </div>

      {/* 2. Hero Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-950/80 border border-white/10 text-xs sm:text-sm text-zinc-300 font-normal shadow-lg backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            {industry.category}
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light text-white tracking-wide leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            {industry.heroHeadline}
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-zinc-300 leading-relaxed font-normal drop-shadow-md">
            {industry.heroSubheadline}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <Link
              href="/request-consultation"
              className="px-7 py-3.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-semibold shadow-[0_0_24px_rgba(225,29,72,0.4)] flex items-center gap-2 transition-all group"
            >
              Schedule Consultation
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/request-it-assessment"
              className="px-6 py-3.5 rounded-full bg-zinc-900/90 hover:bg-zinc-800 text-white text-xs sm:text-sm font-medium border border-white/10 flex items-center gap-2 transition-all shadow-md backdrop-blur-sm"
            >
              <ShieldCheck className="w-4 h-4 text-rose-500" />
              Request Industry Audit
            </Link>
          </div>

          {/* Metric / SLA Badges Strip */}
          <div className="pt-4 flex flex-wrap items-center gap-3 text-xs sm:text-sm text-zinc-300">
            <span className="px-3.5 py-1.5 rounded-full bg-zinc-950/85 border border-white/[0.08] font-normal flex items-center gap-2 shadow-sm">
              <CheckCircle2 className="w-4 h-4 text-rose-500" />
              {industry.slaTag}
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-zinc-950/85 border border-white/[0.08] font-normal flex items-center gap-2 shadow-sm">
              <Clock className="w-4 h-4 text-rose-500" />
              24/7 Follow-the-Sun SRE
            </span>
            {industry.compliance.slice(0, 2).map((comp, idx) => (
              <span key={idx} className="px-3.5 py-1.5 rounded-full bg-zinc-950/85 border border-white/[0.08] font-normal flex items-center gap-2 shadow-sm">
                <ShieldCheck className="w-4 h-4 text-rose-500" />
                {comp}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustryDetailHero;
