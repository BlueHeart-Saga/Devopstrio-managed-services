"use client";

import React from "react";
import { ShieldAlert, CheckCircle2, Zap } from "lucide-react";

export interface ServiceOverviewProps {
  serviceTitle: string;
  overviewParagraphs: string[];
  challenges: string[];
  solutionHeading: string;
  solutionDescription: string;
  differentiatorBullets: string[];
}

export const ServiceOverview: React.FC<ServiceOverviewProps> = ({
  serviceTitle,
  overviewParagraphs,
  challenges,
  solutionHeading,
  solutionDescription,
  differentiatorBullets,
}) => {
  return (
    <section className="py-20 sm:py-24 bg-black border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Executive Overview Header */}
        <div className="max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 text-rose-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">
            <Zap className="w-4 h-4" />
            <span>Service Overview</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide leading-tight">
            What Is <span className="font-normal text-rose-500">{serviceTitle}</span>?
          </h2>

          <div className="space-y-4 text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            {overviewParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>

        {/* Comparison: Common Operational Friction vs Devopstrio Managed Partnership */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Card 1: Common Business Challenges */}
          <div className="p-8 sm:p-10 rounded-3xl bg-zinc-950/70 border border-white/[0.08] flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500 shrink-0">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-light text-white tracking-wide">
                    The Problem: Workplace Friction &amp; Downtime
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                    Traditional break-fix models leave teams waiting and vulnerable
                  </p>
                </div>
              </div>

              <div className="space-y-4 pt-2">
                {challenges.map((challenge, idx) => (
                  <div key={idx} className="flex items-start gap-3.5 text-sm sm:text-base text-zinc-300">
                    <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0 mt-2" />
                    <span className="leading-relaxed">{challenge}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-rose-500/[0.04] border border-rose-500/20 text-xs sm:text-sm text-rose-300 font-mono">
              Result: Lost executive hours, unpatched vulnerabilities, and unpredictable monthly IT costs.
            </div>
          </div>

          {/* Card 2: The Devopstrio Solution */}
          <div className="p-8 sm:p-10 rounded-3xl bg-zinc-950/70 border border-rose-500/25 flex flex-col justify-between space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-6 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-rose-500/15 flex items-center justify-center text-rose-500 shrink-0">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-light text-white tracking-wide">
                    {solutionHeading}
                  </h3>
                  <p className="text-xs sm:text-sm text-rose-400 mt-0.5 font-medium">
                    Continuous Senior-Level Technology Stewardship
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-zinc-200 leading-relaxed font-normal">
                {solutionDescription}
              </p>

              <div className="space-y-3 pt-2">
                {differentiatorBullets.map((bullet, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm sm:text-base text-zinc-200">
                    <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0 mt-1" />
                    <span className="leading-relaxed">{bullet}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-zinc-900/80 border border-white/[0.08] text-xs sm:text-sm text-zinc-300 font-mono relative z-10">
              Devopstrio Commitment: Guaranteed 15-min incident triage, 99.99% platform SLA, and zero proprietary lock-in.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceOverview;
