"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { ChevronDown } from "lucide-react";

const GridScan = dynamic(() => import("@/components/ui/GridScan"), {
  ssr: false,
});

export const PricingHero: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollToPricing = () => {
    const el = document.getElementById("pricing-content");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full h-screen min-h-[100dvh] overflow-hidden flex flex-col justify-between items-center text-center -mt-24 pt-24 pb-8">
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

      {/* Spacer to push content to true center */}
      <div className="w-full h-4" />

      {/* Hero Content Container - Vertically & Horizontally Centered */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pointer-events-none my-auto">
        {/* Simple Premium Heading Title */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-white tracking-wide leading-[1.12] drop-shadow-[0_4px_30px_rgba(0,0,0,0.95)] mb-8">
          Transparent Pricing. <br className="hidden sm:inline" />
          <span className="font-normal text-rose-500">Zero Surprises.</span>
        </h1>

        {/* Quote Only */}
        <blockquote className="text-base sm:text-xl md:text-2xl lg:text-3xl font-light text-zinc-300 tracking-wide italic max-w-3xl mx-auto drop-shadow-md leading-relaxed">
          &ldquo;Predictable engineering investment with 100% published rates, zero hidden fees, and contractual SLAs.&rdquo;
        </blockquote>
      </div>

      {/* Bottom Scroll Indicator & Seamless Vignette */}
      <div className="relative z-10 pointer-events-auto flex flex-col items-center justify-center mb-4">
        <button
          onClick={scrollToPricing}
          aria-label="Scroll to pricing plans"
          className="flex flex-col items-center gap-2.5 text-zinc-400 hover:text-white transition-all group focus:outline-none"
        >
          <span className="text-xs font-light tracking-[0.25em] uppercase text-zinc-400 group-hover:text-rose-400 transition-colors">
            Explore Published Rates
          </span>
          <div className="w-5 h-9 rounded-full border border-zinc-700/80 group-hover:border-rose-500/60 flex items-start justify-center p-1.5 transition-colors">
            <div className="w-1 h-2 rounded-full bg-rose-500 animate-bounce" />
          </div>
          <ChevronDown className="w-4 h-4 text-zinc-500 group-hover:text-rose-400 group-hover:translate-y-0.5 transition-all -mt-1" />
        </button>
      </div>

      {/* Bottom Deep Black Gradient Vignette for Seamless Transition into Pricing Content */}
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black via-black/85 to-transparent pointer-events-none z-[5]" />
    </section>
  );
};

export default PricingHero;
