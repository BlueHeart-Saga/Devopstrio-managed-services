"use client";

import React from "react";
import Link from "next/link";

export const OurImpactSection: React.FC = () => {
  const stats = [
    {
      value: "99.99%",
      label: <><Link href="/service-level-agreements" className="contextual-internal-link">{"Uptime SLA Guarantee"}</Link></>,
    },
    {
      value: "150+",
      label: <><Link href="/locations" className="contextual-internal-link">{"Global Deployments"}</Link></>,
    },
    {
      value: "24/7",
      label: <>{"Active "}<Link href="/security-managed-services" className="contextual-internal-link">{"SOC"}</Link>{" & "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"Helpdesk"}</Link></>,
    },
    {
      value: "38%",
      label: <>{"Avg "}<Link href="/cloud-cost-optimization-managed-services" className="contextual-internal-link">{"Cloud Cost Savings"}</Link></>,
    },
    {
      value: "15K+",
      label: <><Link href="/device-lifecycle-managed-services" className="contextual-internal-link">{"Fleet Endpoints Managed"}</Link></>,
    },
  ];

  return (
    <section className="w-full bg-black text-white py-16 sm:py-24 relative overflow-hidden font-sans border-t border-white/[0.08]">
      {/* Top Subtle Red Gradient Line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-rose-500/30 to-transparent" />

      {/* Subtle Ambient Red Glow for Depth on Pure Black Canvas */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-[1100px] h-72 bg-rose-600/[0.035] rounded-full blur-[160px] pointer-events-none" />

      {/* Decorative Heritage Architecture Line Art in Bottom-Right (Indian Temple & Engineering Pride Motif) */}
      <div className="absolute right-0 bottom-0 pointer-events-none opacity-20 sm:opacity-25 w-[320px] sm:w-[480px] lg:w-[620px] select-none">
        <svg
          viewBox="0 0 600 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto text-zinc-500 stroke-current stroke-[1.2]"
        >
          {/* Main Temple Gopuram / Vimana Tower */}
          <path d="M 440 380 L 440 280 L 460 280 L 460 230 L 475 230 L 475 180 L 490 180 L 490 130 L 500 130 L 500 90 L 507 90 L 507 65 C 507 55 510 50 515 45 C 520 50 523 55 523 65 L 523 90 L 530 90 L 530 130 L 540 130 L 540 180 L 555 180 L 555 230 L 570 230 L 570 280 L 590 280 L 590 380 Z" />
          
          {/* Kalasam finial at top */}
          <path d="M 515 45 L 515 25 M 512 25 L 518 25 M 513 32 L 517 32" />
          
          {/* Tier levels & carving tiers */}
          <line x1="495" y1="105" x2="535" y2="105" />
          <line x1="485" y1="150" x2="545" y2="150" />
          <line x1="470" y1="200" x2="560" y2="200" />
          <line x1="455" y1="250" x2="575" y2="250" />
          <line x1="435" y1="305" x2="595" y2="305" />
          <line x1="430" y1="345" x2="600" y2="345" />

          {/* Architectural Niches and Pillars */}
          <path d="M 508 112 C 508 118 522 118 522 112 Z" />
          <path d="M 498 160 C 498 168 532 168 532 160 Z" />
          <path d="M 488 212 C 488 222 542 222 542 212 Z" />
          <path d="M 475 262 C 475 276 555 276 555 262 Z" />
          <path d="M 465 318 C 465 336 565 336 565 318 Z" />

          {/* Mandapam / Base Columns */}
          <line x1="475" y1="345" x2="475" y2="380" />
          <line x1="515" y1="345" x2="515" y2="380" />
          <line x1="555" y1="345" x2="555" y2="380" />

          {/* Natural foreground / Trees / Rocks outline */}
          <path d="M 320 380 C 330 350 350 340 370 355 C 385 330 415 335 425 360 C 435 345 455 350 460 380" />
          <path d="M 335 380 C 340 365 355 365 360 380" />
          <path d="M 375 380 C 380 368 395 368 400 380" />
          <path d="M 405 380 C 410 360 430 360 435 380" />

          {/* Ground contour line */}
          <line x1="280" y1="380" x2="600" y2="380" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Zoho-Style Headline matching Black & Red Theme */}
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
            &ldquo;Made with expertise. Made for the <span className="font-light text-rose-500">world.&rdquo;</span>
          </h2>
          
          {/* Signature Accent Red Pill */}
          <div className="w-12 h-1 bg-rose-500 rounded-full mx-auto mt-4 sm:mt-5 shadow-[0_0_12px_rgba(244,63,94,0.5)]" />
        </div>

        {/* 5 Stats Row with Vertical Dividers on Pure Black Canvas */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-8 sm:gap-y-6 lg:gap-y-0 lg:divide-x divide-white/[0.08] py-4 sm:py-6 text-center">
          {stats.map((stat, idx) => (
            <div 
              key={idx} 
              className={`flex flex-col items-center justify-center px-2 sm:px-4 ${
                idx === 4 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <span className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-light text-white tracking-tight leading-none mb-3">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm font-normal text-zinc-400 tracking-wide leading-snug max-w-[170px]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Centered Outlined Action Button matching our black theme */}
        <div className="mt-12 sm:mt-16 flex justify-center">
          <Link
            href="/about"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 border border-white/20 hover:border-white bg-white/[0.03] hover:bg-white text-white hover:text-black text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 rounded-md shadow-md active:scale-95 group"
          >
            <span>MORE ABOUT DEVOPSTRIO</span>
            <span className="text-base leading-none group-hover:translate-x-1 transition-transform">&gt;</span>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default OurImpactSection;
