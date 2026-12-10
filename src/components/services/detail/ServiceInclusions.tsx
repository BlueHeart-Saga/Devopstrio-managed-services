"use client";

import React from "react";
import { getPlainText } from "@/components/seo/Schemas";

export interface InclusionCategory {
  title: string;
  description: React.ReactNode;
  items: React.ReactNode[];
}

export interface ServiceInclusionsProps {
  heading: string;
  subheading: string;
  categories: InclusionCategory[];
}

export const ServiceInclusions: React.FC<ServiceInclusionsProps> = ({
  heading = "What's Included in Our Managed IT Service",
  subheading = "Transparent contractual scope, operational coverage, and deliverables provided under our enterprise SLA.",
  categories,
}) => {
  return (
    <section className="pt-8 sm:pt-10 pb-12 sm:pb-16 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="space-y-3">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">
              {heading}
            </h2>
          </div>
          <p className="text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto font-normal leading-relaxed">
            {subheading}
          </p>
        </div>

        {/* 3 Inclusion Categories */}
        {/*
          Uniform cards: title (2 lines) and description (3 lines) have fixed heights, so every
          "included" list starts at the same point; the grid stretches cards to equal height.
          Included items are never truncated: they describe contractual scope.
        */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {categories.map((cat, idx) => (
            <div key={idx} className="h-full p-7 sm:p-8 rounded-3xl glass-card flex flex-col">
              <h3
                title={cat.title}
                className="text-xl sm:text-2xl font-normal text-white tracking-wide leading-snug line-clamp-2 min-h-[2lh]"
              >
                {cat.title}
              </h3>

              <p
                title={getPlainText(cat.description)}
                className="mt-4 text-[15px] sm:text-base text-zinc-300 font-normal leading-relaxed line-clamp-3 min-h-[3lh]"
              >
                {cat.description}
              </p>

              <div className="pt-6">
                <span aria-hidden="true" className="block w-full h-px mb-5 bg-gradient-to-r from-white/20 via-white/10 to-transparent" />
                <p className="text-sm font-medium text-rose-400 mb-3">Included</p>
                <ul className="space-y-2.5">
                  {cat.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-2.5 text-sm sm:text-[15px] leading-6 text-zinc-200">
                      <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* SLA strip (wording matches the SLA tiers in companyData) */}
        <div className="p-7 sm:p-8 rounded-3xl glass-card glass-card-accent flex flex-col md:flex-row md:items-center justify-between gap-5 text-center md:text-left">
          <div>
            <h4 className="text-lg sm:text-xl font-medium text-white tracking-wide">
              Contracted SLAs, Backed by Service Credits
            </h4>
            <p className="text-[15px] sm:text-base text-zinc-300 mt-1.5 leading-relaxed">
              Critical (P1) incidents get a response in under 15 minutes on Complete plans, 30 minutes on Business and 1 hour on Essentials.
            </p>
          </div>
          <span className="shrink-0 self-center text-sm sm:text-base font-medium text-white bg-white/[0.08] px-5 py-2.5 rounded-full">
            P1 response from &lt; 15 min
          </span>
        </div>
      </div>
    </section>
  );
};

export default ServiceInclusions;
