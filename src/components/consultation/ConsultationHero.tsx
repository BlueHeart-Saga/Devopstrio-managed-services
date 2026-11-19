"use client";

import React from "react";
import dynamic from "next/dynamic";

const Orb = dynamic(() => import("@/components/ui/Orb"), {
  ssr: false,
});

export function ConsultationHero() {
  return (
    <div className="relative w-full h-[460px] sm:h-[540px] md:h-[600px] overflow-hidden flex items-center justify-center bg-black">
      {/* Background Orb WebGL Canvas */}
      <div className="absolute inset-0 w-full h-full pointer-events-auto">
        <Orb
          colors={["#e11d48", "#fb7185", "#881337"]}
          backgroundColor="#000000"
          hoverIntensity={1}
          trail={1}
          rotateOnHover
          followCursor
          className="w-full h-full"
        />
      </div>

      {/* Subtle Top & Bottom Gradient Masks to blend into pure black */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black via-black/60 to-transparent pointer-events-none z-10" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none z-10" />

      {/* Pure, Simple, Premium Heading (Matches About Hero Architecture) */}
      <div className="relative z-20 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pointer-events-none select-none">
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-white tracking-wide leading-tight drop-shadow-[0_4px_32px_rgba(0,0,0,0.95)]">
          Strategic Consultation. <br />
          <span className="font-normal text-rose-500">
            Let&apos;s Solve It.
          </span>
        </h1>
      </div>
    </div>
  );
}

export default ConsultationHero;
