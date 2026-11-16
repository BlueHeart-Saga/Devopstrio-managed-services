"use client";

import React from "react";

export const OurImpactSection: React.FC = () => {
  return (
    <section className="w-full bg-black text-white pt-4 sm:pt-6 pb-14 sm:pb-20 relative overflow-hidden font-sans">
      {/* Subtle Ambient Red Glow in Background (Pure Black Canvas Theme) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] max-w-[1100px] h-72 bg-rose-600/5 rounded-full blur-[130px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Simple Single Short Line Heading */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            Our <span className="font-normal text-rose-500">Impact</span>
          </h2>
        </div>

        {/* Top Horizontal Border Line (Directly on Pure Black Canvas - No Card/Coverup Border) */}
        <div className="w-full border-t border-zinc-800" />

        {/* Main Stats Row (Pure Architectural Line Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-8 sm:py-12 items-center">
          
          {/* Left Hero Giant Stat (5 Columns): 99.99% */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <span className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-semibold text-rose-500 tracking-tight leading-none drop-shadow-[0_0_35px_rgba(244,63,94,0.25)]">
              99.99%
            </span>
            <span className="text-sm sm:text-base font-normal text-zinc-400 tracking-wider mt-4 uppercase">
              Uptime SLA Guarantee
            </span>
          </div>

          {/* Right Stats (7 Columns): 2 Rows of 3 Stats with Mid Horizontal Divider Line */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Top Row (3 Stats) */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6">
              <div>
                <span className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-rose-500 tracking-tight leading-none block mb-2 drop-shadow-[0_0_20px_rgba(244,63,94,0.2)]">
                  &lt; 15m
                </span>
                <span className="text-xs sm:text-sm font-normal text-zinc-400 block leading-snug">
                  Response Time
                </span>
              </div>

              <div>
                <span className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-rose-500 tracking-tight leading-none block mb-2 drop-shadow-[0_0_20px_rgba(244,63,94,0.2)]">
                  24/7
                </span>
                <span className="text-xs sm:text-sm font-normal text-zinc-400 block leading-snug">
                  Active SOC
                </span>
              </div>

              <div>
                <span className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-rose-500 tracking-tight leading-none block mb-2 drop-shadow-[0_0_20px_rgba(244,63,94,0.2)]">
                  38%
                </span>
                <span className="text-xs sm:text-sm font-normal text-zinc-400 block leading-snug">
                  Cloud Savings
                </span>
              </div>
            </div>

            {/* Mid Horizontal Divider Line separating Row 1 & Row 2 */}
            <div className="w-full border-t border-zinc-800/80 my-6 sm:my-8" />

            {/* Bottom Row (3 Stats) */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6">
              <div>
                <span className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-rose-500 tracking-tight leading-none block mb-2 drop-shadow-[0_0_20px_rgba(244,63,94,0.2)]">
                  15k+
                </span>
                <span className="text-xs sm:text-sm font-normal text-zinc-400 block leading-snug">
                  Fleet Endpoints
                </span>
              </div>

              <div>
                <span className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-rose-500 tracking-tight leading-none block mb-2 drop-shadow-[0_0_20px_rgba(244,63,94,0.2)]">
                  100%
                </span>
                <span className="text-xs sm:text-sm font-normal text-zinc-400 block leading-snug">
                  Audit Pass
                </span>
              </div>

              <div>
                <span className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-rose-500 tracking-tight leading-none block mb-2 drop-shadow-[0_0_20px_rgba(244,63,94,0.2)]">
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
