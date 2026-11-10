import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { companyData } from "@/data/companyData";
import { ShieldAlert, Clock, CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Service Level Agreements (SLAs) | Devopstrio Managed Services",
  description:
    "Explore Devopstrio's contractual Service Level Agreements (SLAs). Contractually backed response times (<15 min P1), 99.99% platform availability, and service credit guarantees.",
  alternates: {
    canonical: "/service-level-agreements",
  },
};

export default function SLAPage() {
  return (
    <div className="bg-[#09090b] min-h-screen py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-red">
            Accountability & Reliability
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Service Level Agreements (SLAs)
          </h1>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            At Devopstrio, we do not hide behind vague promises. Our operational commitments are backed by explicit contractual metrics and financial service credits.
          </p>
        </div>

        {/* Priority Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {companyData.slas.map((sla, idx) => (
            <div
              key={idx}
              className={`p-8 rounded-2xl bg-card border space-y-6 ${
                idx === 0 ? "border-brand-red/50 shadow-red-glow/20" : "border-border-subtle"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                  idx === 0 ? "bg-brand-red text-white" : "bg-card-surface text-text-secondary border border-border-subtle"
                }`}>
                  {sla.priority}
                </span>
                <span className="text-xs text-text-muted">{sla.coverage}</span>
              </div>

              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                {sla.description}
              </p>

              <div className="p-4 rounded-xl bg-card-surface border border-border-subtle/80 grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[11px] text-text-muted block">Target Response Time:</span>
                  <strong className={`text-base font-bold ${idx === 0 ? "text-brand-red" : "text-white"}`}>
                    {sla.targetResponse}
                  </strong>
                </div>
                <div>
                  <span className="text-[11px] text-text-muted block">Target Resolution Time:</span>
                  <strong className="text-base font-bold text-white">
                    {sla.targetResolution}
                  </strong>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 99.99% Availability & Financial Credits */}
        <div className="p-8 sm:p-10 rounded-2xl bg-[#0f0f14] border border-border-subtle space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/30 flex items-center justify-center text-brand-red">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-red">
                Contractual Guarantee
              </span>
              <h2 className="text-2xl font-bold text-white">
                99.99% Infrastructure Availability Target
              </h2>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
            For critical production systems covered under our Enterprise SRE and Managed Cloud tiers, Devopstrio commits to an uptime availability target of 99.99% across any calendar month (excluding scheduled maintenance communicated at least 5 business days in advance).
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-card border border-border-subtle text-center">
              <p className="text-2xl font-black text-white">&lt; 99.9% Uptime</p>
              <p className="text-xs text-text-muted mt-1">10% Monthly Fee Credit</p>
            </div>
            <div className="p-4 rounded-xl bg-card border border-border-subtle text-center">
              <p className="text-2xl font-black text-white">&lt; 99.5% Uptime</p>
              <p className="text-xs text-text-muted mt-1">25% Monthly Fee Credit</p>
            </div>
            <div className="p-4 rounded-xl bg-card border border-border-subtle text-center">
              <p className="text-2xl font-black text-brand-red">&lt; 99.0% Uptime</p>
              <p className="text-xs text-text-muted mt-1">50% Monthly Fee Credit</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center pt-8">
          <Link
            href="/request-consultation"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold shadow-red-glow transition-all"
          >
            Discuss Custom SLA Requirements with an Architect
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
