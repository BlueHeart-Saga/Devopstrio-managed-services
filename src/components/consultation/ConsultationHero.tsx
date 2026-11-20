"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";

const SwarmCursor = dynamic(() => import("@/components/ui/SwarmCursor"), {
  ssr: false,
});

export function ConsultationHero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative w-full min-h-[500px] sm:min-h-[580px] md:min-h-[620px] overflow-hidden flex items-center justify-center bg-black">
      {/* Interactive SwarmCursor WebGL Canvas */}
      {mounted && (
        <div className="absolute inset-0 w-full h-full pointer-events-auto">
          <SwarmCursor
            count={900}
            size={2.8}
            spread={100}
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
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black via-black/70 to-transparent pointer-events-none z-10" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black via-black/85 to-transparent pointer-events-none z-10" />

      {/* Feel-Good Simple Quote & Managed Services Heading */}
      <div className="relative z-20 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pointer-events-none select-none py-16 sm:py-20">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs sm:text-sm font-medium mb-6 backdrop-blur-md">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
          <span>Strategic Technology Advisory</span>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-white tracking-tight leading-[1.08] drop-shadow-[0_4px_32px_rgba(0,0,0,0.95)]">
          Building the tech foundation <br className="hidden sm:inline" />
          <span className="font-normal text-rose-500">
            that keeps you one jump ahead.
          </span>
        </h1>

        <p className="mt-5 sm:mt-7 text-base sm:text-lg md:text-xl text-zinc-300 font-normal max-w-3xl mx-auto leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
          &ldquo;Great technology operations should be seamless and dependable. Partner with Devopstrio to accelerate your cloud, automate delivery pipelines, and secure 24/7 peace of mind.&rdquo;
        </p>
      </div>
    </div>
  );
}

export default ConsultationHero;
