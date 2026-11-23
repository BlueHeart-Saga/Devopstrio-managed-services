"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";

const GridScan = dynamic(() => import("@/components/ui/GridScan"), {
  ssr: false,
});

export const PricingHero: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative w-full overflow-hidden min-h-[480px] sm:min-h-[540px] flex flex-col justify-center items-center text-center -mt-24 pt-32 pb-16">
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
            glow={0.8}
            trail={0.6}
            interactive={true}
            autoScan={true}
          />
        )}
      </div>

      {/* Atmospheric center brand glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-rose-600/10 blur-[140px] rounded-full pointer-events-none" />

      {/* Hero Content Container - Pointer events none for canvas interaction behind, auto on links/text */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pointer-events-none space-y-6">
        {/* Simple Breadcrumb */}
        <nav className="flex items-center justify-center gap-2 text-sm font-light tracking-wide text-zinc-400 mb-2 pointer-events-auto">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span className="text-zinc-600">/</span>
          <span className="text-zinc-200">Pricing</span>
        </nav>

        {/* Heading Title Only */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-light text-white tracking-wide leading-[1.15] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
          Transparent Pricing. <br className="hidden sm:inline" />
          <span className="font-normal text-rose-500">Zero Surprises.</span>
        </h1>

        {/* Quote Only */}
        <blockquote className="text-lg sm:text-xl md:text-2xl font-light text-zinc-300 tracking-wide italic max-w-2xl mx-auto drop-shadow-md pt-2">
          &ldquo;Predictable engineering investment with 100% published rates, zero hidden fees, and contractual SLAs.&rdquo;
        </blockquote>
      </div>

      {/* Bottom Deep Black Gradient Vignette for Seamless Transition into Pricing Content */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none z-[5]" />
    </div>
  );
};

export default PricingHero;
