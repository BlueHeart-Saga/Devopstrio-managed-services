"use client";

import React from "react";
import dynamic from "next/dynamic";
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
    <section className="relative w-full min-h-[460px] sm:min-h-[520px] flex items-center justify-center bg-black overflow-hidden border-b border-white/[0.06]">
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
        <div className="text-center max-w-5xl mx-auto pointer-events-none">
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white tracking-wide leading-[1.25] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            {industry.heroHeadline}
          </h1>
        </div>
      </div>
    </section>
  );
};

export default IndustryDetailHero;
