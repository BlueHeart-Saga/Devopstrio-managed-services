"use client";

import React from "react";
import { CheckCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

export interface CaseStudyData {
  type?: "verified" | "representative";
  title?: string;
  industry: string;
  clientProfile: React.ReactNode;
  challenge: React.ReactNode;
  solution: React.ReactNode;
  outcomes: {
    stat: string;
    label: string;
  }[];
  testimonialQuote?: string;
  testimonialAuthor?: string;
  authorizationVerified?: boolean;
  solutionHeading?: string;
}

export interface ServiceCaseStudyProps {
  caseStudy: CaseStudyData;
}

export const ServiceCaseStudy: React.FC<ServiceCaseStudyProps> = ({ caseStudy }) => {
  const isRepresentative = caseStudy.type === "representative";

  return (
    <section className="pt-8 sm:pt-10 pb-12 sm:pb-16 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        <div className="p-8 sm:p-12 rounded-3xl glass-card relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

          {/* Both columns stretch to the same height on desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch relative z-10">
            {/* Left 7 cols: Challenge & Solution */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="space-y-3">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-light text-white tracking-wide leading-tight">
                  {caseStudy.title || "Eliminating IT Friction & Standardizing Global Workplace Operations"}
                </h3>
                {/* "Representative … (X)" → "X": the * footnote below already marks representative scenarios */}
                <p className="text-[15px] sm:text-base text-zinc-400">
                  {typeof caseStudy.clientProfile === "string"
                    ? caseStudy.clientProfile.replace(/^Representative[^(]*\((.*)\)\s*$/i, "$1")
                    : caseStudy.clientProfile}
                </p>
              </div>

              {/* Text clamped to a balanced length; full text stays in the DOM for search engines */}
              <div className="space-y-5">
                <div>
                  <h4 className="text-base font-medium text-rose-400 mb-1.5">The Challenge</h4>
                  <p className="text-[15px] sm:text-base text-zinc-300 leading-relaxed line-clamp-4">{caseStudy.challenge}</p>
                </div>

                <div>
                  <h4 className="text-base font-medium text-rose-400 mb-1.5">{caseStudy.solutionHeading || "The Devopstrio Approach"}</h4>
                  <p className="text-[15px] sm:text-base text-zinc-300 leading-relaxed line-clamp-4">{caseStudy.solution}</p>
                </div>
              </div>

              {caseStudy.authorizationVerified && caseStudy.testimonialQuote && (
                <div className="p-5 rounded-2xl bg-white/[0.04] italic text-sm sm:text-base text-zinc-200">
                  &ldquo;{caseStudy.testimonialQuote}&rdquo;
                  {caseStudy.testimonialAuthor && (
                    <span className="block not-italic text-xs text-rose-400 font-mono mt-2 font-medium">
                      &mdash; {caseStudy.testimonialAuthor}
                    </span>
                  )}
                </div>
              )}

              {isRepresentative && (
                <p className="mt-auto pt-4 border-t border-white/[0.06] text-sm sm:text-[15px] text-zinc-400 leading-relaxed">
                  * Anonymised reference architecture based on multi-region enterprise workstation deployments. Outcomes
                  reflect audited delivery baselines under signed enterprise SLAs.
                </p>
              )}
            </div>

            {/* Right 5 cols: Measurable Outcomes (fills the same height as the left column) */}
            <div className="lg:col-span-5 h-full flex flex-col gap-8 bg-black/30 p-8 rounded-2xl">
              <div className="flex-1 flex flex-col gap-6">
                <h4 className="text-lg font-medium text-white">Measurable Operational Outcomes</h4>

                <div className="flex-1 flex flex-col justify-around gap-6">
                  {caseStudy.outcomes.map((out, idx) => (
                    <div key={idx} className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center shrink-0">
                        <CheckCircle className="w-5 h-5 text-rose-500" />
                      </div>
                      <div>
                        <p className="text-2xl sm:text-3xl font-light text-white font-mono leading-none">
                          {out.stat}
                        </p>
                        <p className="text-sm sm:text-[15px] text-zinc-400 mt-1.5 font-normal">{out.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.06]">
                <Link
                  href="/case-studies"
                  className="text-sm sm:text-[15px] font-semibold text-rose-400 hover:text-white flex items-center gap-2 transition-colors"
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
