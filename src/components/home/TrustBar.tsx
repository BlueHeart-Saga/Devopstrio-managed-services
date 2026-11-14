"use client";

import React from "react";
import Image from "next/image";

export const TrustBar: React.FC = () => {
  // Exactly 12 Managed Services relevant logos arranged in a 4-column x 3-row mosaic
  const mspEcosystemItems = [
    // Row 1: Cloud & Workplace Managed Services
    { name: "Microsoft Azure", logo: "/assets/tech-logos/Microsoft-Azure.svg" },
    { name: "Amazon Web Services", logo: "/assets/tech-logos/AWS.svg" },
    { name: "Microsoft 365", logo: "/assets/tech-logos/microsoft-365.svg" },
    { name: "Google Cloud", logo: "/assets/tech-logos/Google_Cloud.svg" },

    // Row 2: RMM, Observability, ITSM & Virtualization
    { name: "NinjaOne", logo: "/assets/tech-logos/ninja-one.svg" },
    { name: "Datadog", logo: "/assets/tech-logos/Datadog.svg" },
    { name: "ServiceNow", logo: "/assets/tech-logos/Service_now.svg" },
    { name: "VMware", logo: "/assets/tech-logos/vmware.svg" },

    // Row 3: Cybersecurity, Endpoint Defense, Backup & Disaster Recovery
    { name: "CrowdStrike", logo: "/assets/tech-logos/crowdstrike.svg" },
    { name: "Microsoft Defender", logo: "/assets/tech-logos/microsoft-defender.svg" },
    { name: "Veeam", logo: "/assets/tech-logos/veeam.svg" },
    { name: "Acronis", logo: "/assets/tech-logos/acronis.svg" },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Section Title: Clean title only, without eyebrow or subtext */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-light text-white tracking-tight">
          Technologies Powering Our Managed IT Services
        </h2>
      </div>

      {/* 4-Column x 3-Row Checkerboard Grid Mosaic (12 MSP-Only Tiles) */}
      <div className="border-t border-l border-white/[0.08] rounded-2xl overflow-hidden shadow-2xl backdrop-blur-xl bg-black/40">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
          {mspEcosystemItems.map((item, idx) => {
            // 4-column checkerboard on desktop
            const row4 = Math.floor(idx / 4);
            const col4 = idx % 4;
            const isEven4 = (row4 + col4) % 2 === 0;

            // 3-column checkerboard on tablet
            const row3 = Math.floor(idx / 3);
            const col3 = idx % 3;
            const isEven3 = (row3 + col3) % 2 === 0;

            // 2-column checkerboard on mobile
            const row2 = Math.floor(idx / 2);
            const col2 = idx % 2;
            const isEven2 = (row2 + col2) % 2 === 0;

            return (
              <div
                key={item.name}
                className={`h-28 sm:h-32 md:h-36 flex flex-col items-center justify-center p-4 sm:p-6 transition-all duration-300 border-r border-b border-white/[0.08] cursor-default group relative overflow-hidden ${
                  isEven4
                    ? "lg:bg-zinc-950/70 lg:hover:bg-zinc-900/80"
                    : "lg:bg-zinc-900/40 lg:hover:bg-zinc-900/70"
                } ${
                  isEven3
                    ? "sm:max-lg:bg-zinc-950/70 sm:max-lg:hover:bg-zinc-900/80"
                    : "sm:max-lg:bg-zinc-900/40 sm:max-lg:hover:bg-zinc-900/70"
                } ${
                  isEven2
                    ? "max-sm:bg-zinc-950/70 max-sm:hover:bg-zinc-900/80"
                    : "max-sm:bg-zinc-900/40 max-sm:hover:bg-zinc-900/70"
                }`}
                title={item.name}
              >
                {/* Subtle top red hover indicator */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Logo Container */}
                <div className="relative h-12 sm:h-14 md:h-16 w-full flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src={item.logo}
                    alt={item.name}
                    width={140}
                    height={50}
                    className="max-h-9 sm:max-h-11 md:max-h-12 w-auto max-w-[78%] object-contain filter brightness-95 group-hover:brightness-110 transition-all duration-300"
                    unoptimized
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TrustBar;
