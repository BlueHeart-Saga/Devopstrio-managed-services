"use client";

import React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";

const GridMotion = dynamic(() => import("@/components/ui/GridMotion"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-black" />,
});

const gridItems = [
  "/assets/industries/Banking-and-Finance.webp",
  "99.999% Banking SLA",
  "/assets/industries/Healthcare-and-Life-Sciences.webp",
  "NHS DSPT & UK GDPR",
  "/assets/industries/Retail-and-E-Commerce.webp",
  "Zero Downtime Sales",
  "/assets/industries/Government-and-Public-Sector.webp",
  "Zero-Trust Legal IT",
  "/assets/industries/Manufacturing.webp",
  "24/7 Factory Uptime",
  "/assets/industries/Telecommunications.webp",
  "Kubernetes Platform SRE",
  "PCI-DSS Level 1 Encrypted",
  "FCA UK Audited",
  "IEC 62443 Certified OT"
];

export const IndustriesHero: React.FC = () => {
  return (
    <section className="relative w-full min-h-[460px] sm:min-h-[520px] flex items-center justify-center bg-black overflow-hidden">
      {/* 1. React Bits GridMotion Background Plane */}
      <div className="absolute inset-0 overflow-hidden pointer-events-auto">
        <GridMotion
          items={gridItems}
          rows={4}
          aspectRatio={1.35}
          gap={18}
          radius={14}
          angle={-10}
          tilt={12}
          speed={20}
          direction="alternate"
          parallax={0.5}
          spotlight={0.65}
          dim={0.45}
          fade={0.5}
          theme="dark"
          className="w-full h-full"
        />
        {/* Cinematic Vignettes to Ensure Superior Text Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/80 pointer-events-none" />
        <div className="absolute inset-0 bg-radial-gradient from-black/20 via-black/60 to-black/90 pointer-events-none" />
      </div>

      {/* 2. Hero Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20 sm:py-28 flex flex-col items-center">
        <div className="text-center max-w-5xl mx-auto space-y-6 sm:space-y-8">
          <h1 className="pointer-events-none text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white tracking-wide leading-[1.25] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            Managed IT Services <br className="hidden sm:inline" />
            <span className="font-normal text-white">for Every Industry</span>
          </h1>
          <p className="pointer-events-none text-base sm:text-lg md:text-xl text-zinc-200 font-light leading-relaxed max-w-2xl mx-auto drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
            13 sectors, one 24/7 team. IT, cloud and security run to the rules your industry works under.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link
              href="/request-consultation"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white text-black text-base font-medium hover:bg-zinc-200 transition-colors"
            >
              Talk to an Industry Expert
            </Link>
            <Link
              href="/request-it-assessment"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-black/60 border border-white/20 text-white text-base font-medium hover:bg-black/80 hover:border-white/40 transition-colors backdrop-blur-sm"
            >
              Get a Free IT Assessment
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesHero;
