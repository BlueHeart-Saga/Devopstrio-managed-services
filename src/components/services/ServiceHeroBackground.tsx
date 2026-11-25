"use client";

import React from "react";
import dynamic from "next/dynamic";

const LightTunnel = dynamic(() => import("@/components/ui/LightTunnel"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-black" />,
});

const Lightfall = dynamic(() => import("@/components/ui/Lightfall"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-black" />,
});

export const MAIN_SERVICE_SLUGS = new Set([
  "managed-it-services",
  "cloud-managed-services",
  "managed-cybersecurity",
  "managed-devops",
  "server-management",
  "network-management",
  "backup-disaster-recovery",
  "managed-finops",
  "managed-ai-operations",
]);

export interface ServiceHeroBackgroundProps {
  slug: string;
}

export const ServiceHeroBackground: React.FC<ServiceHeroBackgroundProps> = ({ slug }) => {
  const isMainService = MAIN_SERVICE_SLUGS.has(slug);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      <div className="absolute inset-0 pointer-events-auto">
        {isMainService ? (
          <LightTunnel
            cableColor="#ffffff"
            pulseColor="#f43f5e"
            tunnelColor="#e11d48"
            tunnelOpacity={0.08}
            speed={0.12}
            flowDirection="inward"
            pulseSpeed={2}
            pulseDensity={0.55}
            cableCount={56}
            mouseInteraction={true}
            clickSurge={true}
            opacity={0.8}
            className="w-full h-full"
          />
        ) : (
          <Lightfall
            colors={["#ffffff", "#f43f5e", "#fda4af"]}
            backgroundColor="#94a3b8"
            speed={0.3}
            streakCount={2}
            streakWidth={0.8}
            twinkle={0.3}
            backgroundGlow={0.12}
            headGlow={0.65}
            bloom={0.35}
            mouseInteraction={true}
            holdToWarp={true}
            intro={true}
            opacity={0.8}
            className="w-full h-full"
          />
        )}
      </div>

      {/* Ambient Vignette & Text Readability Gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/70 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent pointer-events-none" />
    </div>
  );
};

export default ServiceHeroBackground;
