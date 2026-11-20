"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight, ShieldCheck, Clock, Globe, ArrowRight, ShieldAlert } from "lucide-react";
import { ServiceHeroBackground } from "../ServiceHeroBackground";
import { ServiceClaim } from "@/types";

export interface ServiceHeroProps {
  slug: string;
  categoryName: string;
  categoryHref: string;
  title: string;
  headline: string;
  subheadline: string;
  badge?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  heroCtas?: {
    primary: { label: string; href: string };
    secondary: { label: string; href: string };
  };
  claims?: ServiceClaim[];
}

export const ServiceHero: React.FC<ServiceHeroProps> = ({
  slug,
  categoryName,
  categoryHref,
  title,
  headline,
  subheadline,
  badge = "Enterprise Managed Service",
  primaryCta,
  secondaryCta,
  heroCtas,
  claims,
}) => {
  const effectivePrimaryCta =
    heroCtas?.primary || primaryCta || { label: "Request Free IT Assessment", href: "/request-it-assessment" };
  const effectiveSecondaryCta =
    heroCtas?.secondary || secondaryCta || { label: "Talk to Our Senior Engineers", href: "/request-consultation" };
  // Only display approved claims in accordance with content governance
  const approvedClaims = claims ? claims.filter((c) => c.approved) : [
    {
      value: "< 15 Minutes",
      label: "Contractual P1 Triage Target",
      classification: "contractual" as const,
      approved: true,
    },
    {
      value: "99.99%",
      label: "Platform SLA Availability",
      classification: "contractual" as const,
      approved: true,
    },
    {
      value: "24/7/365",
      label: "Follow-The-Sun Coverage",
      classification: "operational" as const,
      approved: true,
    },
    {
      value: "ISO/IEC 27001",
      label: "Aligned Practice Baseline",
      classification: "operational" as const,
      approved: true,
    },
  ];

  const getClaimIcon = (idx: number, classification: string) => {
    if (classification === "contractual") return <Clock className="w-5 h-5 text-rose-500 shrink-0" />;
    if (idx === 2) return <Globe className="w-5 h-5 text-rose-500 shrink-0" />;
    return <ShieldCheck className="w-5 h-5 text-rose-500 shrink-0" />;
  };

  return (
    <section className="relative min-h-[580px] sm:min-h-[640px] flex items-center justify-center bg-black overflow-hidden border-b border-white/[0.08] pt-12 pb-20">
      {/* Dynamic Background with LightTunnel WebGL */}
      <ServiceHeroBackground slug={slug} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full space-y-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumbs" className="flex items-center gap-2 text-xs sm:text-sm text-zinc-400 font-mono flex-wrap">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
          <Link href="/managed-services" className="hover:text-white transition-colors">Managed Services</Link>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
          <Link href={categoryHref} className="hover:text-white transition-colors">{categoryName}</Link>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
          <span className="text-zinc-200 font-medium truncate">{title}</span>
        </nav>

        {/* Hero Content */}
        <div className="max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-400 text-xs sm:text-sm font-semibold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            <span>{badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white tracking-wide leading-[1.12]">
            {headline}
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-zinc-300 font-normal leading-relaxed max-w-3xl">
            {subheadline}
          </p>

          {/* Primary Action Buttons */}
          <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <Link
              href={effectivePrimaryCta.href}
              className="px-8 py-4 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-sm sm:text-base font-semibold shadow-[0_0_25px_rgba(225,29,72,0.35)] transition-all flex items-center justify-center gap-2 text-center"
            >
              <span>{effectivePrimaryCta.label}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={effectiveSecondaryCta.href}
              className="px-8 py-4 rounded-full bg-zinc-900/90 hover:bg-zinc-800 text-white text-sm sm:text-base font-medium border border-white/15 transition-all text-center hover:border-white/30"
            >
              {effectiveSecondaryCta.label}
            </Link>
          </div>
        </div>

        {/* Verified Claim & Operational Guarantees Strip (Only render if approved claims exist) */}
        {approvedClaims.length > 0 && (
          <div className="pt-8 border-t border-white/[0.08] grid grid-cols-2 md:grid-cols-4 gap-6">
            {approvedClaims.slice(0, 4).map((claim, idx) => (
              <div key={idx} className="flex items-start gap-3">
                {getClaimIcon(idx, claim.classification)}
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm sm:text-base font-medium text-white">{claim.value}</p>
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.5 rounded border uppercase ${
                        claim.classification === "contractual"
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/25"
                          : "bg-blue-500/10 text-blue-400 border-blue-500/25"
                      }`}
                    >
                      {claim.classification === "contractual" ? "Contract SLA" : "Baseline"}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-0.5 leading-snug">{claim.label}</p>
                  {claim.disclaimer && (
                    <p className="text-[10px] text-zinc-500 italic mt-0.5">{claim.disclaimer}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ServiceHero;
