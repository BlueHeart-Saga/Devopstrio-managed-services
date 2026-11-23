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
      {/* World Map Container (735:433 aspect ratio, pure transparent map, no wrapper borders or card) */}
      <div className="relative w-full max-w-[1240px] mx-auto aspect-[735/433]">
        {/* Dotted World Map Image with transparent background */}
        <Image
          src="/assets/world-map-transparent.png"
          alt="Devopstrio Global Operations Footprint"
          fill
          priority
          sizes="(max-width: 1280px) 100vw, 1240px"
          className="object-contain select-none pointer-events-none"
        />

        {/* SVG Interactive Overlay Layer for Precision Connector Lines and Pins */}
        <svg
          viewBox="0 0 735 433"
          className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
        >
          <defs>
            <linearGradient id="whiteLine" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.35" />
            </linearGradient>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* ─── 1. UNITED STATES (Tennessee: Pin (205, 156) -> (245, 156) -> (265, 140) -> (295, 140)) ─── */}
          <path
            d="M 205 156 L 245 156 L 265 140 L 295 140"
            fill="none"
            stroke="url(#whiteLine)"
            strokeWidth="1.5"
            className="opacity-90"
          />

          {/* ─── 2. GERMANY (Frankfurt: Pin (403, 120) -> vertical up to (403, 72)) ─── */}
          <path
            d="M 403 120 L 403 72"
            fill="none"
            stroke="url(#whiteLine)"
            strokeWidth="1.5"
            className="opacity-90"
          />

          {/* ─── 3. UNITED KINGDOM (London: Pin (384, 94) -> up-left (354, 64) -> (305, 64)) ─── */}
          <path
            d="M 384 94 L 354 64 L 305 64"
            fill="none"
            stroke="url(#whiteLine)"
            strokeWidth="1.5"
            className="opacity-90"
          />

          {/* ─── 4. INDIA (Chennai & Bengaluru: Pin (530, 236) -> (565, 236) -> (585, 252) -> (615, 252)) ─── */}
          <path
            d="M 530 236 L 565 236 L 585 252 L 615 252"
            fill="none"
            stroke="url(#whiteLine)"
            strokeWidth="1.5"
            className="opacity-90"
          />
        </svg>

        {/* ─── PIN MARKERS & PILL BADGES (Positioned exactly on landmass coordinates) ─── */}

        {/* 1. UNITED STATES (Tennessee) */}
        {/* Dot at (205/735 = 27.89%, 156/433 = 36.03%) */}
        <div
          style={{ left: "27.89%", top: "36.03%" }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group pointer-events-auto"
          onClick={() => setActiveHub(PRIMARY_HUBS.us)}
        >
          <span className="relative flex h-4 w-4 sm:h-5 sm:w-5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-60" />
            <span className="relative inline-flex rounded-full h-4 w-4 sm:h-5 sm:w-5 bg-black/80 border-2 border-white items-center justify-center shadow-[0_0_14px_rgba(255,255,255,0.9)]">
              <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_#ffffff]" />
            </span>
          </span>
        </div>

        {/* United States Floating Pill Badge */}
        <div
          style={{ left: "40.14%", top: "32.33%" }}
          onClick={() => setActiveHub(PRIMARY_HUBS.us)}
          className="absolute -translate-y-1/2 z-20 cursor-pointer pointer-events-auto select-none"
        >
          <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.2 rounded-full bg-black/90 border border-white/40 hover:border-white text-[10px] sm:text-xs font-light text-white shadow-[0_4px_16px_rgba(255,255,255,0.15)] hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] backdrop-blur-md transition-all">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse shadow-[0_0_6px_#ffffff]" />
            <span>United States</span>
          </div>
        </div>

        {/* 2. GERMANY (Frankfurt / Central Europe) */}
        {/* Dot at (403/735 = 54.83%, 120/433 = 27.71%) */}
        <div
          style={{ left: "54.83%", top: "27.71%" }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group pointer-events-auto"
          onClick={() => setActiveHub(PRIMARY_HUBS.germany)}
        >
          <span className="relative flex h-4 w-4 sm:h-5 sm:w-5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-60" />
            <span className="relative inline-flex rounded-full h-4 w-4 sm:h-5 sm:w-5 bg-black/80 border-2 border-white items-center justify-center shadow-[0_0_14px_rgba(255,255,255,0.9)]">
              <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_#ffffff]" />
            </span>
          </span>
        </div>

        {/* Germany Floating Pill Badge */}
        <div
          style={{ left: "54.83%", top: "16.63%" }}
          onClick={() => setActiveHub(PRIMARY_HUBS.germany)}
          className="absolute -translate-x-1/2 -translate-y-full z-20 cursor-pointer pointer-events-auto select-none mb-1"
        >
          <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.2 rounded-full bg-black/90 border border-white/40 hover:border-white text-[10px] sm:text-xs font-light text-white shadow-[0_4px_16px_rgba(255,255,255,0.15)] hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] backdrop-blur-md transition-all whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse shadow-[0_0_6px_#ffffff]" />
            <span>Germany</span>
          </div>
        </div>

        {/* 3. UNITED KINGDOM (London Global HQ) */}
        {/* Dot at (384/735 = 52.24%, 94/433 = 21.71%) */}
        <div
          style={{ left: "52.24%", top: "21.71%" }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group pointer-events-auto"
          onClick={() => setActiveHub(PRIMARY_HUBS.uk)}
        >
          <span className="relative flex h-3.5 w-3.5 sm:h-4 sm:w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-60" />
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 sm:h-4 sm:w-4 bg-black/80 border-2 border-white items-center justify-center shadow-[0_0_14px_rgba(255,255,255,0.9)]">
              <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_#ffffff]" />
            </span>
          </span>
        </div>

        {/* United Kingdom Floating Pill Badge */}
        <div
          style={{ left: "41.50%", top: "14.78%" }}
          onClick={() => setActiveHub(PRIMARY_HUBS.uk)}
          className="absolute -translate-x-full -translate-y-1/2 z-20 cursor-pointer pointer-events-auto select-none"
        >
          <div className="flex items-center gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-black/90 border border-white/40 hover:border-white text-[9px] sm:text-[11px] font-light text-white shadow-[0_4px_16px_rgba(255,255,255,0.15)] hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] backdrop-blur-md transition-all whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse shadow-[0_0_6px_#ffffff]" />
            <span>UK</span>
            <span className="text-[8px] sm:text-[9px] text-zinc-300 font-normal">HQ</span>
          </div>
        </div>

        {/* 4. INDIA (Chennai & Bengaluru Operations) */}
        {/* Dot at (530/735 = 72.11%, 236/433 = 54.50%) */}
        <div
          style={{ left: "72.11%", top: "54.50%" }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group pointer-events-auto"
          onClick={() => setActiveHub(PRIMARY_HUBS.india)}
        >
          <span className="relative flex h-4 w-4 sm:h-5 sm:w-5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-60" />
            <span className="relative inline-flex rounded-full h-4 w-4 sm:h-5 sm:w-5 bg-black/80 border-2 border-white items-center justify-center shadow-[0_0_14px_rgba(255,255,255,0.9)]">
              <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_#ffffff]" />
            </span>
          </span>
        </div>

        {/* India Floating Pill Badge */}
        <div
          style={{ left: "83.67%", top: "58.20%" }}
          onClick={() => setActiveHub(PRIMARY_HUBS.india)}
          className="absolute -translate-y-1/2 z-20 cursor-pointer pointer-events-auto select-none"
        >
          <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.2 rounded-full bg-black/90 border border-white/40 hover:border-white text-[10px] sm:text-xs font-light text-white shadow-[0_4px_16px_rgba(255,255,255,0.15)] hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] backdrop-blur-md transition-all whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse shadow-[0_0_6px_#ffffff]" />
            <span>India</span>
            <span className="hidden sm:inline text-[9px] text-zinc-300 font-normal ml-0.5">24/7 SOC</span>
          </div>
        </div>

        {/* ─── SECONDARY PRESENCE PINS (All in clean white dots) ─── */}

        {/* South America (Brazil): (235, 275) */}
        <div
          style={{ left: "31.97%", top: "63.51%" }}
          title="South America LatAm Coverage"
          className="absolute -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-auto group"
        >
          <span className="relative flex h-3.5 w-3.5">
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-black/80 border border-white/80 items-center justify-center shadow-[0_0_10px_rgba(255,255,255,0.7)]">
              <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_4px_#ffffff]" />
            </span>
          </span>
        </div>

        {/* South Africa: (412, 302) */}
        <div
          style={{ left: "56.05%", top: "69.75%" }}
          title="EMEA South Node"
          className="absolute -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-auto group"
        >
          <span className="relative flex h-3.5 w-3.5">
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-black/80 border border-white/80 items-center justify-center shadow-[0_0_10px_rgba(255,255,255,0.7)]">
              <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_4px_#ffffff]" />
            </span>
          </span>
        </div>

        {/* UAE / Middle East: (472, 186) */}
        <div
          style={{ left: "64.22%", top: "42.96%" }}
          title="Middle East Enterprise Node"
          className="absolute -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-auto group"
        >
          <span className="relative flex h-3.5 w-3.5">
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-black/80 border border-white/80 items-center justify-center shadow-[0_0_10px_rgba(255,255,255,0.7)]">
              <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_4px_#ffffff]" />
            </span>
          </span>
        </div>

        {/* East Asia / China: (575, 165) */}
        <div
          style={{ left: "78.23%", top: "38.11%" }}
          title="East Asia Telemetry Node"
          className="absolute -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-auto group"
        >
          <span className="relative flex h-3.5 w-3.5">
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-black/80 border border-white/80 items-center justify-center shadow-[0_0_10px_rgba(255,255,255,0.7)]">
              <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_4px_#ffffff]" />
            </span>
          </span>
        </div>

        {/* Japan: (648, 148) */}
        <div
          style={{ left: "88.16%", top: "34.18%" }}
          title="Japan Asia-Pacific Point of Presence"
          className="absolute -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-auto group"
        >
          <span className="relative flex h-3.5 w-3.5">
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-black/80 border border-white/80 items-center justify-center shadow-[0_0_10px_rgba(255,255,255,0.7)]">
              <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_4px_#ffffff]" />
            </span>
          </span>
        </div>

        {/* Australia: (645, 328) */}
        <div
          style={{ left: "87.76%", top: "75.75%" }}
          title="Oceania Partner Hub"
          className="absolute -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-auto group"
        >
          <span className="relative flex h-3.5 w-3.5">
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-black/80 border border-white/80 items-center justify-center shadow-[0_0_10px_rgba(255,255,255,0.7)]">
              <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_4px_#ffffff]" />
            </span>
          </span>
        </div>

        {/* ─── FLOATING METRIC (Left side) ─── */}
        <div className="absolute left-3 sm:left-6 md:left-8 bottom-3 sm:bottom-6 md:bottom-8 z-20 pointer-events-none select-none">
          <p className="text-3xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight drop-shadow-md">
            60<span className="text-white font-normal">+</span>
          </p>
          <p className="text-xs sm:text-sm md:text-base text-zinc-300 font-light mt-0.5 sm:mt-1 leading-tight">
            Global Business Partners
          </p>
        </div>

        {/* ─── LEGEND (Bottom Right) ─── */}
        <div className="absolute right-3 sm:right-6 md:right-8 bottom-3 sm:bottom-6 md:bottom-8 z-20 pointer-events-none select-none flex items-center gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-black/80 border border-white/10 backdrop-blur-md">
          <span className="w-2.5 h-2.5 rounded-full border border-white bg-white/40 animate-pulse shadow-[0_0_8px_#ffffff]" />
          <span className="text-[10px] sm:text-xs text-zinc-300 font-light tracking-wide">Global presence</span>
        </div>
      </div>

      {/* ─── INTERACTIVE HUB DETAIL DRAWER / POPUP (When clicked) ─── */}
      {activeHub && (
        <div className="mt-6 pt-6 border-t border-zinc-900 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-zinc-950 border border-zinc-800 shadow-xl">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-white" />
                <h4 className="text-lg font-normal text-white tracking-wide">
                  {activeHub.city}, {activeHub.country}
                </h4>
                {activeHub.isHeadquarters && (
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-rose-500/15 text-rose-400 border border-rose-500/30 font-medium">
                    Global HQ
                  </span>
                )}
              </div>
              <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
                {activeHub.role}
              </p>
              <p className="text-sm text-zinc-300 font-light">
                {activeHub.address}
              </p>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <span className="text-xs sm:text-sm font-mono text-zinc-400 font-light">
                {activeHub.phone}
              </span>
              <a
                href={activeHub.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white text-xs font-normal border border-zinc-700 transition-colors"
              >
                <span>View on Map</span>
                <ExternalLink className="w-3.5 h-3.5 text-rose-500" />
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
