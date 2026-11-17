"use client";

import React from "react";
import dynamic from "next/dynamic";

const GridMotion = dynamic(() => import("@/components/ui/GridMotion"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-black" />,
});

const gridItems = [
  "/assets/industries/Banking-and-Finance.webp",
  "99.999% Banking SLA",
  "/assets/industries/Healthcare-and-Life-Sciences.webp",
  "NHS DSPT & HIPAA",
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
    <section className="relative w-full min-h-[460px] sm:min-h-[520px] flex items-center justify-center bg-black overflow-hidden border-b border-white/[0.06]">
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
        <div className="text-center max-w-5xl mx-auto pointer-events-none">
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white tracking-wide leading-[1.25] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            Engineered for Compliance. <br className="hidden sm:inline" />
            <span className="font-normal text-rose-500">Built for Every Industry.</span>
          </h1>
        </div>
      </div>
    </section>
  );
};

export default IndustriesHero;
