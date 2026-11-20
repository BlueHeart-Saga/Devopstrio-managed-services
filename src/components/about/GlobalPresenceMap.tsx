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
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.5" />
            </linearGradient>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* ─── 1. UNITED STATES (Connector line: pin (176, 150) -> right (228, 150) -> angle (246, 138) -> (270, 138)) ─── */}
          <path
            d="M 176 150 L 228 150 L 246 138 L 270 138"
            fill="none"
            stroke="url(#cyanLine)"
            strokeWidth="1.5"
            className="opacity-90"
          />

          {/* ─── 2. GERMANY (Connector line: pin (409, 126) -> vertical up to (409, 74)) ─── */}
          <path
            d="M 409 126 L 409 74"
            fill="none"
            stroke="url(#cyanLine)"
            strokeWidth="1.5"
            className="opacity-90"
          />

          {/* ─── 3. UNITED KINGDOM (Connector line: pin (388, 94) -> up-left (364, 76) -> (340, 76)) ─── */}
          <path
            d="M 388 94 L 364 76 L 340 76"
            fill="none"
            stroke="url(#cyanLine)"
            strokeWidth="1.5"
            className="opacity-90"
          />

          {/* ─── 4. INDIA (Connector line: pin (535, 210) -> right (568, 210) -> down-right (582, 224) -> (604, 224)) ─── */}
          <path
            d="M 535 210 L 568 210 L 582 224 L 604 224"
            fill="none"
            stroke="url(#cyanLine)"
            strokeWidth="1.5"
            className="opacity-90"
          />

          {/* ─── 5. JAPAN (Connector line: pin (643, 144) -> right (668, 144) -> up-right (680, 132) -> (696, 132)) ─── */}
          <path
            d="M 643 144 L 668 144 L 680 132 L 696 132"
            fill="none"
            stroke="url(#cyanLine)"
            strokeWidth="1.5"
            className="opacity-80"
          />
        </svg>

        {/* ─── PIN MARKERS & PILL BADGES (Positioned exactly on landmass coordinates) ─── */}

        {/* 1. UNITED STATES */}
        {/* Dot at (176/735 = 23.95%, 150/433 = 34.64%) */}
        <div
          style={{ left: "23.95%", top: "34.64%" }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group pointer-events-auto"
          onClick={() => setActiveHub(PRIMARY_HUBS.us)}
        >
          <span className="relative flex h-4 w-4 sm:h-5 sm:w-5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-4 w-4 sm:h-5 sm:w-5 bg-cyan-950/60 border-2 border-cyan-400 items-center justify-center shadow-[0_0_14px_#38bdf8]">
              <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_#ffffff]" />
            </span>
          </span>
        </div>

        {/* United States Floating Pill Badge */}
        <div
          style={{ left: "37.2%", top: "31.9%" }}
          onClick={() => setActiveHub(PRIMARY_HUBS.us)}
          className="absolute -translate-y-1/2 z-20 cursor-pointer pointer-events-auto select-none"
        >
          <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.2 rounded-full bg-zinc-950/90 border border-cyan-400/50 hover:border-cyan-300 text-[10px] sm:text-xs font-medium text-white shadow-[0_4px_16px_rgba(6,182,212,0.25)] hover:shadow-[0_0_20px_rgba(6,182,212,0.45)] backdrop-blur-md transition-all">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span>United States</span>
          </div>
        </div>

        {/* 2. GERMANY (Central Europe Delivery - matches reference image) */}
        {/* Dot at (409/735 = 55.65%, 126/433 = 29.10%) */}
        <div
          style={{ left: "55.65%", top: "29.10%" }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group pointer-events-auto"
          onClick={() => setActiveHub(PRIMARY_HUBS.germany)}
        >
          <span className="relative flex h-4 w-4 sm:h-5 sm:w-5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-4 w-4 sm:h-5 sm:w-5 bg-cyan-950/60 border-2 border-cyan-400 items-center justify-center shadow-[0_0_14px_#38bdf8]">
              <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_#ffffff]" />
            </span>
          </span>
        </div>

        {/* Germany Floating Pill Badge */}
        <div
          style={{ left: "55.65%", top: "15.2%" }}
          onClick={() => setActiveHub(PRIMARY_HUBS.germany)}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer pointer-events-auto select-none"
        >
          <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.2 rounded-full bg-zinc-950/90 border border-cyan-400/50 hover:border-cyan-300 text-[10px] sm:text-xs font-medium text-white shadow-[0_4px_16px_rgba(6,182,212,0.25)] hover:shadow-[0_0_20px_rgba(6,182,212,0.45)] backdrop-blur-md transition-all whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span>Germany</span>
          </div>
        </div>

        {/* 3. UNITED KINGDOM (London Global HQ) */}
        {/* Dot at (388/735 = 52.79%, 94/433 = 21.71%) */}
        <div
          style={{ left: "52.79%", top: "21.71%" }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group pointer-events-auto"
          onClick={() => setActiveHub(PRIMARY_HUBS.uk)}
        >
          <span className="relative flex h-3.5 w-3.5 sm:h-4 sm:w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 sm:h-4 sm:w-4 bg-cyan-950/60 border-2 border-cyan-400 items-center justify-center shadow-[0_0_14px_#38bdf8]">
              <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_#ffffff]" />
            </span>
          </span>
        </div>

        {/* United Kingdom Floating Pill Badge */}
        <div
          style={{ left: "43.5%", top: "16.8%" }}
          onClick={() => setActiveHub(PRIMARY_HUBS.uk)}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer pointer-events-auto select-none"
        >
          <div className="flex items-center gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-zinc-950/90 border border-cyan-400/50 hover:border-cyan-300 text-[9px] sm:text-[11px] font-medium text-white shadow-[0_4px_16px_rgba(6,182,212,0.25)] hover:shadow-[0_0_20px_rgba(6,182,212,0.45)] backdrop-blur-md transition-all whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span>UK</span>
            <span className="text-[8px] sm:text-[9px] text-cyan-300/90 font-normal">HQ</span>
          </div>
        </div>

        {/* 4. INDIA (Chennai & Bengaluru Operations) */}
        {/* Dot at (535/735 = 72.79%, 210/433 = 48.50%) */}
        <div
          style={{ left: "72.79%", top: "48.50%" }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group pointer-events-auto"
          onClick={() => setActiveHub(PRIMARY_HUBS.india)}
        >
          <span className="relative flex h-4 w-4 sm:h-5 sm:w-5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-4 w-4 sm:h-5 sm:w-5 bg-cyan-950/60 border-2 border-cyan-400 items-center justify-center shadow-[0_0_14px_#38bdf8]">
              <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_#ffffff]" />
            </span>
          </span>
        </div>

        {/* India Floating Pill Badge */}
        <div
          style={{ left: "82.8%", top: "51.7%" }}
          onClick={() => setActiveHub(PRIMARY_HUBS.india)}
          className="absolute -translate-y-1/2 z-20 cursor-pointer pointer-events-auto select-none"
        >
          <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.2 rounded-full bg-zinc-950/90 border border-cyan-400/50 hover:border-cyan-300 text-[10px] sm:text-xs font-medium text-white shadow-[0_4px_16px_rgba(6,182,212,0.25)] hover:shadow-[0_0_20px_rgba(6,182,212,0.45)] backdrop-blur-md transition-all whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span>India</span>
            <span className="hidden sm:inline text-[9px] text-cyan-300/90 font-normal ml-0.5">24/7 SOC</span>
          </div>
        </div>

        {/* ─── SECONDARY PRESENCE PINS (Global Coverage nodes matching reference) ─── */}

        {/* South America (Brazil): (220/735 = 29.93%, 286/433 = 66.05%) */}
        <div
          style={{ left: "29.93%", top: "66.05%" }}
          title="South America LatAm Coverage"
          className="absolute -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-auto group"
        >
          <span className="relative flex h-3.5 w-3.5">
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-cyan-950/60 border border-cyan-400 items-center justify-center shadow-[0_0_10px_#38bdf8]">
              <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_4px_#ffffff]" />
            </span>
          </span>
        </div>

        {/* South Africa: (410/735 = 55.78%, 296/433 = 68.36%) */}
        <div
          style={{ left: "55.78%", top: "68.36%" }}
          title="EMEA South Node"
          className="absolute -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-auto group"
        >
          <span className="relative flex h-3.5 w-3.5">
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-cyan-950/60 border border-cyan-400 items-center justify-center shadow-[0_0_10px_#38bdf8]">
              <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_4px_#ffffff]" />
            </span>
          </span>
        </div>

        {/* UAE / Middle East: (470/735 = 63.95%, 182/433 = 42.03%) */}
        <div
          style={{ left: "63.95%", top: "42.03%" }}
          title="Middle East Enterprise Node"
          className="absolute -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-auto group"
        >
          <span className="relative flex h-3.5 w-3.5">
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-cyan-950/60 border border-cyan-400 items-center justify-center shadow-[0_0_10px_#38bdf8]">
              <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_4px_#ffffff]" />
            </span>
          </span>
        </div>

        {/* East Asia / China: (582/735 = 79.18%, 158/433 = 36.49%) */}
        <div
          style={{ left: "79.18%", top: "36.49%" }}
          title="East Asia Telemetry Node"
          className="absolute -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-auto group"
        >
          <span className="relative flex h-3.5 w-3.5">
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-cyan-950/60 border border-cyan-400 items-center justify-center shadow-[0_0_10px_#38bdf8]">
              <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_4px_#ffffff]" />
            </span>
          </span>
        </div>

        {/* Japan: (643/735 = 87.48%, 144/433 = 33.26%) */}
        <div
          style={{ left: "87.48%", top: "33.26%" }}
          title="Japan Asia-Pacific Point of Presence"
          className="absolute -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-auto group"
        >
          <span className="relative flex h-3.5 w-3.5">
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-cyan-950/60 border border-cyan-400 items-center justify-center shadow-[0_0_10px_#38bdf8]">
              <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_4px_#ffffff]" />
            </span>
          </span>
        </div>

        {/* Australia: (604/735 = 82.18%, 308/433 = 71.13%) */}
        <div
          style={{ left: "82.18%", top: "71.13%" }}
          title="Oceania Partner Hub"
          className="absolute -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-auto group"
        >
          <span className="relative flex h-3.5 w-3.5">
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-cyan-950/60 border border-cyan-400 items-center justify-center shadow-[0_0_10px_#38bdf8]">
              <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_4px_#ffffff]" />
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
