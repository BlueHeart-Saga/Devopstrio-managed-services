import React from "react";
import Link from "next/link";
import { caseStudiesData } from "@/data/caseStudiesData";
import { ArrowRight, Quote } from "lucide-react";

export const CaseStudiesSection: React.FC = () => {
  return (
    <section className="py-20 bg-[#0c0c10] border-t border-border-subtle relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red">
              Demonstrated ROI & Operational Results
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 tracking-tight">
              Enterprise Case Studies & Verified Metrics
            </h2>
            <p className="text-sm text-text-secondary mt-2 max-w-xl">
              Discover how our proactive managed services, cloud optimization, and SRE operations deliver measurable business outcomes.
            </p>
          </div>

          <Link
            href="/case-studies"
            className="self-start lg:self-auto text-xs font-bold text-white hover:text-brand-red flex items-center gap-1.5 transition-colors"
          >
            View All Case Studies
            <ArrowRight className="w-4 h-4 text-brand-red" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {caseStudiesData.map((cs) => (
            <div
              key={cs.id}
              className="p-8 rounded-2xl bg-card border border-border-subtle hover:border-brand-red/50 transition-all flex flex-col justify-between glow-hover group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-brand-red/10 border border-brand-red/25 text-brand-red">
                    {cs.clientIndustry}
                  </span>
                  <span className="text-[11px] text-text-muted">{cs.companySize}</span>
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-brand-red transition-colors mb-3">
                  {cs.title}
                </h3>

                <p className="text-xs text-text-secondary leading-relaxed mb-6">
                  {cs.challenge}
                </p>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-card-surface/70 border border-border-subtle mb-6">
                  {cs.results.map((res, i) => (
                    <div key={i}>
                      <p className="text-xl font-black text-white">{res.metric}</p>
                      <p className="text-[10px] text-text-muted mt-0.5">{res.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {cs.quote && (
                <div className="pt-4 border-t border-border-subtle/70">
                  <p className="text-xs text-text-secondary italic leading-relaxed mb-2">
                    &quot;{cs.quote.text}&quot;
                  </p>
                  <p className="text-[11px] font-bold text-white">
                    — {cs.quote.author}, <span className="text-text-muted font-normal">{cs.quote.role}</span>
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
