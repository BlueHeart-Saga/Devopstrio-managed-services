"use client";

import React from "react";
import { Check, ClipboardList, Clock, ShieldCheck } from "lucide-react";

export interface InclusionCategory {
  title: string;
  description: string;
  items: string[];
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
    <section className="py-20 sm:py-24 bg-black border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-rose-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">
              <ClipboardList className="w-4 h-4" />
              <span>Contractual Scope</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">
              {heading}
            </h2>
          </div>
          <p className="text-base sm:text-lg text-zinc-300 max-w-xl font-normal leading-relaxed">
            {subheading}
          </p>
        </div>

        {/* 3 Inclusion Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className="p-8 sm:p-10 rounded-3xl bg-zinc-950/70 border border-white/[0.08] flex flex-col justify-between space-y-8"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20">
                    Scope Area 0{idx + 1}
                  </span>
                  <ShieldCheck className="w-5 h-5 text-zinc-500" />
                </div>

                <h3 className="text-2xl font-light text-white tracking-wide">
                  {cat.title}
                </h3>

                <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
                  {cat.description}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/[0.06]">
                {cat.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="flex items-start gap-3 text-sm sm:text-base text-zinc-200">
                    <div className="w-5 h-5 rounded-full bg-rose-500/15 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-rose-400" />
                    </div>
                    <span className="leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Operational Availability & Escalation Strip */}
        <div className="p-8 rounded-3xl bg-zinc-950/90 border border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/15 flex items-center justify-center text-rose-500 shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg sm:text-xl font-medium text-white tracking-wide">
                Rigorous SLA Penalties &amp; Guaranteed Response
              </h4>
              <p className="text-sm sm:text-base text-zinc-300 mt-1">
                Every enterprise contract backed by contractual financial service credits: under 15-minute response for P1 critical outages.
              </p>
            </div>
          </div>
          <div className="shrink-0 font-mono text-sm sm:text-base text-rose-400 bg-rose-500/10 px-4 py-2 rounded-xl border border-rose-500/30">
            SLA Response: &lt; 15 mins
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceInclusions;
