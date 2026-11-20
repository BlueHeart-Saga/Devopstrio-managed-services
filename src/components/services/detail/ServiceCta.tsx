"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Clock, FileCheck } from "lucide-react";

export interface ServiceCtaProps {
  serviceTitle: string;
  finalCta?: {
    heading?: string;
    description?: string;
    primaryLabel?: string;
    primaryHref?: string;
    secondaryLabel?: string;
    secondaryHref?: string;
  };
}

export const ServiceCta: React.FC<ServiceCtaProps> = ({ serviceTitle, finalCta }) => {
  const heading = finalCta?.heading || `Ready to Modernize Your Workplace with ${serviceTitle}?`;
  const description =
    finalCta?.description ||
    "Schedule an obligation-free 30-minute architecture review with our London-based principal engineers or request a comprehensive IT fleet audit.";
  const primaryLabel = finalCta?.primaryLabel || "Request Free IT Assessment";
  const primaryHref = finalCta?.primaryHref || "/request-it-assessment";
  const secondaryLabel = finalCta?.secondaryLabel || "Schedule 30-Min Architecture Discovery";
  const secondaryHref = finalCta?.secondaryHref || "/request-consultation";

  return (
    <section className="py-24 sm:py-32 bg-black text-center relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
        <div className="inline-flex items-center gap-2 text-rose-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">
          <FileCheck className="w-4 h-4" />
          <span>Next Operational Step</span>
        </div>

        <h2 className="text-3xl sm:text-5xl md:text-6xl font-light text-white tracking-wide leading-tight">
          {finalCta?.heading ? (
            heading
          ) : (
            <>
              Ready to Modernize Your Workplace with{" "}
              <span className="font-normal text-rose-500">{serviceTitle}</span>?
            </>
          )}
        </h2>

        <p className="text-base sm:text-lg lg:text-xl text-zinc-300 max-w-2xl mx-auto leading-relaxed font-normal">
          {description}
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={primaryHref}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-sm sm:text-base font-semibold shadow-[0_0_25px_rgba(225,29,72,0.35)] transition-all flex items-center justify-center gap-2"
          >
            <span>{primaryLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href={secondaryHref}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-zinc-900/90 hover:bg-zinc-800 text-white text-sm sm:text-base font-medium border border-white/15 transition-all hover:border-white/30"
          >
            {secondaryLabel}
          </Link>
        </div>

        {/* Reassurance points */}
        <div className="pt-10 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm text-zinc-400 font-mono">
          <span className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-rose-500" /> &lt; 15-Minute P1 SLA Triage
          </span>
          <span className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-rose-500" /> 100% Client Sovereignty
          </span>
          <span className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-rose-500" /> ISO/IEC 27001-Aligned Practice
          </span>
        </div>
      </div>
    </section>
  );
};

export default ServiceCta;
