"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export interface LifecycleStep {
  step: string;
  title: string;
  description: React.ReactNode;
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

        {/* 6-Stage Process Flow */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((stage, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl glass-card glass-card-hover flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                <span className="block text-2xl sm:text-3xl font-light text-rose-500 font-mono">
                  {stage.step}
                </span>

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
