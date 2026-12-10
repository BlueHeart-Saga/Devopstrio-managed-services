"use client";

import React from "react";
import { getPlainText } from "@/components/seo/Schemas";

export interface CapabilityItem {
  number: string;
  title: string;
  description: React.ReactNode;
  deliverables: React.ReactNode[];
  iconType?: "helpdesk" | "endpoint" | "identity" | "patching" | "security" | "lifecycle" | "default";
}

export interface ServiceCapabilitiesProps {
  eyebrow?: string;
  heading: string;
  subheading: string;
  capabilities: CapabilityItem[];
}

export const ServiceCapabilities: React.FC<ServiceCapabilitiesProps> = ({
  eyebrow = "Technical Workstreams",
  heading,
  subheading,
  capabilities,
}) => {
  return (
    <section className="pt-8 sm:pt-10 pb-12 sm:pb-16 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">
            {heading}
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            {subheading}
          </p>
        </div>

        {/*
          Uniform cards: every block has a fixed height (title 2 lines, description 3 lines,
          up to 3 one-line deliverables), so all cards line up whatever the text length.
          Full text stays in the DOM for SEO; the title attribute shows it on hover.
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {capabilities.map((cap, idx) => (
            <div key={idx} className="h-full p-7 sm:p-8 rounded-3xl glass-card glass-card-hover flex flex-col group">
              <h3
                title={cap.title}
                className="text-xl sm:text-2xl font-normal text-white tracking-wide leading-snug line-clamp-2 min-h-[2lh] group-hover:text-rose-400 transition-colors"
              >
                {cap.title}
              </h3>

              <p
                title={getPlainText(cap.description)}
                className="mt-4 text-[15px] sm:text-base text-zinc-300 font-normal leading-relaxed line-clamp-3 min-h-[3lh]"
              >
                {cap.description}
              </p>

              {/* Deliverables pinned to the bottom of every card */}
              <div className="mt-auto pt-6">
                <span aria-hidden="true" className="block w-full h-px mb-5 bg-gradient-to-r from-white/20 via-white/10 to-transparent" />
                <p className="text-sm font-medium text-rose-400 mb-3">Key deliverables</p>
                <ul className="space-y-2.5 min-h-[calc(3*1.5rem+2*0.625rem)]">
                  {cap.deliverables.slice(0, 3).map((item, dIdx) => (
                    <li key={dIdx} title={getPlainText(item)} className="text-sm sm:text-[15px] leading-6 text-zinc-300 flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
                      <span className="truncate">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceCapabilities;
