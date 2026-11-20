"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ExternalLink, ShieldCheck, Clock, Phone, Building2 } from "lucide-react";
import { companyData } from "@/data/companyData";

interface HubDetail {
  id: string;
  country: string;
  city: string;
  role: string;
  address: string;
  phone: string;
  mapUrl: string;
  isHeadquarters?: boolean;
}

const PRIMARY_HUBS: Record<string, HubDetail> = {
  uk: {
    id: "uk",
    country: "United Kingdom",
    city: "London",
    role: "Global Headquarters & Field Office",
    address: "128 City Road, London, EC1V 2NX",
    phone: "+44 20 7946 0192",
    mapUrl: "https://www.google.com/maps/place/Devopstrio+Ltd/@51.5272749,-0.0913978,646m/data=!3m2!1e3!4b1!4m6!3m5!1s0x48761de53ed821b3:0x76b8b1beb8ae8846!8m2!3d51.5272749!4d-0.0888229",
    isHeadquarters: true,
  },
  us: {
    id: "us",
    country: "United States",
    city: "Tennessee",
    role: "Americas Operations Center",
    address: "522 Aventura Dr, Mt Juliet, Tennessee 37122",
    phone: "+1 615 555 0198",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=522+Aventura+Dr,+Mt+Juliet,+Tennessee+37122+United+States",
  },
  germany: {
    id: "germany",
    country: "Germany",
    city: "Frankfurt",
    role: "Central European Operations & Enterprise Delivery",
    address: "Mainzer Landstraße 180, Frankfurt am Main, 60327 Germany",
    phone: "+49 69 5050 0192",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Frankfurt+am+Main+Germany",
  },
  india: {
    id: "india",
    country: "India",
    city: "Chennai & Bengaluru",
    role: "Global 24/7 Cloud & SOC Operations",
    address: "Door No. SP-7A, Guindy Industrial Estate, Chennai 600032",
    phone: "+91 80 4000 0192",
    mapUrl: "https://maps.app.goo.gl/vdAe8XAb242GweER9",
  },
};

