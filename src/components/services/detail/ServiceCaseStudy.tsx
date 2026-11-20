"use client";

import React from "react";
import { TrendingUp, CheckCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

export interface CaseStudyData {
  type?: "verified" | "representative";
  industry: string;
  clientProfile: string;
  challenge: string;
  solution: string;
  outcomes: {
    stat: string;
    label: string;
  }[];
  testimonialQuote?: string;
  testimonialAuthor?: string;
  authorizationVerified?: boolean;
}

export interface ServiceCaseStudyProps {
  caseStudy: CaseStudyData;
}

export const ServiceCaseStudy: React.FC<ServiceCaseStudyProps> = ({ caseStudy }) => {
  const isRepresentative = caseStudy.type === "representative";

  return (
    <section className="py-20 sm:py-24 bg-black border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="inline-flex items-center gap-2 text-rose-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">
          <TrendingUp className="w-4 h-4" />
          <span>Real-World Transformation</span>
        </div>

        <div className="p-8 sm:p-12 rounded-3xl bg-zinc-950/80 border border-white/[0.08] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start relative z-10">
            {/* Left 7 cols: Challenge & Solution */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-rose-500/15 text-rose-400 border border-rose-500/30">
                  {caseStudy.industry} Case Study
                </span>
                {isRepresentative && (
                  <span className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/25">
                    Representative Operational Blueprint
                  </span>
                )}
                <span className="text-xs sm:text-sm text-zinc-400 font-mono">
                  {caseStudy.clientProfile}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl md:text-4xl font-light text-white tracking-wide leading-tight">
                Eliminating IT Friction &amp; Standardizing Global Workplace Operations
              </h3>

              <div className="space-y-4 pt-2">
                <div>
                  <h4 className="text-sm font-mono uppercase tracking-wider text-rose-400 font-semibold mb-1">
                    The Challenge
                  </h4>
                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-normal">
                    {caseStudy.challenge}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-mono uppercase tracking-wider text-rose-400 font-semibold mb-1">
                    The Devopstrio Solution
                  </h4>
                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-normal">
                    {caseStudy.solution}
                  </p>
                </div>
              </div>

              {caseStudy.authorizationVerified && caseStudy.testimonialQuote && (
                <div className="p-5 rounded-2xl bg-zinc-900/60 border border-white/[0.06] italic text-sm sm:text-base text-zinc-200">
                  &ldquo;{caseStudy.testimonialQuote}&rdquo;
                  {caseStudy.testimonialAuthor && (
                    <span className="block not-italic text-xs text-rose-400 font-mono mt-2 font-medium">
                      &mdash; {caseStudy.testimonialAuthor}
                    </span>
                  )}
                </div>
              )}

              {isRepresentative && (
                <p className="text-xs text-zinc-400 font-mono italic leading-relaxed pt-3 border-t border-white/[0.06]">
                  * Anonymized reference architecture based on multi-region enterprise workstation deployments. Operational outcomes reflect audited delivery baselines under signed enterprise SLAs.
                </p>
              )}
            </div>

            {/* Right 5 cols: Measurable Outcomes */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-black/40 p-8 rounded-2xl border border-white/[0.06]">
              <div className="space-y-6">
                <h4 className="text-base font-mono uppercase tracking-wider text-white font-semibold">
                  Measurable Operational Outcomes
                </h4>

                <div className="space-y-6">
                  {caseStudy.outcomes.map((out, idx) => (
                    <div key={idx} className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center shrink-0">
                        <CheckCircle className="w-5 h-5 text-rose-500" />
                      </div>
                      <div>
                        <p className="text-2xl sm:text-3xl font-light text-white font-mono leading-none">
                          {out.stat}
                        </p>
                        <p className="text-xs sm:text-sm text-zinc-400 mt-1 font-normal">
                          {out.label}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.06]">
                <Link
                  href="/case-studies"
                  className="text-xs sm:text-sm font-semibold text-rose-400 hover:text-white flex items-center gap-2 transition-colors"
                >
                  <span>Explore all enterprise case studies</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceCaseStudy;
