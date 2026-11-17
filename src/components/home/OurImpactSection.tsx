"use client";

import React from "react";
import Link from "next/link";

export const OurImpactSection: React.FC = () => {
  const stats = [
    {
      value: "99.99%",
      label: "Uptime SLA Guarantee",
    },
    {
      value: "150+",
      label: "Global Deployments",
    },
    {
      value: "24/7",
      label: "Active SOC & Helpdesk",
    },
    {
      value: "38%",
      label: "Avg Cloud Cost Savings",
    },
    {
      value: "15K+",
      label: "Fleet Endpoints Managed",
    },
  ];

  return (
    <section className="w-full bg-[#0052cc] text-white py-16 sm:py-20 lg:py-24 relative overflow-hidden font-sans">
      {/* Background Subtle Gradient & Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#004bbb] via-[#0052cc] to-[#003ea1] pointer-events-none" />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-white/[0.04] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-white/[0.06] rounded-full blur-3xl pointer-events-none" />

      {/* Decorative Heritage Architecture Line Art in Bottom-Right (Inspired by Zoho Made in India motif) */}
      <div className="absolute right-0 bottom-0 pointer-events-none opacity-20 sm:opacity-25 w-[320px] sm:w-[480px] lg:w-[620px] select-none">
        <svg
          viewBox="0 0 600 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto text-white stroke-current stroke-[1.2]"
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
        
        {/* Main Zoho-Style Headline */}
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-white tracking-tight leading-tight">
            Made in India.
            <br />
            <span className="font-normal text-white">Made for the World.</span>
          </h2>
          
          {/* Signature Accent Green Underline Pill (like in the Zoho design) */}
          <div className="w-12 h-1 bg-emerald-400 rounded-full mx-auto mt-4 sm:mt-5" />
        </div>

        {/* 5 Stats Row with Vertical Dividers */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-4 lg:gap-0 lg:divide-x divide-white/20 py-4 sm:py-6 text-center">
          {stats.map((stat, idx) => (
            <div 
              key={idx} 
              className={`flex flex-col items-center justify-center px-2 sm:px-4 ${
                idx === 4 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <span className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-semibold text-white tracking-tight leading-none mb-3">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm font-normal text-blue-100 tracking-wide leading-snug max-w-[170px]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Centered Outlined Action Button (Zoho style: MORE ABOUT DEVOPSTRIO >) */}
        <div className="mt-12 sm:mt-16 flex justify-center">
          <Link
            href="/about"
            className="inline-flex items-center gap-2.5 px-7 py-3 border border-white/50 hover:border-white text-white text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 hover:bg-white/10 active:scale-95"
          >
            <span>MORE ABOUT DEVOPSTRIO</span>
            <span className="text-base leading-none">&gt;</span>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default OurImpactSection;
