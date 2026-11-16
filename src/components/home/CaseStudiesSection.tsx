import React from "react";
import Link from "next/link";
import { caseStudiesData } from "@/data/caseStudiesData";
import { ArrowRight, Quote } from "lucide-react";

export const CaseStudiesSection: React.FC = () => {
  return (
    <section className="py-20 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div className="max-w-3xl">
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-light text-white tracking-wide leading-[1.25] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
              Enterprise Case Studies & Verified Metrics
            </h2>
            <p className="text-base sm:text-lg text-zinc-400 mt-4 leading-relaxed font-normal">
              How our proactive managed services, cloud optimization, and SRE operations deliver measurable business outcomes.
            </p>
          </div>

          <Link
            href="/case-studies"
            className="self-start lg:self-auto text-sm sm:text-base font-semibold text-white hover:text-brand-red flex items-center gap-1.5 transition-colors"
          >
            View All Case Studies
            <ArrowRight className="w-4 h-4 text-brand-red" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {caseStudiesData.map((cs) => (
            <div
              key={cs.id}
              className="p-8 rounded-2xl bg-zinc-900/40 hover:bg-zinc-900/70 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs sm:text-sm font-semibold px-2.5 py-0.5 rounded bg-brand-red/15 text-brand-red">
                    {cs.clientIndustry}
                  </span>
                  <span className="text-xs sm:text-sm text-zinc-400 font-normal">{cs.companySize}</span>
                </div>

                <h3 className="text-xl font-medium text-white group-hover:text-brand-red transition-colors mb-3">
                  {cs.title}
                </h3>

                <p className="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed mb-6">
                  {cs.challenge}
                </p>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-zinc-800/40 mb-6">
                  {cs.results.map((res, i) => (
                    <div key={i}>
                      <p className="text-2xl font-bold text-white">{res.metric}</p>
                      <p className="text-xs sm:text-sm text-zinc-400 mt-0.5 font-normal">{res.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {cs.quote && (
                <div className="pt-4 border-t border-zinc-850">
                  <p className="text-sm sm:text-base text-zinc-300 italic leading-relaxed mb-2 font-normal">
                    &quot;{cs.quote.text}&quot;
                  </p>
                  <p className="text-xs sm:text-sm font-normal text-white">
                    — {cs.quote.author}, <span className="text-zinc-400 font-normal">{cs.quote.role}</span>
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
