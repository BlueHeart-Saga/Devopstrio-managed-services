"use client";

import React from "react";
import Image from "next/image";
import { 
  Server, 
  ShieldCheck, 
  Cloud, 
  Activity, 
  Cpu, 
  Zap 
} from "lucide-react";

export const OurImpactSection: React.FC = () => {
  return (
    <section className="w-full bg-black text-white py-14 sm:py-16 relative overflow-hidden border-t border-white/[0.08]">
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[300px] bg-rose-600/[0.04] blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ======================================================== */}
        {/* TOP ROW: Brand Header & Tech Silhouette Icons            */}
        {/* ======================================================== */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 mb-6">
          {/* Left: Brand Badge & Headline */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-2.5 shrink-0">
              <Image
                src="/logo/logo.webp"
                alt="Devopstrio Logo"
                width={36}
                height={36}
                className="w-9 h-9 object-contain filter drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]"
              />
              <span className="text-sm font-extrabold uppercase tracking-widest text-white">
                Devopstrio®
              </span>
            </div>

            <div className="hidden sm:block h-6 w-px bg-zinc-800" />

            <div className="max-w-xl">
              <span className="text-[11px] font-bold text-rose-500 uppercase tracking-widest block mb-0.5">
                Our Operational Impact
              </span>
              <p className="text-xs sm:text-sm font-light text-zinc-300 uppercase tracking-wide leading-snug">
                Contractually Backed SLA Performance & Fleet Telemetry Across Global Client Estates
              </p>
            </div>
          </div>

          {/* Right: Modern Infrastructure & DevOps Silhouettes on the Line */}
          <div className="hidden md:flex items-center gap-5 text-zinc-600 mb-1">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-400">
              <Activity className="w-4 h-4 text-rose-500 animate-pulse" />
              <span>Live Fleet Telemetry</span>
            </div>
            <div className="h-4 w-px bg-zinc-800" />
            <div className="flex items-center gap-4 text-zinc-500">
              <span title="Multi-Cloud"><Cloud className="w-5 h-5 hover:text-white transition-colors" /></span>
              <span title="Bare-Metal & Hybrid"><Server className="w-5 h-5 hover:text-white transition-colors" /></span>
              <span title="Compute Nodes"><Cpu className="w-5 h-5 hover:text-white transition-colors" /></span>
              <span title="Zero-Trust SOC"><ShieldCheck className="w-5 h-5 hover:text-white transition-colors" /></span>
              <span title="High-Velocity Release"><Zap className="w-5 h-5 hover:text-white transition-colors" /></span>
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* STATS MOSAIC CONTAINER (Enclosed by top & bottom lines)  */}
        {/* ======================================================== */}
        <div className="border-t border-b border-zinc-800/90 py-8 sm:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* LEFT GIANT STAT (5 Columns): 99.99% Uptime */}
            <div className="lg:col-span-5 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-zinc-800/80 pb-8 lg:pb-0 lg:pr-8">
              <div className="flex items-baseline">
                <span className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-extrabold text-rose-500 tracking-tighter leading-none filter drop-shadow-[0_0_30px_rgba(244,63,94,0.35)]">
                  99.99%
                </span>
              </div>
              <p className="text-sm sm:text-base font-light text-zinc-300 tracking-wide uppercase mt-4">
                Contractually Backed Platform Uptime SLA
              </p>
              <span className="text-xs text-zinc-400 font-normal mt-1">
                Measured continuously across production clusters with automated financial penalty credits.
              </span>
            </div>

            {/* RIGHT STATS GRID (7 Columns): 2 Rows x 3 Columns */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-x-6 sm:gap-x-8 gap-y-7 sm:gap-y-8">
              
              {/* Row 1, Col 1: < 15m Response */}
              <div className="flex flex-col">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-rose-500 tracking-tight leading-none mb-2">
                  &lt; 15m
                </span>
                <span className="text-xs sm:text-[13px] font-medium text-zinc-300 leading-snug">
                  Critical incident response SLA guaranteed 24/7/365
                </span>
              </div>

              {/* Row 1, Col 2: 24/7 Active SOC */}
              <div className="flex flex-col">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-rose-500 tracking-tight leading-none mb-2">
                  24/7
                </span>
                <span className="text-xs sm:text-[13px] font-medium text-zinc-300 leading-snug">
                  Follow-the-sun UK, US & India SOC coverage
                </span>
              </div>

              {/* Row 1, Col 3: 38% FinOps Savings */}
              <div className="flex flex-col">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-rose-500 tracking-tight leading-none mb-2">
                  38%
                </span>
                <span className="text-xs sm:text-[13px] font-medium text-zinc-300 leading-snug">
                  Average client cloud spend reduction via FinOps
                </span>
              </div>

              {/* Row 2, Col 1: 15,000+ Endpoints */}
              <div className="flex flex-col">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-rose-500 tracking-tight leading-none mb-2">
                  15k+
                </span>
                <span className="text-xs sm:text-[13px] font-medium text-zinc-300 leading-snug">
                  Fleet endpoints, containers & servers monitored
                </span>
              </div>

              {/* Row 2, Col 2: 100% Audit Pass Rate */}
              <div className="flex flex-col">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-rose-500 tracking-tight leading-none mb-2">
                  100%
                </span>
                <span className="text-xs sm:text-[13px] font-medium text-zinc-300 leading-snug">
                  Cyber Essentials & ISO 27001 audit pass rate
                </span>
              </div>

              {/* Row 2, Col 3: Zero Breach Escapes */}
              <div className="flex flex-col">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-rose-500 tracking-tight leading-none mb-2">
                  0
                </span>
                <span className="text-xs sm:text-[13px] font-medium text-zinc-300 leading-snug">
                  Uncontained severity-1 breaches in client history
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
