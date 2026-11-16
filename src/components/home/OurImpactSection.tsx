"use client";

import React from "react";

export const OurImpactSection: React.FC = () => {
  return (
    <section className="w-full bg-black text-white pt-6 sm:pt-10 pb-16 sm:pb-24 relative overflow-hidden font-sans">
      {/* Ambient Red Gradient Lighting & Glows (Ref: LeadershipImpactDeliver.tsx) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[90vw] max-w-[1200px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(225,29,72,0.12),transparent_70%)] pointer-events-none z-0" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-rose-600/10 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-48 bg-rose-600/10 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Header with Arrow, Big Heading & Sub Quote (Ref: LeadershipImpactDeliver.tsx) */}
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-14 relative z-10 flex flex-col items-center">
          {/* Top-to-bottom straight arrow with rose glow */}
          <div className="mb-3 sm:mb-4 flex justify-center pointer-events-none select-none">
            <img
              src="/webp/assets/components/streight-toptobuttm.webp"
              alt="Top to bottom arrow"
              className="w-16 sm:w-20 md:w-24 lg:w-28 h-auto object-contain filter drop-shadow-[0_0_20px_rgba(244,63,94,0.5)]"
              loading="lazy"
            />
          </div>

          <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-rose-500 block mb-2 font-sans">
            Our Impact
          </span>

          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white tracking-wide leading-[1.2] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            Engineering excellence with{" "}
            <span className="text-rose-500 font-semibold">seamless delivery</span>.
          </h2>

          <p className="text-sm sm:text-base md:text-lg font-light text-zinc-400 max-w-2xl mx-auto mt-4 tracking-wide leading-relaxed italic">
            &ldquo;Contractually guaranteed uptime, rapid sub-15 minute response, and 24/7 proactive managed operations.&rdquo;
          </p>
        </div>

        {/* Premium Red Gradient Glassmorphism Canvas (Glassis Container) */}
        <div className="relative rounded-3xl p-6 sm:p-10 lg:p-12 backdrop-blur-xl bg-zinc-950/40 border border-white/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.06),0_0_60px_rgba(244,63,94,0.08)] overflow-hidden">
          
          {/* Internal Red Gradient Sheen & Ambient Glows */}
          <div className="absolute inset-0 bg-gradient-to-br from-rose-500/[0.08] via-transparent to-rose-600/[0.04] pointer-events-none" />
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-rose-500/10 rounded-full blur-[90px] pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-rose-600/10 rounded-full blur-[90px] pointer-events-none" />

          {/* Top Horizontal Border Line */}
          <div className="w-full border-t border-white/[0.12] relative z-10" />

          {/* Main Stats Row (Line-Delimited Architectural Layout) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-8 sm:py-12 items-center relative z-10">
            
            {/* Left Hero Giant Stat (5 Columns): 99.99% */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <span className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-semibold text-rose-500 tracking-tight leading-none drop-shadow-[0_0_35px_rgba(244,63,94,0.3)]">
                99.99%
              </span>
              <span className="text-sm sm:text-base font-medium text-zinc-300 tracking-wider mt-4 uppercase">
                Uptime SLA Guarantee
              </span>
            </div>

            {/* Right Stats (7 Columns): 2 Rows of 3 Stats with Mid Horizontal Divider Line */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              
              {/* Top Row (3 Stats) */}
              <div className="grid grid-cols-3 gap-4 sm:gap-6">
                <div>
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-rose-500 tracking-tight leading-none block mb-2 drop-shadow-[0_0_20px_rgba(244,63,94,0.25)]">
                    &lt; 15m
                  </span>
                  <span className="text-xs sm:text-sm font-normal text-zinc-400 block leading-snug">
                    Response Time
                  </span>
                </div>

                <div>
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-rose-500 tracking-tight leading-none block mb-2 drop-shadow-[0_0_20px_rgba(244,63,94,0.25)]">
                    24/7
                  </span>
                  <span className="text-xs sm:text-sm font-normal text-zinc-400 block leading-snug">
                    Active SOC
                  </span>
                </div>

                <div>
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-rose-500 tracking-tight leading-none block mb-2 drop-shadow-[0_0_20px_rgba(244,63,94,0.25)]">
                    38%
                  </span>
                  <span className="text-xs sm:text-sm font-normal text-zinc-400 block leading-snug">
                    Cloud Savings
                  </span>
                </div>
              </div>

              {/* Mid Horizontal Divider Line separating Row 1 & Row 2 */}
              <div className="w-full border-t border-white/[0.08] my-6 sm:my-8" />

              {/* Bottom Row (3 Stats) */}
              <div className="grid grid-cols-3 gap-4 sm:gap-6">
                <div>
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-rose-500 tracking-tight leading-none block mb-2 drop-shadow-[0_0_20px_rgba(244,63,94,0.25)]">
                    15k+
                  </span>
                  <span className="text-xs sm:text-sm font-normal text-zinc-400 block leading-snug">
                    Fleet Endpoints
                  </span>
                </div>

                <div>
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-rose-500 tracking-tight leading-none block mb-2 drop-shadow-[0_0_20px_rgba(244,63,94,0.25)]">
                    100%
                  </span>
                  <span className="text-xs sm:text-sm font-normal text-zinc-400 block leading-snug">
                    Audit Pass
                  </span>
                </div>

                <div>
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-rose-500 tracking-tight leading-none block mb-2 drop-shadow-[0_0_20px_rgba(244,63,94,0.25)]">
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
          <div className="w-full border-b border-white/[0.12] relative z-10" />

        </div>

      </div>
    </section>
  );
};

export default OurImpactSection;
