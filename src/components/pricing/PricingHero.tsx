"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const GridScan = dynamic(() => import("@/components/ui/GridScan"), {
  ssr: false,
});

export const PricingHero: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative w-full overflow-hidden flex flex-col justify-center items-center text-center -mt-24 pt-36 sm:pt-40 md:pt-44 pb-12 sm:pb-16 min-h-[60vh] sm:min-h-[68vh]">
      {/* 3D WebGL GridScan Background */}
      <div className="absolute inset-0 w-full h-full pointer-events-auto">
        {mounted && (
          <GridScan
            linesColor="#27272a"
            scanColor="#f43f5e"
            cells={8}
            depth={3.2}
            scanDuration={2.4}
            scanDelay={1.6}
            clickEffect="ping"
            glow={0.85}
            trail={0.65}
            interactive={true}
            autoScan={true}
          />
        )}
      </div>

      {/* Atmospheric center brand glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[450px] bg-rose-600/10 blur-[160px] rounded-full pointer-events-none" />

      {/* Hero Content Container - Centered */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pointer-events-none">
        {/* Simple Premium Heading Title */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-white tracking-wide leading-[1.12] drop-shadow-[0_4px_30px_rgba(0,0,0,0.95)] mb-6 sm:mb-8">
          Transparent Pricing. <br className="hidden sm:inline" />
          <span className="font-normal text-rose-500">Zero Surprises.</span>
        </h1>

        {/* Quote Only */}
        <blockquote className="text-base sm:text-xl md:text-2xl lg:text-3xl font-light text-zinc-300 tracking-wide italic max-w-3xl mx-auto drop-shadow-md leading-relaxed">
          &ldquo;Predictable engineering investment with 100% published rates, zero hidden fees, and contractual SLAs.&rdquo;
        </blockquote>
      </div>

      {/* Bottom Deep Black Gradient Vignette for Seamless Transition into Pricing Content */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none z-[5]" />
    </section>
  );
};

export default PricingHero;
