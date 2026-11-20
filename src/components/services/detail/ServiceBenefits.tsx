"use client";

import React from "react";
import { Award } from "lucide-react";

import { ClaimClassification } from "@/types";

export interface BenefitItem {
  metric: string;
  label: string;
  description: string;
  classification?: ClaimClassification;
}

export interface ServiceBenefitsProps {
  heading?: string;
  subheading?: string;
  benefits: BenefitItem[];
}

export const ServiceBenefits: React.FC<ServiceBenefitsProps> = ({
  heading = "Measurable Business Outcomes & Operational Value",
  subheading = "Proven results delivered to our enterprise clients through proactive stewardship, strict SLAs, and senior-led technical operations.",
  benefits,
}) => {
  return (
    <section className="py-20 sm:py-24 bg-black border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 text-rose-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">
            <Award className="w-4 h-4" />
            <span>Proven Business Value</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">
            {heading}
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            {subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-zinc-950/70 border border-white/[0.08] hover:border-zinc-700/80 hover:bg-zinc-900/50 transition-all flex flex-col justify-between text-center space-y-4 group"
            >
              <div>
                {benefit.classification === "contractual" && (
                  <span className="inline-block text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-3">
                    Contractual Target
                  </span>
                )}
                {benefit.classification === "operational" && (
                  <span className="inline-block text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-3">
                    Operational Baseline
                  </span>
                )}
                {benefit.classification === "representative" && (
                  <span className="inline-block text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-3">
                    Audit Benchmark
                  </span>
                )}

                <p className="text-3xl sm:text-4xl lg:text-5xl font-light text-rose-500 tracking-tight leading-none mb-3">
                  {benefit.metric}
                </p>
                <h3 className="text-lg sm:text-xl font-normal text-white tracking-wide mb-2">
                  {benefit.label}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed pt-2 border-t border-white/[0.06]">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceBenefits;
