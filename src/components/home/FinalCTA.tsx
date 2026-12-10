"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const FinalCTA: React.FC = () => {
  const stats = [
    { value: "99.999%", label: <><Link href="/service-level-agreements" className="contextual-internal-link">{"Uptime SLA Guarantee"}</Link></> },
    { value: "< 8 Min", label: <><Link href="/service-level-agreements" className="contextual-internal-link">{"P1 Incident Response"}</Link></> },
    { value: "24/7/365", label: <><Link href="/sre-observability-managed-services" className="contextual-internal-link">{"Follow-the-Sun SRE"}</Link></> },
    { value: "38%", label: <><Link href="/cloud-cost-optimization-managed-services" className="contextual-internal-link">{"Average Cloud Savings"}</Link></> },
    { value: "100%", label: <><Link href="/compliance-and-audits-managed-services" className="contextual-internal-link">{"Compliance Pass Rate"}</Link></> },
  ];

  return (
    <section className="py-14 sm:py-20 bg-black text-white relative overflow-hidden font-sans border-t border-white/[0.06]">
      {/* Background ambient radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[450px] bg-rose-600/[0.03] rounded-full blur-[170px] pointer-events-none" />

      {/* Decorative Network Grid Line Art in bottom right (echoing the reference architectural line art) */}
      <div className="absolute -bottom-10 right-0 w-[380px] sm:w-[500px] h-[340px] pointer-events-none opacity-20 select-none overflow-hidden">
        <svg
          viewBox="0 0 500 340"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full text-white stroke-current"
        >
          {/* Isometric Server & Network Infrastructure Wireframe */}
          <g strokeWidth="1" strokeDasharray="3 3">
            <line x1="50" y1="300" x2="450" y2="300" />
            <line x1="90" y1="260" x2="490" y2="260" />
            <line x1="130" y1="220" x2="530" y2="220" />
            <line x1="50" y1="300" x2="130" y2="220" />
            <line x1="200" y1="300" x2="280" y2="220" />
            <line x1="350" y1="300" x2="430" y2="220" />
            <line x1="450" y1="300" x2="530" y2="220" />
          </g>
          {/* Server Towers */}
          <g strokeWidth="1.2" strokeDasharray="none">
            {/* Tower 1 */}
            <path d="M220 280 L220 180 L270 150 L320 180 L320 280 L270 310 Z" />
            <path d="M220 180 L270 210 L320 180" />
            <line x1="270" y1="210" x2="270" y2="310" />
            <line x1="230" y1="215" x2="260" y2="230" />
            <line x1="230" y1="235" x2="260" y2="250" />
            <line x1="230" y1="255" x2="260" y2="270" />
            {/* Tower 2 (Taller) */}
            <path d="M340 250 L340 100 L400 70 L460 100 L460 250 L400 280 Z" />
            <path d="M340 100 L400 130 L460 100" />
            <line x1="400" y1="130" x2="400" y2="280" />
            <line x1="350" y1="140" x2="390" y2="160" />
            <line x1="350" y1="160" x2="390" y2="180" />
            <line x1="350" y1="180" x2="390" y2="200" />
            <line x1="350" y1="200" x2="390" y2="220" />
            {/* Tower 3 */}
            <path d="M470 220 L470 140 L510 120 L550 140 L550 220 L510 240 Z" />
            {/* Constellation Nodes */}
            <circle cx="270" cy="150" r="3" fill="currentColor" />
            <circle cx="400" cy="70" r="3.5" fill="currentColor" />
            <circle cx="510" cy="120" r="3" fill="currentColor" />
            <line x1="270" y1="150" x2="400" y2="70" strokeWidth="0.8" />
            <line x1="400" y1="70" x2="510" y2="120" strokeWidth="0.8" />
          </g>
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Main 2-Line Headline (Matching Reference Cadence) */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-light text-white tracking-wide leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
          Made with Expertise. <br />
          <span className="font-normal text-rose-500">Made for the World.</span>
        </h2>

        {/* Small Accent Pill Divider (matching the reference green dash) */}
        <div className="w-10 h-1 bg-rose-500 rounded-full mx-auto my-7 sm:my-8" />

        {/* 5-Column Stats Row with Dividers */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-y-8 sm:gap-y-6 md:gap-y-0 divide-y sm:divide-y-0 md:divide-x divide-white/[0.08] max-w-5xl mx-auto pt-4">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className={`px-3 sm:px-4 md:px-5 py-3 text-center flex flex-col justify-center ${
                idx === 4 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <p className="text-3xl sm:text-4xl lg:text-5xl font-light text-white tracking-tight leading-none">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm text-zinc-400 font-normal mt-2.5 tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Centered Outline Action Button (Matching Reference `MORE ABOUT ZOHO >` style) */}
        <div className="mt-12 sm:mt-16 flex items-center justify-center">
          <Link
            href="/request-consultation"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg border border-white/20 hover:border-white bg-white/[0.03] hover:bg-white text-white hover:text-black text-xs sm:text-sm font-semibold tracking-widest uppercase transition-all duration-300 shadow-md group cursor-pointer"
          >
            <span>More About Devopstrio</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default FinalCTA;
