import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { caseStudiesData } from "@/data/caseStudiesData";
import { ArrowRight, CheckCircle2, TrendingUp, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Case Studies & Proven ROI Metrics | Devopstrio Managed Services",
  description:
    "Explore how Devopstrio helps global enterprises, fintechs, and healthcare organizations achieve 99.995% uptime, reduce cloud spend by 38%, and pass Cyber Essentials Plus.",
  alternates: {
    canonical: "/case-studies",
  },
};

export default function CaseStudiesPage() {
  return (
    <div className="bg-[#09090b] min-h-screen py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-red">
            Verified Customer Outcomes
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Client Success Stories & Case Studies
          </h1>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            Real-world challenges solved with disciplined cloud engineering, proactive managed IT, and 24/7 SRE operations.
          </p>
        </div>

        {/* Case Studies Detailed Cards */}
        <div className="space-y-12">
          {caseStudiesData.map((cs) => (
            <div
              key={cs.id}
              className="p-8 sm:p-10 rounded-2xl bg-card border border-border-subtle hover:border-brand-red/40 transition-all glow-hover space-y-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border-subtle">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-brand-red/10 border border-brand-red/25 text-brand-red">
                      {cs.clientIndustry}
                    </span>
                    <span className="text-xs text-text-muted">
                      {cs.companySize}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">
                    {cs.title}
                  </h2>
                </div>

                <Link
                  href="/request-consultation"
                  className="self-start sm:self-auto px-5 py-2.5 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold transition-all shadow-red-glow shrink-0"
                >
                  Request Similar Results
                </Link>
              </div>

              {/* Two Column Problem vs Solution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs sm:text-sm">
                <div className="p-6 rounded-xl bg-[#140b0d] border border-brand-red/20 space-y-2">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider text-brand-red">
                    The Challenge
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    {cs.challenge}
                  </p>
                </div>

                <div className="p-6 rounded-xl bg-card-surface border border-border-subtle space-y-2">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider text-white">
                    The Devopstrio Solution
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    {cs.solution}
                  </p>
                </div>
              </div>

              {/* Verified Metrics Strip */}
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-text-muted block mb-3">
                  Verified Operational Results:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {cs.results.map((res, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-card-surface border border-border-subtle text-center"
                    >
                      <p className="text-2xl sm:text-3xl font-extrabold text-brand-red">
                        {res.metric}
                      </p>
                      <p className="text-[11px] text-text-muted mt-1">
                        {res.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Testimonial Quote */}
              {cs.quote && (
                <div className="p-6 rounded-xl bg-card-surface/50 border-l-2 border-brand-red space-y-2">
                  <p className="text-xs sm:text-sm text-text-secondary italic leading-relaxed">
                    &quot;{cs.quote.text}&quot;
                  </p>
                  <p className="text-xs font-bold text-white">
                    — {cs.quote.author},{" "}
                    <span className="text-text-muted font-normal">
                      {cs.quote.role}
                    </span>
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center pt-8">
          <Link
            href="/request-consultation"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold shadow-red-glow transition-all"
          >
            Schedule Consultation with Our Architects
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
