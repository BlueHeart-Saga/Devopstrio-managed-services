"use client";

import React from "react";
import dynamic from "next/dynamic";

const DotField = dynamic(() => import("@/components/ui/DotField"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-black" />,
});

export const ManagedServicesHero: React.FC = () => {
  return (
    <section className="relative w-full min-h-[460px] sm:min-h-[520px] flex items-center justify-center bg-black overflow-hidden border-b border-white/[0.06]">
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20 sm:py-28 flex flex-col items-center">
        <div className="text-center max-w-5xl mx-auto pointer-events-none">
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white tracking-wide leading-[1.25] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            End-to-End Managed IT <br className="hidden sm:inline" />
            <span className="font-normal text-white">Services for UK Businesses</span>
          </h1>
        </div>
      </div>
    </section>
  );
};

export default ManagedServicesHero;
