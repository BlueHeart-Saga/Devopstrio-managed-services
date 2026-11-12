"use client";

import React from "react";
import dynamic from "next/dynamic";

const DotGrid = dynamic(() => import("@/components/ui/DotGrid"), {
  ssr: false,
});

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden w-full min-h-[480px] sm:min-h-[540px] lg:min-h-[600px] flex items-center justify-center bg-black">
      {/* Interactive DotGrid Background from React Bits */}
      <div className="absolute inset-0 w-full h-full">
        <DotGrid
          baseColor="#27272a"
          activeColor="#ffffff"
          shape="circle"
          dotSize={2.5}
          gap={20}
          proximity={140}
          strength={1}
          bounce={0.6}
          tension={0.4}
          returnDuration={0.8}
          shockRadius={320}
          shockStrength={5}
          swell={0.8}
          stretch={0.4}
          glow={0.5}
          fade={0.3}
          opacity={0.9}
          intro={true}
          mouseInteraction={true}
          clickShock={true}
        />
      </div>

      {/* Top & Bottom Subtle Vignettes for Seamless Theme Blending */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black via-black/50 to-transparent pointer-events-none z-[1]" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black via-black/60 to-transparent pointer-events-none z-[1]" />

      {/* Subtle Central Glow Behind Headline */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-red-600/10 blur-[130px] rounded-full pointer-events-none z-[1]" />

      {/* Hero Headline Content - Thin, Sleek, Complete White */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pointer-events-none py-16 sm:py-24">
        <div className="text-center max-w-5xl mx-auto">
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white tracking-wide leading-[1.25] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            We Manage Your Technology. <br className="hidden sm:inline" />
            You Focus on Growth.
          </h1>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