export const GlobalPresenceMap: React.FC = () => {
  const [activeHub, setActiveHub] = useState<HubDetail | null>(null);

  return (
    <div className="relative w-full overflow-hidden py-2 sm:py-6 bg-black">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* World Map Container (Large expanded size, Preserves 735:433 aspect ratio) */}
      <div className="relative w-full max-w-[1240px] mx-auto aspect-[735/433]">
        {/* Dotted Red Map Image */}
        <Image
          src="/assets/world-map-red-dots.jpg"
          alt="Devopstrio Global Operations Footprint"
          fill
          priority
          sizes="(max-width: 1280px) 100vw, 1240px"
          className="object-contain select-none pointer-events-none filter drop-shadow-[0_0_25px_rgba(225,29,72,0.25)]"
        />

        {/* SVG Interactive Overlay Layer for Precision Connector Lines and Pins */}
        <svg
          viewBox="0 0 735 433"
          className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
        >
          <defs>
            <linearGradient id="cyanLine" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="roseLine" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fb7185" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#e11d48" stopOpacity="0.5" />
            </linearGradient>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* ─── 1. UNITED STATES (Tennessee / Americas Hub) ─── */}
          {/* Connector Line: from dot (178, 158) -> right to (230, 158) -> angle up to (250, 142) */}
          <path
            d="M 178 158 L 230 158"
            fill="none"
            stroke="url(#cyanLine)"
            strokeWidth="1.5"
            strokeDasharray="2 2"
            className="opacity-80"
          />
          <path
            d="M 230 158 L 244 146 L 272 146"
            fill="none"
            stroke="url(#cyanLine)"
            strokeWidth="1.5"
            className="opacity-90"
          />

          {/* ─── 2. GERMANY (Central Europe Delivery, matching reference image) ─── */}
          {/* Connector Line: from dot (408, 115) -> straight up to (408, 70) */}
          <path
            d="M 408 115 L 408 72"
            fill="none"
            stroke="url(#cyanLine)"
            strokeWidth="1.5"
            className="opacity-90"
          />

          {/* ─── 3. UNITED KINGDOM (London Global HQ) ─── */}
          {/* Connector Line: from dot (382, 102) -> angled up-left to (355, 82) -> (335, 82) */}
          <path
            d="M 382 102 L 362 84 L 340 84"
            fill="none"
            stroke="url(#cyanLine)"
            strokeWidth="1.5"
            className="opacity-90"
          />

          {/* ─── 4. INDIA (Chennai & Bengaluru Operations) ─── */}
          {/* Connector Line: from dot (532, 222) -> right to (565, 222) -> down to (578, 234) -> (600, 234) */}
          <path
            d="M 532 222 L 565 222 L 578 234 L 600 234"
            fill="none"
            stroke="url(#cyanLine)"
            strokeWidth="1.5"
            className="opacity-90"
          />
        </svg>

        {/* ─── PIN MARKERS & PILL BADGES (HTML Overlay positioned via percentages) ─── */}

        {/* 1. UNITED STATES */}
        {/* Dot at (178/735 = 24.22%, 158/433 = 36.49%) */}
        <div
          style={{ left: "24.22%", top: "36.49%" }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group pointer-events-auto"
          onClick={() => setActiveHub(PRIMARY_HUBS.us)}
        >
          <span className="relative flex h-4 w-4 sm:h-5 sm:w-5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-4 w-4 sm:h-5 sm:w-5 bg-cyan-500/30 border-2 border-cyan-400 items-center justify-center shadow-[0_0_14px_#38bdf8]">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
            </span>
          </span>
        </div>

        {/* United States Floating Pill Badge */}
        <div
          style={{ left: "37.5%", top: "33.7%" }}
          onClick={() => setActiveHub(PRIMARY_HUBS.us)}
          className="absolute -translate-y-1/2 z-20 cursor-pointer pointer-events-auto select-none"
        >
          <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.2 rounded-full bg-zinc-950/90 border border-cyan-400/40 hover:border-cyan-300 text-[10px] sm:text-xs font-medium text-cyan-200 shadow-[0_4px_16px_rgba(6,182,212,0.25)] hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] backdrop-blur-md transition-all">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span>United States</span>
          </div>
        </div>

        {/* 2. GERMANY (Central Europe Delivery - matches reference image) */}
        {/* Dot at (408/735 = 55.51%, 115/433 = 26.56%) */}
        <div
          style={{ left: "55.51%", top: "26.56%" }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group pointer-events-auto"
          onClick={() => setActiveHub(PRIMARY_HUBS.germany)}
        >
          <span className="relative flex h-4 w-4 sm:h-5 sm:w-5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-4 w-4 sm:h-5 sm:w-5 bg-cyan-500/30 border-2 border-cyan-400 items-center justify-center shadow-[0_0_14px_#38bdf8]">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
            </span>
          </span>
        </div>

        {/* Germany Floating Pill Badge */}
        <div
          style={{ left: "55.51%", top: "14.8%" }}
          onClick={() => setActiveHub(PRIMARY_HUBS.germany)}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer pointer-events-auto select-none"
        >
          <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.2 rounded-full bg-zinc-950/90 border border-cyan-400/40 hover:border-cyan-300 text-[10px] sm:text-xs font-medium text-cyan-200 shadow-[0_4px_16px_rgba(6,182,212,0.25)] hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] backdrop-blur-md transition-all whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span>Germany</span>
          </div>
        </div>

        {/* 3. UNITED KINGDOM (London Global HQ) */}
        {/* Dot at (382/735 = 51.97%, 102/433 = 23.55%) */}
        <div
          style={{ left: "51.97%", top: "23.55%" }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group pointer-events-auto"
          onClick={() => setActiveHub(PRIMARY_HUBS.uk)}
        >
          <span className="relative flex h-3.5 w-3.5 sm:h-4 sm:w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 sm:h-4 sm:w-4 bg-cyan-500/30 border-2 border-cyan-400 items-center justify-center shadow-[0_0_14px_#38bdf8]">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
            </span>
          </span>
        </div>

        {/* United Kingdom Floating Pill Badge */}
        <div
          style={{ left: "43.5%", top: "18.5%" }}
          onClick={() => setActiveHub(PRIMARY_HUBS.uk)}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer pointer-events-auto select-none"
        >
          <div className="flex items-center gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-zinc-950/90 border border-cyan-400/40 hover:border-cyan-300 text-[9px] sm:text-[11px] font-medium text-cyan-200 shadow-[0_4px_16px_rgba(6,182,212,0.25)] hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] backdrop-blur-md transition-all whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span>UK</span>
            <span className="text-[8px] sm:text-[9px] text-cyan-300/80 font-normal">HQ</span>
          </div>
        </div>

        {/* 4. INDIA (Chennai & Bengaluru Operations) */}
        {/* Dot at (532/735 = 72.38%, 222/433 = 51.27%) */}
        <div
          style={{ left: "72.38%", top: "51.27%" }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group pointer-events-auto"
          onClick={() => setActiveHub(PRIMARY_HUBS.india)}
        >
          <span className="relative flex h-4 w-4 sm:h-5 sm:w-5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-4 w-4 sm:h-5 sm:w-5 bg-cyan-500/30 border-2 border-cyan-400 items-center justify-center shadow-[0_0_14px_#38bdf8]">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
            </span>
          </span>
        </div>

        {/* India Floating Pill Badge */}
        <div
          style={{ left: "82.5%", top: "54%" }}
          onClick={() => setActiveHub(PRIMARY_HUBS.india)}
          className="absolute -translate-y-1/2 z-20 cursor-pointer pointer-events-auto select-none"
        >
          <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.2 rounded-full bg-zinc-950/90 border border-cyan-400/40 hover:border-cyan-300 text-[10px] sm:text-xs font-medium text-cyan-200 shadow-[0_4px_16px_rgba(6,182,212,0.25)] hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] backdrop-blur-md transition-all whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span>India</span>
            <span className="hidden sm:inline text-[9px] text-cyan-300/80 font-normal ml-0.5">24/7 SOC</span>
          </div>
        </div>

        {/* ─── SECONDARY PRESENCE PINS (Global Coverage nodes matching reference) ─── */}

        {/* UAE / Middle East: (465, 175) -> (63.27%, 40.42%) */}
        <div
          style={{ left: "63.27%", top: "40.42%" }}
          title="Middle East Enterprise Node"
          className="absolute -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-auto group"
        >
          <span className="relative flex h-3 w-3">
            <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-400/20 border border-cyan-400/80 items-center justify-center shadow-[0_0_8px_#38bdf8]">
              <span className="w-1 h-1 rounded-full bg-cyan-200" />
            </span>
          </span>
        </div>

        {/* Japan / APAC: (648, 148) -> (88.16%, 34.18%) */}
        <div
          style={{ left: "88.16%", top: "34.18%" }}
          title="East Asia Telemetry Node"
          className="absolute -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-auto group"
        >
          <span className="relative flex h-3 w-3">
            <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-400/20 border border-cyan-400/80 items-center justify-center shadow-[0_0_8px_#38bdf8]">
              <span className="w-1 h-1 rounded-full bg-cyan-200" />
            </span>
          </span>
        </div>

        {/* Australia: (600, 310) -> (81.63%, 71.59%) */}
        <div
          style={{ left: "81.63%", top: "71.59%" }}
          title="Oceania Partner Hub"
          className="absolute -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-auto group"
        >
          <span className="relative flex h-3 w-3">
            <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-400/20 border border-cyan-400/80 items-center justify-center shadow-[0_0_8px_#38bdf8]">
              <span className="w-1 h-1 rounded-full bg-cyan-200" />
            </span>
          </span>
        </div>

        {/* South America (Brazil): (265, 285) -> (36.05%, 65.82%) */}
        <div
          style={{ left: "36.05%", top: "65.82%" }}
          title="South America LatAm Coverage"
          className="absolute -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-auto group"
        >
          <span className="relative flex h-3 w-3">
            <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-400/20 border border-cyan-400/80 items-center justify-center shadow-[0_0_8px_#38bdf8]">
              <span className="w-1 h-1 rounded-full bg-cyan-200" />
            </span>
          </span>
        </div>

        {/* South Africa: (405, 300) -> (55.1%, 69.28%) */}
        <div
          style={{ left: "55.1%", top: "69.28%" }}
          title="EMEA South Node"
          className="absolute -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-auto group"
        >
          <span className="relative flex h-3 w-3">
            <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-400/20 border border-cyan-400/80 items-center justify-center shadow-[0_0_8px_#38bdf8]">
              <span className="w-1 h-1 rounded-full bg-cyan-200" />
            </span>
          </span>
        </div>

        {/* ─── FLOATING METRIC (Left side, matching reference image) ─── */}
        <div className="absolute left-3 sm:left-6 md:left-8 bottom-3 sm:bottom-6 md:bottom-8 z-20 pointer-events-none select-none">
          <p className="text-3xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight drop-shadow-md">
            60<span className="text-cyan-400 font-normal">+</span>
          </p>
          <p className="text-xs sm:text-sm md:text-base text-zinc-300 font-normal mt-0.5 sm:mt-1 leading-tight">
            Global Business Partners
          </p>
        </div>

        {/* ─── LEGEND (Bottom Right, matching reference image) ─── */}
        <div className="absolute right-3 sm:right-6 md:right-8 bottom-3 sm:bottom-6 md:bottom-8 z-20 pointer-events-none select-none flex items-center gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-black/80 border border-white/[0.08] backdrop-blur-md">
          <span className="w-2.5 h-2.5 rounded-full border border-cyan-400 bg-cyan-400/30 animate-pulse shadow-[0_0_8px_#38bdf8]" />
          <span className="text-[10px] sm:text-xs text-zinc-300 font-medium tracking-wide">Global presence</span>
        </div>
      </div>

      {/* ─── INTERACTIVE HUB DETAIL DRAWER / POPUP (When clicked) ─── */}
      {activeHub && (
        <div className="mt-6 pt-6 border-t border-white/[0.08] animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-zinc-900/90 border border-cyan-500/30">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <h4 className="text-lg font-medium text-white tracking-wide">
                  {activeHub.city}, {activeHub.country}
                </h4>
                {activeHub.isHeadquarters && (
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-rose-500/15 text-rose-400 border border-rose-500/30 font-medium">
                    Global HQ
                  </span>
                )}
              </div>
              <p className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                {activeHub.role}
              </p>
              <p className="text-sm text-zinc-300 font-normal">
                {activeHub.address}
              </p>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <span className="text-xs sm:text-sm font-mono text-zinc-400">
                {activeHub.phone}
              </span>
              <a
                href={activeHub.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 text-xs font-semibold border border-cyan-500/30 transition-colors"
              >
                <span>View on Map</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={() => setActiveHub(null)}
                className="text-xs text-zinc-500 hover:text-white px-2 py-1 transition-colors"
              >
                ✕ Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GlobalPresenceMap;
