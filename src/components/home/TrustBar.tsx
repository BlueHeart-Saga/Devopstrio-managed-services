"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

export const TrustBar: React.FC = () => {
  // Exactly 12 Managed Services relevant logos arranged in a 4-column x 3-row mosaic
  const mspEcosystemItems = [
    // Row 1: Cloud & Workplace Managed Services
    { name: "Microsoft Azure", logo: "/assets/tech-logos/Microsoft-Azure.svg" },
    { name: "Amazon Web Services", logo: "/assets/tech-logos/AWS.svg" },
    { name: "Microsoft 365", logo: "/assets/tech-logos/microsoft-365.svg" },
    { name: "Google Cloud", logo: "/assets/tech-logos/Google_Cloud.svg" },

    // Row 2: Infrastructure, Linux, Identity Security & Hybrid-Cloud
    { name: "Red Hat", logo: "/assets/tech-logos/red_hat.svg" },
    { name: "CyberArk", logo: "/assets/tech-logos/cyberark.svg" },
    { name: "Nutanix", logo: "/assets/tech-logos/Nutinix.svg" },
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
        <h2 className="text-xl sm:text-2xl md:text-3xl font-light text-white tracking-wide drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
          Technologies Powering Our <Link href="/it-managed-services" className="contextual-internal-link">Managed IT Services</Link>
        </h2>
      </div>

      {/* 4-Column x 3-Row Checkerboard Grid Mosaic (12 MSP-Only Tiles) */}
      <div className="border-t border-l border-white/[0.12] rounded-2xl overflow-hidden shadow-2xl backdrop-blur-xl bg-black/50">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
          {mspEcosystemItems.map((item, idx) => {
            // 4-column checkerboard on desktop (lg)
            const row4 = Math.floor(idx / 4);
            const col4 = idx % 4;
            const isLight4 = (row4 + col4) % 2 === 0;

            // 3-column checkerboard on tablet (sm to lg)
            const isLight3 = idx % 2 === 0;

            // 2-column checkerboard on mobile (below sm)
            const row2 = Math.floor(idx / 2);
            const col2 = idx % 2;
            const isLight2 = (row2 + col2) % 2 === 0;

            return (
              <div
                key={item.name}
                className={`h-28 sm:h-32 md:h-36 lg:h-40 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 transition-colors duration-300 border-r border-b border-white/[0.08] cursor-default group relative overflow-hidden ${
                  isLight4
                    ? "lg:bg-white/[0.055] lg:hover:bg-white/[0.09]"
                    : "lg:bg-white/[0.018] lg:hover:bg-white/[0.06]"
                } ${
                  isLight3
                    ? "sm:max-lg:bg-white/[0.055] sm:max-lg:hover:bg-white/[0.09]"
                    : "sm:max-lg:bg-white/[0.018] sm:max-lg:hover:bg-white/[0.06]"
                } ${
                  isLight2
                    ? "max-sm:bg-white/[0.055] max-sm:hover:bg-white/[0.09]"
                    : "max-sm:bg-white/[0.018] max-sm:hover:bg-white/[0.06]"
                }`}
                title={item.name}
              >
                {/* Logo Container with smooth scale and brightness enhancement */}
                <div className="relative h-12 sm:h-14 md:h-16 w-full flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src={item.logo}
                    alt={item.name}
                    width={140}
                    height={50}
                    className="max-h-9 sm:max-h-11 md:max-h-12 w-auto max-w-[76%] object-contain filter brightness-95 group-hover:brightness-110 transition-all duration-300"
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
