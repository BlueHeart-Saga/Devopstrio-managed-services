"use client";

import React from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

const DotGrid = dynamic(() => import("@/components/ui/DotGrid"), {
  ssr: false,
});

export const TrustBar: React.FC = () => {
  // Exactly 24 items in a 4x6 checkerboard mosaic matching the reference image layout
  const ecosystemItems = [
    { name: "Microsoft Azure", logo: "/assets/tech-logos/Microsoft-Azure.svg" },
    { name: "Amazon Web Services", logo: "/assets/tech-logos/AWS.svg" },
    { name: "Microsoft 365", logo: "/assets/tech-logos/microsoft-365.svg" },
    { name: "NinjaOne", logo: "/assets/tech-logos/ninja-one.svg" },
    { name: "Datadog", logo: "/assets/tech-logos/Datadog.svg" },
    { name: "ServiceNow", logo: "/assets/tech-logos/Service_now.svg" },
    { name: "Google Cloud", logo: "/assets/tech-logos/Google_Cloud.svg" },
    { name: "Cloudflare", logo: "/assets/tech-logos/Cloud_flaire.svg" },
    { name: "CrowdStrike", logo: "/assets/tech-logos/crowdstrike.svg" },
    { name: "Microsoft Defender", logo: "/assets/tech-logos/microsoft-defender.svg" },
    { name: "Veeam", logo: "/assets/tech-logos/veeam.svg" },
    { name: "Acronis", logo: "/assets/tech-logos/acronis.svg" },
    { name: "VMware", logo: "/assets/tech-logos/vmware.svg" },
    { name: "Nutanix", logo: "/assets/tech-logos/Nutinix.svg" },
    { name: "Kubernetes", logo: "/assets/tech-logos/Kubernetes.svg" },
    { name: "Docker", logo: "/assets/tech-logos/Docker.svg" },
    { name: "HashiCorp Terraform", logo: "/assets/tech-logos/HashiCorp.svg" },
    { name: "Red Hat", logo: "/assets/tech-logos/red_hat.svg" },
    { name: "ThreatLocker", logo: "/assets/partners/threatlocker.webp" },
    { name: "SuperOps", logo: "/assets/partners/superops.webp" },
    { name: "GitHub", logo: "/assets/tech-logos/GitHub.svg" },
    { name: "GitLab", logo: "/assets/tech-logos/GitLab.svg" },
    { name: "Elastic", logo: "/assets/tech-logos/Elastic.svg" },
    { name: "MORE COMING SOON", isMore: true },
  ];

  return (
    <section className="relative overflow-hidden w-full bg-black py-20 sm:py-28 border-y border-zinc-900">
      {/* Interactive DotGrid Background covering this entire section */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <DotGrid
          baseColor="#3f3f46"
          activeColor="#ffffff"
          shape="circle"
          dotSize={3}
          gap={22}
          proximity={140}
          strength={1.2}
          bounce={0.6}
          tension={0.4}
          returnDuration={0.8}
          shockRadius={300}
          shockStrength={4}
          swell={0.8}
          stretch={0.4}
          glow={0.6}
          fade={0}
          opacity={0.85}
          intro={false}
          mouseInteraction={true}
          clickShock={true}
        />
      </div>

      {/* Subtle Central Red Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-red-600/10 blur-[150px] rounded-full pointer-events-none z-[1]" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-red-500 mb-2.5 block">
            Enterprise Technology Ecosystem
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-white tracking-tight">
            Technologies Powering Our Managed IT Services
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 mt-3 font-normal max-w-2xl mx-auto">
            Supporting enterprise IT environments with leading multi-cloud, remote monitoring, cybersecurity, and infrastructure technologies.
          </p>
        </div>

        {/* 4-Column Checkerboard Grid Mosaic (Matching User Reference Image) */}
        <div className="border-t border-l border-white/[0.08] rounded-2xl overflow-hidden shadow-2xl backdrop-blur-xl bg-black/40">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            {ecosystemItems.map((item, idx) => {
              // 4-column checkerboard logic on desktop
              const row4 = Math.floor(idx / 4);
              const col4 = idx % 4;
              const isEven4 = (row4 + col4) % 2 === 0;

              // 2-column checkerboard logic on mobile
              const row2 = Math.floor(idx / 2);
              const col2 = idx % 2;
              const isEven2 = (row2 + col2) % 2 === 0;

              if (item.isMore) {
                return (
                  <Link
                    key="more-coming-soon"
                    href="/service-finder"
                    className={`h-28 sm:h-32 md:h-36 flex flex-col items-center justify-center p-4 sm:p-6 transition-all duration-300 border-r border-b border-white/[0.08] group ${
                      isEven4
                        ? "lg:bg-zinc-950/65 lg:hover:bg-red-950/30"
                        : "lg:bg-zinc-900/35 lg:hover:bg-red-950/30"
                    } ${
                      isEven2
                        ? "bg-zinc-950/65 hover:bg-red-950/30"
                        : "bg-zinc-900/35 hover:bg-red-950/30"
                    }`}
                  >
                    <div className="flex flex-col items-center justify-center text-center">
                      <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-zinc-400 group-hover:text-red-500 transition-colors">
                        MORE COMING SOON
                      </span>
                      <span className="text-[10px] text-zinc-500 mt-1 font-medium flex items-center gap-1 group-hover:text-zinc-300 transition-colors">
                        <span>+50 Enterprise Stacks</span>
                        <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </Link>
                );
              }

              return (
                <div
                  key={item.name}
                  className={`h-28 sm:h-32 md:h-36 flex flex-col items-center justify-center p-4 sm:p-6 transition-all duration-300 border-r border-b border-white/[0.08] cursor-default group relative overflow-hidden ${
                    isEven4
                      ? "lg:bg-zinc-950/65 lg:hover:bg-zinc-900/80"
                      : "lg:bg-zinc-900/35 lg:hover:bg-zinc-900/70"
                  } ${
                    isEven2
                      ? "bg-zinc-950/65 hover:bg-zinc-900/80"
                      : "bg-zinc-900/35 hover:bg-zinc-900/70"
                  }`}
                  title={item.name}
                >
                  {/* Subtle top hover line */}
                  <div className="absolute top-0 inset-x-0 h-[2px] bg-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Logo Container - Cleanly centered matching reference image */}
                  <div className="relative h-12 sm:h-14 md:h-16 w-full flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                    {item.logo && (
                      <Image
                        src={item.logo}
                        alt={item.name}
                        width={140}
                        height={50}
                        className="max-h-9 sm:max-h-11 md:max-h-12 w-auto max-w-[78%] object-contain filter brightness-95 group-hover:brightness-110 transition-all duration-300"
                        unoptimized
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Callout */}
        <div className="mt-8 text-center">
          <p className="text-xs text-zinc-500">
            Certified partner operations, multi-cloud governance, and 24/7 UK security monitoring.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
