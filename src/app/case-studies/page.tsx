import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { caseStudiesData } from "@/data/caseStudiesData";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { RepresentativeCTA } from "@/components/ui/RepresentativeCTA";

export const metadata: Metadata = buildMetadata({
  title: "Client Case Studies & Proven ROI Metrics | Devopstrio",
  description:
    "Discover how Devopstrio helps enterprises, fintechs, and healthcare firms achieve 99.99% uptime, reduce cloud bills by 20–40%, and pass Cyber Essentials Plus.",
  path: "/case-studies",
  section: "Case Studies",
  keywords: ["managed IT case studies", "cloud migration case study", "MSP client results", "cloud cost reduction case study", "Cyber Essentials Plus success"],
});

export default function CaseStudiesPage() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 relative z-10">
        <Breadcrumbs currentPath="/case-studies" items={[{ name: "Case Studies" }]} />
      </div>
    <div className="bg-black min-h-screen py-16 md:py-24 text-white font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light text-white tracking-wide leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            Client Success Stories & <span className="font-normal text-rose-500">Case Studies</span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed font-normal">
            Real-world challenges solved with disciplined cloud engineering, proactive managed IT, and 24/7 SRE operations.
          </p>
        </div>

        {/* Case Studies Detailed Cards */}
        <div className="space-y-12">
          {caseStudiesData.map((cs) => (
            <div
              key={cs.id}
              className="p-8 sm:p-10 rounded-2xl bg-zinc-950/70 border border-white/[0.08] hover:border-zinc-700/80 transition-all space-y-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.06]">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 uppercase tracking-wider">
                      {cs.clientIndustry}
                    </span>
                    <span className="text-xs font-medium text-zinc-400 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.06]">
                      {cs.companySize}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-light text-white tracking-wide">
                    {cs.title}
                  </h2>
                </div>

                <Link
                  href="/request-consultation"
                  className="self-start sm:self-auto px-5 py-2.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-semibold shadow-[0_0_20px_rgba(225,29,72,0.35)] transition-all shrink-0"
                >
                  Request Similar Results
                </Link>
              </div>

              {/* Two Column Problem vs Solution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div className="p-6 rounded-xl bg-zinc-900/60 border border-white/[0.06] space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-rose-400">
                    The Challenge
                  </h3>
                  <p className="text-zinc-400 leading-relaxed font-normal">
                    {cs.challenge}
                  </p>
                </div>

                <div className="p-6 rounded-xl bg-zinc-900/60 border border-white/[0.06] space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                    The Devopstrio Solution
                  </h3>
                  <p className="text-zinc-400 leading-relaxed font-normal">
                    {cs.solution}
                  </p>
                </div>
              </div>

              {/* Verified Metrics Strip */}
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-rose-400 block mb-3">
                  Verified Operational Results:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {cs.results.map((res, i) => (
                    <div
                      key={i}
                      className="p-5 rounded-xl bg-zinc-900/80 border border-white/[0.06] text-center"
                    >
                      <p className="text-2xl sm:text-3xl font-light text-rose-500 tracking-tight leading-none mb-1">
                        {res.metric}
                      </p>
                      <p className="text-xs font-normal text-zinc-400 mt-1">
                        {res.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Testimonial Quote */}
              {cs.quote && (
                <div className="p-6 rounded-xl bg-zinc-900/50 border-l-2 border-rose-500 space-y-2">
                  <p className="text-sm text-zinc-300 italic leading-relaxed font-normal">
                    &quot;{cs.quote.text}&quot;
                  </p>
                  <p className="text-xs font-semibold text-white tracking-wide">
                    — {cs.quote.author},{" "}
                    <span className="text-zinc-400 font-normal">
                      {cs.quote.role}
                    </span>
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <RepresentativeCTA
        title="Achieve Proven Operational"
        highlightText="Uptime & Cloud ROI."
        description="Join global enterprises achieving 99.99% uptime, 20–40% cloud cost reductions, and zero-day compliance with Devopstrio managed IT services."
        primaryButtonText="Schedule Architecture Review"
        primaryButtonLink="/request-consultation"
        secondaryButtonText="Explore Pricing Models"
        secondaryButtonLink="/pricing"
      />
    </div>
    </>
  );
}
