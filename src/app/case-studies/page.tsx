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
    <div className="bg-black min-h-screen py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Client Success Stories & Case Studies
          </h1>
          <p className="text-base text-zinc-300 leading-relaxed">
            Real-world challenges solved with disciplined cloud engineering, proactive managed IT, and 24/7 SRE operations.
          </p>
        </div>

        {/* Case Studies Detailed Cards */}
        <div className="space-y-12">
          {caseStudiesData.map((cs) => (
            <div
              key={cs.id}
              className="p-8 sm:p-10 rounded-2xl bg-zinc-900/40 hover:bg-zinc-900/70 transition-all space-y-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800/50">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-brand-red/10 text-brand-red">
                      {cs.clientIndustry}
                    </span>
                    <span className="text-xs font-medium text-zinc-300">
                      {cs.companySize}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">
                    {cs.title}
                  </h2>
                </div>

                <Link
                  href="/request-consultation"
                  className="self-start sm:self-auto px-5 py-2.5 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-sm font-semibold transition-all shrink-0"
                >
                  Request Similar Results
                </Link>
              </div>

              {/* Two Column Problem vs Solution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div className="p-6 rounded-xl bg-zinc-900/70 space-y-2">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-red">
                    The Challenge
                  </h3>
                  <p className="text-zinc-300 leading-relaxed font-semibold">
                    {cs.challenge}
                  </p>
                </div>

                <div className="p-6 rounded-xl bg-zinc-900/70 space-y-2">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                    The Devopstrio Solution
                  </h3>
                  <p className="text-zinc-300 leading-relaxed font-semibold">
                    {cs.solution}
                  </p>
                </div>
              </div>

              {/* Verified Metrics Strip */}
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-300 block mb-3">
                  Verified Operational Results:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {cs.results.map((res, i) => (
                    <div
                      key={i}
                      className="p-5 rounded-xl bg-zinc-900/80 text-center"
                    >
                      <p className="text-2xl sm:text-3xl font-bold text-brand-red">
                        {res.metric}
                      </p>
                      <p className="text-xs font-semibold text-zinc-300 mt-1">
                        {res.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Testimonial Quote */}
              {cs.quote && (
                <div className="p-6 rounded-xl bg-zinc-900/60 border-l-2 border-brand-red space-y-2">
                  <p className="text-sm text-zinc-300 italic leading-relaxed font-semibold">
                    &quot;{cs.quote.text}&quot;
                  </p>
                  <p className="text-sm font-semibold text-white">
                    — {cs.quote.author},{" "}
                    <span className="text-zinc-300 font-semibold">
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
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-base font-semibold transition-all"
          >
            Schedule Consultation with Our Architects
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
