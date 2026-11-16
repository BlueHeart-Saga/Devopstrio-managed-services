"use client";

import React from "react";
import { 
  ShieldCheck, 
  Clock, 
  Headphones, 
  TrendingDown, 
  Server, 
  Award, 
  CheckCircle2 
} from "lucide-react";

export const OurImpactSection: React.FC = () => {
  return (
    <section className="w-full bg-black text-white py-24 sm:py-32 relative overflow-hidden border-t border-white/[0.08]">
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-rose-600/[0.04] blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Clean Header: Just "Our Impact." */}
        <div className="mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-rose-500 block mb-3">
            Proven Operations
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-white tracking-wide font-sans drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            Our Impact.
          </h2>
        </div>

        {/* Bento Grid Layout with Improved Section Height */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          
          {/* Left Hero Bento Card (Col 5) */}
          <div className="lg:col-span-5 rounded-[28px] bg-zinc-900/40 hover:bg-zinc-900/70 border border-white/[0.08] hover:border-zinc-700/80 p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 backdrop-blur-sm group shadow-lg min-h-[380px] lg:min-h-[460px]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Primary Guarantee
              </span>
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-400 group-hover:text-rose-400 transition-colors">
                <ShieldCheck className="w-5 h-5 stroke-[1.8]" />
              </div>
            </div>

            <div className="my-auto py-8">
              <span className="text-6xl sm:text-7xl lg:text-8xl font-semibold text-rose-500 tracking-tight leading-none filter drop-shadow-[0_0_25px_rgba(244,63,94,0.3)]">
                99.99%
              </span>
            </div>

            <div className="border-t border-zinc-800/80 pt-5">
              <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-wide">
                Uptime SLA
              </h3>
              <p className="text-sm text-zinc-400 font-normal mt-1">
                Contractually backed
              </p>
            </div>
          </div>

          {/* Right 6 Bento Cards (Col 7: 3 Columns x 2 Rows) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
            
            {/* Card 1: Response Time */}
            <div className="rounded-[24px] bg-zinc-900/40 hover:bg-zinc-900/70 border border-white/[0.08] hover:border-zinc-700/80 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 backdrop-blur-sm group min-h-[190px] sm:min-h-[215px]">
              <div className="flex items-center justify-between">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                <Clock className="w-4 h-4 text-zinc-500 group-hover:text-zinc-300 transition-colors" />
              </div>
              <div>
                <span className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-rose-500 tracking-tight leading-none block mb-2">
                  &lt; 15m
                </span>
                <span className="text-base font-semibold text-white block">
                  Response Time
                </span>
                <span className="text-xs text-zinc-400 font-normal block mt-0.5">
                  Critical SLA
                </span>
              </div>
            </div>

            {/* Card 2: Active SOC */}
            <div className="rounded-[24px] bg-zinc-900/40 hover:bg-zinc-900/70 border border-white/[0.08] hover:border-zinc-700/80 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 backdrop-blur-sm group min-h-[190px] sm:min-h-[215px]">
              <div className="flex items-center justify-between">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                <Headphones className="w-4 h-4 text-zinc-500 group-hover:text-zinc-300 transition-colors" />
              </div>
              <div>
                <span className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-rose-500 tracking-tight leading-none block mb-2">
                  24/7
                </span>
                <span className="text-base font-semibold text-white block">
                  Active SOC
                </span>
                <span className="text-xs text-zinc-400 font-normal block mt-0.5">
                  Follow-the-sun
                </span>
              </div>
            </div>

            {/* Card 3: Cloud Savings */}
            <div className="rounded-[24px] bg-zinc-900/40 hover:bg-zinc-900/70 border border-white/[0.08] hover:border-zinc-700/80 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 backdrop-blur-sm group min-h-[190px] sm:min-h-[215px]">
              <div className="flex items-center justify-between">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                <TrendingDown className="w-4 h-4 text-zinc-500 group-hover:text-zinc-300 transition-colors" />
              </div>
              <div>
                <span className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-rose-500 tracking-tight leading-none block mb-2">
                  38%
                </span>
                <span className="text-base font-semibold text-white block">
                  Cloud Savings
                </span>
                <span className="text-xs text-zinc-400 font-normal block mt-0.5">
                  FinOps audit
                </span>
              </div>
            </div>

            {/* Card 4: Fleet Endpoints */}
            <div className="rounded-[24px] bg-zinc-900/40 hover:bg-zinc-900/70 border border-white/[0.08] hover:border-zinc-700/80 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 backdrop-blur-sm group min-h-[190px] sm:min-h-[215px]">
              <div className="flex items-center justify-between">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                <Server className="w-4 h-4 text-zinc-500 group-hover:text-zinc-300 transition-colors" />
              </div>
              <div>
                <span className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-rose-500 tracking-tight leading-none block mb-2">
                  15k+
                </span>
                <span className="text-base font-semibold text-white block">
                  Fleet Endpoints
                </span>
                <span className="text-xs text-zinc-400 font-normal block mt-0.5">
                  Monitored 24/7
                </span>
              </div>
            </div>

            {/* Card 5: Audit Pass */}
            <div className="rounded-[24px] bg-zinc-900/40 hover:bg-zinc-900/70 border border-white/[0.08] hover:border-zinc-700/80 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 backdrop-blur-sm group min-h-[190px] sm:min-h-[215px]">
              <div className="flex items-center justify-between">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                <Award className="w-4 h-4 text-zinc-500 group-hover:text-zinc-300 transition-colors" />
              </div>
              <div>
                <span className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-rose-500 tracking-tight leading-none block mb-2">
                  100%
                </span>
                <span className="text-base font-semibold text-white block">
                  Audit Pass
                </span>
                <span className="text-xs text-zinc-400 font-normal block mt-0.5">
                  Cyber Essentials
                </span>
              </div>
            </div>

            {/* Card 6: Zero Breaches */}
            <div className="rounded-[24px] bg-zinc-900/40 hover:bg-zinc-900/70 border border-white/[0.08] hover:border-zinc-700/80 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 backdrop-blur-sm group min-h-[190px] sm:min-h-[215px]">
              <div className="flex items-center justify-between">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                <CheckCircle2 className="w-4 h-4 text-zinc-500 group-hover:text-zinc-300 transition-colors" />
              </div>
              <div>
                <span className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-rose-500 tracking-tight leading-none block mb-2">
                  0
                </span>
                <span className="text-base font-semibold text-white block">
                  Zero Breaches
                </span>
                <span className="text-xs text-zinc-400 font-normal block mt-0.5">
                  Sev-1 escapes
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default OurImpactSection;
