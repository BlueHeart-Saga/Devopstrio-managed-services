"use client";

import React from "react";
import dynamic from "next/dynamic";
import { TrustBar } from "./TrustBar";

const DotGrid = dynamic(() => import("@/components/ui/DotGrid"), {
  ssr: false,
});

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden w-full bg-black -mt-24 sm:-mt-28 md:-mt-32">
      {/* Interactive DotGrid Background covering all the way to top, behind navbar, headline, and partner logos */}
      <div className="absolute inset-0 w-full h-full">
        <DotGrid
          baseColor="#3f3f46"
          activeColor="#ffffff"
          shape="circle"
          dotSize={3}
          gap={22}
          proximity={150}
          strength={1.2}
          bounce={0.6}
          tension={0.4}
          returnDuration={0.8}
          shockRadius={320}
          shockStrength={5}
          swell={0.8}
          stretch={0.4}
          glow={0.6}
          fade={0}
          opacity={0.95}
          intro={true}
          mouseInteraction={true}
          clickShock={true}
        />
      </div>

      {/* Subtle Central Glow Behind Headline */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[320px] bg-red-600/10 blur-[140px] rounded-full pointer-events-none z-[1]" />

      {/* Hero Content: Headline + Integrated Frameless Partner Logos & Scrolling Ribbon */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 md:pt-40 pb-12 sm:pb-16">
        <div className="text-center max-w-5xl mx-auto mb-10 sm:mb-14 pointer-events-none">
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white tracking-wide leading-[1.25] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            We Manage Your Technology. <br className="hidden sm:inline" />
            You Focus on Growth.
          </h1>
        </div>

        {/* Frameless Trusted Partner Logos & Infinite Marquee Covered by Hero DotGrid */}
        <TrustBar />
      </div>

      {/* Bottom Subtle Vignette for Seamless Theme Blending into next section */}
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black via-black/60 to-transparent pointer-events-none z-[2]" />
    </section>
  );
};

export default HeroSection;
