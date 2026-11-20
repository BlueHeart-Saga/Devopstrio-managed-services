"use client";

import React from "react";
import { GitBranch, ArrowRight } from "lucide-react";
import Link from "next/link";

export interface LifecycleStep {
  step: string;
  title: string;
  description: string;
  outcome: string;
}

export interface ServiceLifecycleProps {
  heading?: string;
  subheading?: string;
  steps: LifecycleStep[];
}

export const ServiceLifecycle: React.FC<ServiceLifecycleProps> = ({
  heading = "How Our Managed Service Works",
  subheading = "A structured, phased onboarding and operational methodology engineered for seamless enterprise continuity.",
  steps,
}) => {
  return (
    <section className="py-20 sm:py-24 bg-black border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-rose-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">
              <GitBranch className="w-4 h-4" />
              <span>Operational Delivery Model</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">
              {heading}
            </h2>
          </div>
          <p className="text-base sm:text-lg text-zinc-300 max-w-xl font-normal leading-relaxed">
            {subheading}
          </p>
        </div>

        {/* 6-Stage Process Flow */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((stage, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-zinc-950/70 border border-white/[0.08] hover:border-zinc-700/80 hover:bg-zinc-900/50 transition-all flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-2xl sm:text-3xl font-light text-rose-500 font-mono">
                    {stage.step}
                  </span>
                  <span className="text-xs font-mono uppercase tracking-wider px-2.5 py-1 rounded-md bg-white/[0.04] text-zinc-400 border border-white/[0.08]">
                    Stage 0{idx + 1}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-light text-white tracking-wide group-hover:text-rose-400 transition-colors">
                  {stage.title}
                </h3>

                <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
                  {stage.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.06] text-xs sm:text-sm font-mono text-zinc-400">
                <strong className="text-rose-400 font-semibold block mb-0.5">Key Deliverable:</strong>
                <span className="text-zinc-300">{stage.outcome}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Link to Full How We Work Page */}
        <div className="pt-4 text-center">
          <Link
            href="/how-we-work"
            className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-rose-500 hover:text-rose-400 transition-colors"
          >
            <span>Explore our full 7-stage company operational methodology</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServiceLifecycle;
