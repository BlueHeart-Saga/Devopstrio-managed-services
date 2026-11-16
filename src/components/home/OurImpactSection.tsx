"use client";

import React from "react";

export const OurImpactSection: React.FC = () => {
  return (
    <section className="w-full bg-black text-white pt-2 sm:pt-4 pb-12 sm:pb-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Simple Clean Section Header (No telemetry strip, no card view) */}
        <div className="mb-5 sm:mb-6 flex items-baseline justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-widest text-rose-500">
              Our Impact
            </span>
            <span className="text-zinc-700">•</span>
            <span className="text-xs sm:text-sm font-light text-zinc-400 tracking-wide">
              Contractually Guaranteed SLA Telemetry
            </span>
          </div>
        </div>

        {/* Top Horizontal Border Line */}
        <div className="w-full border-t border-zinc-800" />

        {/* Main Stats Row (Pure Simple UI - No Cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-8 sm:py-10 items-center">
          
          {/* Left Hero Giant Stat (5 Columns): 99.99% */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <span className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-semibold text-rose-500 tracking-tight leading-none">
              99.99%
            </span>
            <span className="text-sm sm:text-base font-normal text-zinc-300 tracking-wide mt-3 uppercase">
              Uptime SLA
            </span>
          </div>

          {/* Right Stats (7 Columns): 2 Rows of 3 Stats with Mid Horizontal Divider Line */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Top Row (3 Stats) */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6">
              <div>
                <span className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-rose-500 tracking-tight leading-none block mb-2">
                  &lt; 15m
                </span>
                <span className="text-xs sm:text-sm font-normal text-zinc-400 block leading-snug">
                  Response Time
                </span>
              </div>

              <div>
                <span className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-rose-500 tracking-tight leading-none block mb-2">
                  24/7
                </span>
                <span className="text-xs sm:text-sm font-normal text-zinc-400 block leading-snug">
                  Active SOC
                </span>
              </div>

              <div>
                <span className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-rose-500 tracking-tight leading-none block mb-2">
                  38%
                </span>
                <span className="text-xs sm:text-sm font-normal text-zinc-400 block leading-snug">
                  Cloud Savings
                </span>
              </div>
            </div>

            {/* Mid Horizontal Divider Line separating Row 1 & Row 2 */}
            <div className="w-full border-t border-zinc-800/80 my-6 sm:my-7" />

            {/* Bottom Row (3 Stats) */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6">
              <div>
                <span className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-rose-500 tracking-tight leading-none block mb-2">
                  15k+
                </span>
                <span className="text-xs sm:text-sm font-normal text-zinc-400 block leading-snug">
                  Fleet Endpoints
                </span>
              </div>

              <div>
                <span className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-rose-500 tracking-tight leading-none block mb-2">
                  100%
                </span>
                <span className="text-xs sm:text-sm font-normal text-zinc-400 block leading-snug">
                  Audit Pass
                </span>
              </div>

              <div>
                <span className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-rose-500 tracking-tight leading-none block mb-2">
                  0
                </span>
                <span className="text-xs sm:text-sm font-normal text-zinc-400 block leading-snug">
                  Zero Breaches
                </span>
              </div>
            </div>

          </div>

        </div>

        {/* Bottom Horizontal Border Line */}
        <div className="w-full border-b border-zinc-800" />

      </div>
    </section>
  );
};

export default OurImpactSection;
