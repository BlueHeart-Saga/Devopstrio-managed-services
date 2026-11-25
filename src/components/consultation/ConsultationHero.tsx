"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";

const SwarmCursor = dynamic(() => import("@/components/ui/SwarmCursor"), {
  ssr: false,
});

interface ConsultationHeroProps {
  children?: React.ReactNode;
}

export function ConsultationHero({ children }: ConsultationHeroProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative w-full bg-black overflow-hidden pt-16 sm:pt-20 md:pt-24 pb-12 sm:pb-20">
      {/* Interactive SwarmCursor WebGL Canvas (Spans entire Hero + Form) */}
      {mounted && (
        <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
          <SwarmCursor
            count={1000}
            size={2.8}
            spread={110}
            swirl={0.65}
            clickEffect="burst"
            color="#ffffff"
            accentColor="#f43f5e"
            speed={1.1}
            trail={0.7}
            wander={0.5}
            depth={0.75}
            className="w-full h-full"
          />
        </div>
      )}

      {/* Subtle Top & Bottom Gradient Masks to blend flawlessly into pure black */}
      <div className="absolute inset-x-0 top-0 h-20 sm:h-28 bg-gradient-to-b from-black via-black/80 to-transparent pointer-events-none z-10" />
      <div className="absolute inset-x-0 bottom-0 h-20 sm:h-32 bg-gradient-to-t from-black via-black/90 to-transparent pointer-events-none z-10" />

      {/* Feel-Good Short Quote Heading */}
      <div className="relative z-20 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto pointer-events-none select-none pb-4 sm:pb-8">
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white tracking-tight leading-tight drop-shadow-[0_4px_32px_rgba(0,0,0,0.95)]">
          &ldquo;Let&apos;s Talk About Your <span className="font-light text-white">Technology Goals.&rdquo;</span>
        </h1>
        <p className="mt-2.5 sm:mt-3 text-sm sm:text-base md:text-lg text-white/90 font-light italic max-w-xl mx-auto tracking-wide drop-shadow-md">
          &ldquo;Great partnerships create extraordinary futures.&rdquo;
        </p>
      </div>

      {/* Embedded Form Section (Covered seamlessly by the same interactive background) */}
      {children && (
        <div className="relative z-20 pointer-events-auto">
          {children}
        </div>
      )}
    </div>
  );
}

export default ConsultationHero;
