"use client";

import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ShieldCheck, ArrowRight } from "lucide-react";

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
    <section className="relative w-full min-h-[580px] sm:min-h-[640px] flex items-center justify-center bg-black overflow-hidden border-b border-white/[0.06]">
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-950/80 border border-white/10 text-xs sm:text-sm text-zinc-300 font-normal shadow-lg backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            Specialized Multi-Sector Managed IT & Cloud Operations
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light text-white tracking-wide leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            Engineered for Compliance. <br />
            <span className="font-normal text-rose-500">Built for Every Industry.</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-zinc-300 leading-relaxed font-normal max-w-2xl mx-auto drop-shadow-md">
            From FCA-regulated fintechs and NHS health platforms to high-frequency retail and automated factories, we deliver tailored SLA guarantees and proactive 24/7 operational resilience.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/request-consultation"
              className="px-7 py-3.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-semibold shadow-[0_0_24px_rgba(225,29,72,0.4)] flex items-center gap-2 transition-all group"
            >
              Speak to an Industry Specialist
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/request-it-assessment"
              className="px-6 py-3.5 rounded-full bg-zinc-900/90 hover:bg-zinc-800 text-white text-xs sm:text-sm font-medium border border-white/10 flex items-center gap-2 transition-all shadow-md backdrop-blur-sm"
            >
              <ShieldCheck className="w-4 h-4 text-rose-500" />
              Request Free Compliance Audit
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesHero;
