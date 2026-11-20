"use client";

import React from "react";
import dynamic from "next/dynamic";
import { TrustBar } from "./TrustBar";

const DotGrid = dynamic(() => import("@/components/ui/DotGrid"), {
  ssr: false,
});

export const HeroSection: React.FC = () => {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative overflow-hidden w-full bg-black pt-24 sm:pt-32 md:pt-36 pb-8 sm:pb-12">
      {/* Interactive DotGrid Background covering the entire unified Hero and Ecosystem section */}
      <div className="absolute inset-0 w-full h-full">
        {mounted && (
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
        )}
      </div>

      {/* Subtle Central Glow Behind Headline and Logos */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[450px] bg-red-600/10 blur-[160px] rounded-full pointer-events-none z-[1]" />

      {/* Main Unified Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        {/* Hero Headline */}
        <div className="text-center max-w-5xl mx-auto pointer-events-none mb-10 sm:mb-14">
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white tracking-wide leading-[1.25] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            We Manage Your Technology. <br className="hidden sm:inline" />
            You Focus on Growth.
          </h1>
        </div>

        {/* Unified Trusted Partner Ecosystem (3 rows, 12 MSP-relevant logos, no border, same background) */}
        <TrustBar />
      </div>

      {/* Bottom Deep Black Shadow & Gradient Vignette for Seamless Premium Transition into Next Section */}
      <div className="absolute inset-x-0 bottom-0 h-36 sm:h-52 bg-gradient-to-t from-black via-black/90 to-transparent pointer-events-none z-[2]" />
    </section>
  );
};

export default HeroSection;
