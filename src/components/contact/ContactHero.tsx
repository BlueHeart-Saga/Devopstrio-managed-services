"use client";

import React from "react";
import dynamic from "next/dynamic";

const MagicRings = dynamic(() => import("@/components/ui/MagicRings"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-black" />,
});

export const ContactHero: React.FC = () => {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative w-full min-h-[400px] sm:min-h-[480px] flex items-center justify-center bg-black overflow-hidden">
      {/* 1. Interactive MagicRings Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-auto">
        {mounted && (
          <MagicRings
            color="#e11d48"
            colorTwo="#fb7185"
            motion="pulse"
            ringCount={7}
            speed={0.8}
            lineThickness={2}
            glow={1.2}
            hoverScale={1.15}
            clickBurst={true}
            className="w-full h-full"
          />
        )}
        {/* Soft Vignettes for Typography Legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black pointer-events-none" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/30 to-black/85 pointer-events-none" />
      </div>

      {/* 2. Hero Content: Heading Only (Simple, Quote-Style, Ref: About Us Hero) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16 sm:py-20 flex flex-col items-center">
        <div className="text-center max-w-5xl mx-auto pointer-events-none">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-white tracking-wide leading-[1.25] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            Connect With Our Team. <br className="hidden sm:inline" />
            <span className="font-normal text-white">We&apos;re Here to Help Your Business Move Forward.</span>
          </h1>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;
