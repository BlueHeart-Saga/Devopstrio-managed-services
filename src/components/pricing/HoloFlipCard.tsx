"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface FreeServiceItem {
  title: string;
  badge: string;
  price: string;
  unit: string;
  description: React.ReactNode;
  features: React.ReactNode[];
  ctaText: string;
  ctaHref: string;
  backTurnaround?: string;
  backStaffing?: string;
  backDeliverable?: string;
  backNote?: React.ReactNode;
  backCtaText?: string;
}

interface HoloFlipCardProps {
  service: FreeServiceItem;
  index: number;
}

export function HoloFlipCard({ service, index }: HoloFlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [coords, setCoords] = useState({ x: 50, y: 50 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;

    const rx = ((y - rect.height / 2) / (rect.height / 2)) * -10;
    const ry = ((x - rect.width / 2) / (rect.width / 2)) * 10;

    setCoords({ x: Math.round(px), y: Math.round(py) });
    setTilt({ rx: Math.round(rx * 10) / 10, ry: Math.round(ry * 10) / 10 });
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rx: 0, ry: 0 });
    setCoords({ x: 50, y: 50 });
  };

  const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement)?.closest("a")) return;
    setIsFlipped((prev) => !prev);
  };

  const cleanCtaText = service.ctaText.replace(/[\u2192>\-]/g, "").trim() || "Explore Service";

  return (
    <div
      ref={cardRef}
      onClick={handleCardClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group relative h-[600px] sm:h-[620px] lg:h-[580px] w-full [perspective:1000px] select-none cursor-pointer"
      title={isFlipped ? "Click card to flip back" : "Click card to view SLA details"}
    >
      {/* 3D Rotating Container */}
      <div
        className="relative h-full w-full rounded-2xl transition-all duration-500 ease-out [transform-style:preserve-3d]"
        style={{
          transform: `rotateX(${isHovered && !isFlipped ? tilt.rx : 0}deg) rotateY(${
            isFlipped ? 180 : isHovered ? tilt.ry : 0
          }deg)`,
        }}
      >
        {/* ===================================================================
            FRONT FACE OF HOLO FLIP BADGE CARD (Borderless, Peaceful Green Badge, Clean Typography)
           =================================================================== */}
        <div
          className="absolute inset-0 h-full w-full rounded-2xl bg-gradient-to-b from-zinc-900/95 via-zinc-950 to-black p-7 sm:p-8 flex flex-col justify-between shadow-2xl backdrop-blur-xl [backface-visibility:hidden] overflow-hidden"
        >
          {/* Dynamic Holographic Sheen Layer */}
          <div
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle at ${coords.x}% ${coords.y}%, rgba(244,63,94,0.14) 0%, rgba(99,102,241,0.08) 35%, rgba(6,182,212,0.06) 60%, transparent 80%)`,
            }}
          />

          {/* Holographic Edge Reflection Ribbon */}
          <div
            className="pointer-events-none absolute -inset-[100%] opacity-0 group-hover:opacity-20 transition-opacity duration-700 blur-xl"
            style={{
              background: `conic-gradient(from 180deg at ${coords.x}% ${coords.y}%, #f43f5e, #8b5cf6, #06b6d4, #10b981, #f43f5e)`,
            }}
          />

          <div className="relative z-10 flex flex-col flex-1">
            {/* Header: Peaceful Green Badge & Unit (No Border) */}
            <div className="flex items-center justify-between mb-4">
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 text-sm font-medium tracking-wider uppercase backdrop-blur-md">
                {service.badge}
              </span>
              <span className="text-sm sm:text-base text-zinc-300 font-light">{service.unit}</span>
            </div>

            {/* Title & Description matching Theme Typography */}
            <h3 className="text-xl sm:text-2xl font-light text-white tracking-wide mb-3 min-h-[3.5rem] flex items-center group-hover:text-rose-200 transition-colors">
              {service.title}
            </h3>
            <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed mb-6 min-h-[4rem]">
              {service.description}
            </p>

            {/* Included Features List (Iconless, Peaceful Green Accent Dot, Viewable Font) */}
            <div className="space-y-3 mb-6">
              {service.features.slice(0, 4).map((feat, i) => (
                <div key={i} className="flex items-start gap-3 text-base sm:text-lg text-zinc-200 font-light leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/90 shrink-0 mt-2.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Controls: Borderless Action Row */}
          <div className="relative z-10 pt-4 flex items-center justify-between gap-3">
            <span className="text-sm text-zinc-400 font-light group-hover:text-zinc-300 transition-colors">
              Click card to flip
            </span>

            <Link
              href={service.ctaHref}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 text-base sm:text-lg font-light text-rose-400 hover:text-rose-300 transition-colors group/cta"
            >
              <span>{cleanCtaText}</span>
              <ArrowRight className="w-4 h-4 group-hover/cta:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* ===================================================================
            BACK FACE OF HOLO FLIP BADGE CARD (180deg Flip, Borderless)
           =================================================================== */}
        <div
          className="absolute inset-0 h-full w-full rounded-2xl bg-gradient-to-b from-zinc-950 via-zinc-900 to-black p-7 sm:p-8 flex flex-col justify-between shadow-2xl backdrop-blur-xl [transform:rotateY(180deg)] [backface-visibility:hidden] overflow-hidden"
        >
          {/* Holographic Mesh Glow */}
          <div className="pointer-events-none absolute -top-16 -right-16 w-44 h-44 rounded-full bg-gradient-to-br from-emerald-500/15 via-rose-600/10 to-transparent blur-3xl opacity-70" />

          <div className="relative z-10 flex flex-col flex-1">
            {/* Back Card Top Badge */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm uppercase tracking-widest text-emerald-400 font-light">
                SLA &amp; Deliverables
              </span>
              <span className="text-sm text-zinc-400 font-light group-hover:text-zinc-300 transition-colors">
                Click to flip back
              </span>
            </div>

            <h4 className="text-xl sm:text-2xl font-light text-white mb-4 min-h-[3.5rem] flex items-center">
              {service.title}
            </h4>

            {/* Engineering Metrics / Guarantees (Iconless, Borderless Tiles) */}
            <div className="space-y-3 mb-6 text-base text-zinc-200 font-light">
              <div className="px-3.5 py-2 rounded-xl bg-white/[0.04] leading-snug">
                <span className="block text-sm text-white font-normal">Turnaround:</span>
                <span className="block text-zinc-300 font-light">{service.backTurnaround || "Fast 48-hour delivery"}</span>
              </div>

              <div className="px-3.5 py-2 rounded-xl bg-white/[0.04] leading-snug">
                <span className="block text-sm text-white font-normal">Staffing:</span>
                <span className="block text-zinc-300 font-light">{service.backStaffing || "Senior Principal / SRE Lead"}</span>
              </div>

              <div className="px-3.5 py-2 rounded-xl bg-white/[0.04] leading-snug">
                <span className="block text-sm text-white font-normal">Deliverable:</span>
                <span className="block text-zinc-300 font-light">{service.backDeliverable || "Executive Report & Fixed Quote"}</span>
              </div>
            </div>

            <p className="text-base text-zinc-300 font-light leading-relaxed">
              {service.backNote || "Zero agent installations or intrusive modifications. Clear findings report and fixed quote within 48 hours."}
            </p>
          </div>

          {/* Back Card Action Button */}
          <div className="relative z-10 pt-4">
            <Link
              href={service.ctaHref}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-light text-base transition-all shadow-[0_0_20px_rgba(244,63,94,0.35)]"
            >
              <span>{service.backCtaText || "Confirm Free Session"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
