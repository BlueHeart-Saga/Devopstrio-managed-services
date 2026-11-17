"use client";

import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { SlidersHorizontal, ShieldCheck } from "lucide-react";

const DotField = dynamic(() => import("@/components/ui/DotField"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-black" />,
});

export const ManagedServicesHero: React.FC = () => {
  return (
    <section className="relative w-full py-16 md:py-24 bg-black overflow-hidden border-b border-white/[0.06]">
      {/* Interactive DotField Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-auto">
        <DotField
          gradientFrom="#e11d48"
          gradientTo="#FF9FFC"
          dotRadius={1.5}
          dotSpacing={14}
          cursorRadius={240}
          bulgeStrength={0.6}
          glowColor="#ffffff"
          glowRadius={160}
          glowIntensity={0.8}
          baseOpacity={0.4}
          sparkle={true}
          speed={0.8}
          className="w-full h-full"
        />
        {/* Soft Vignettes for Typography Legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/40 to-black pointer-events-none" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/30 to-black/85 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light text-white tracking-wide leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            Complete Managed <span className="font-normal text-rose-500">Services Portfolio</span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed font-normal max-w-2xl mx-auto drop-shadow-md">
            Comprehensive suite of managed technology operations designed to keep your business secure, resilient, and optimized for scale.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/service-finder"
              className="px-6 py-3 rounded-full bg-zinc-900/90 hover:bg-zinc-800 text-white text-xs sm:text-sm font-medium border border-white/10 flex items-center gap-2 transition-all shadow-lg backdrop-blur-sm"
            >
              <SlidersHorizontal className="w-4 h-4 text-rose-500" />
              Try Service Finder
            </Link>
            <Link
              href="/request-it-assessment"
              className="px-6 py-3 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-semibold shadow-[0_0_20px_rgba(225,29,72,0.35)] flex items-center gap-2 transition-all"
            >
              <ShieldCheck className="w-4 h-4" />
              Request Free Assessment
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ManagedServicesHero;
