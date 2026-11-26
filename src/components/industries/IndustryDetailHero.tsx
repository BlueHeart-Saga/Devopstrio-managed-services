"use client";

import React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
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
    <section className="relative w-full min-h-[460px] sm:min-h-[520px] flex items-center justify-center bg-black overflow-hidden">
      {/* 1. React Bits PixelSnow Interactive Background - Crisp White Snow with Subtle Rose Accents */}
      <div className="absolute inset-0 overflow-hidden pointer-events-auto">
        {/* Primary White Snow Flakes */}
        <PixelSnow
          color="#ffffff"
          variant="snowflake"
          density={0.4}
          speed={0.85}
          wind={0.15}
          sway={0.4}
          flakeSize={1}
          pixelSize={3}
          glow={0.85}
          twinkle={0.35}
          mouseInteraction={true}
          opacity={0.85}
          className="w-full h-full"
        />
        {/* Secondary Subtle Rose Flakes */}
        <div className="absolute inset-0 pointer-events-none opacity-40">
          <PixelSnow
            color="#f43f5e"
            variant="snowflake"
            density={0.12}
            speed={0.65}
            wind={0.2}
            sway={0.5}
            flakeSize={1.1}
            pixelSize={3}
            glow={0.6}
            twinkle={0.25}
            mouseInteraction={false}
            opacity={0.55}
            className="w-full h-full"
          />
        </div>
        {/* Vignette Gradients for Legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/75 pointer-events-none" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/30 to-black/85 pointer-events-none" />
      </div>

      {/* 2. Hero Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20 sm:py-28 flex flex-col items-center">
        <div className="text-center max-w-5xl mx-auto space-y-6 sm:space-y-8">
          <h1 className="pointer-events-none text-3xl sm:text-5xl md:text-6xl font-light text-white tracking-wide leading-[1.2] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)] text-balance">
            {industry.heroHeadline}
          </h1>
          <p className="pointer-events-none text-base sm:text-lg md:text-xl text-zinc-200 font-light leading-relaxed max-w-3xl mx-auto drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
            {industry.heroSubheadline}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link
              href="/request-consultation"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white text-black text-base font-medium hover:bg-zinc-200 transition-colors"
            >
              Talk to an Industry Expert
            </Link>
            <Link
              href="/request-it-assessment"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-black/60 border border-white/20 text-white text-base font-medium hover:bg-black/80 hover:border-white/40 transition-colors backdrop-blur-sm"
            >
              Get a Free IT Assessment
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustryDetailHero;
