"use client";

import React from "react";
import dynamic from "next/dynamic";

const Hyperspeed = dynamic(() => import("@/components/ui/Hyperspeed"), {
  ssr: false,
});

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden w-full min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] flex items-center justify-center bg-black">
      {/* 3D Hyperspeed WebGL Background */}
      <div className="absolute inset-0 w-full h-full">
        <Hyperspeed
          curve="winding"
          curvature={0.8}
          speed={1.1}
          boost={2.8}
          fov={90}
          boostFov={125}
          lanes={3}
          roadWidth={10}
          medianWidth={2}
          density={40}
          trailLength={1}
          lightSize={1.1}
          poles={20}
          dust={120}
          glow={0.65}
          reflections={0.5}
          roadOpacity={0.12}
          steer={0.35}
          tailColors={["#ff2a55", "#e11d48", "#881337"]}
          headColors={["#03b3c3", "#0e5ea5", "#1e293b"]}
          poleColors={["#ff2a55"]}
          interactive
        />
      </div>

      {/* Top & Bottom Gradient Blends for Seamless Integration */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black via-black/60 to-transparent pointer-events-none z-[1]" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none z-[1]" />

      {/* Subtle Central Dark Radial Glow for Text Legibility */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-black/60 blur-[100px] rounded-full pointer-events-none z-[1]" />

      {/* Hero Headline Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pointer-events-none py-20">
        <div className="text-center max-w-5xl mx-auto">
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-[1.12] drop-shadow-[0_8px_30px_rgba(0,0,0,0.95)]">
            We Manage Your Technology.{" "}
            <span className="bg-gradient-to-r from-white via-zinc-100 to-rose-500 bg-clip-text text-transparent">
              You Focus on Growth.
            </span>
          </h1>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
