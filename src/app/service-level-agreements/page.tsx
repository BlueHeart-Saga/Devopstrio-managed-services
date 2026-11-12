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
    <div className="bg-black min-h-screen py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Service Level Agreements (SLAs)
          </h1>
          <p className="text-base text-zinc-300 leading-relaxed">
            At Devopstrio, we do not hide behind vague promises. Our operational commitments are backed by explicit contractual metrics and financial service credits.
          </p>
        </div>

        {/* Priority Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {companyData.slas.map((sla, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl bg-zinc-900/40 hover:bg-zinc-900/70 transition-all space-y-6"
            >
              <div className="flex items-center justify-between">
                <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
                  idx === 0 ? "bg-brand-red text-white" : "bg-zinc-800 text-zinc-200"
                }`}>
                  {sla.priority}
                </span>
                <span className="text-sm font-semibold text-zinc-300">{sla.coverage}</span>
              </div>

              <p className="text-sm text-zinc-300 font-semibold leading-relaxed">
                {sla.description}
              </p>

              <div className="p-5 rounded-xl bg-zinc-900/60 grid grid-cols-2 gap-4">
                <div>
                  <span className="text-xs font-semibold text-zinc-300 block mb-1">Target Response Time:</span>
                  <strong className={`text-base font-bold ${idx === 0 ? "text-brand-red" : "text-white"}`}>
                    {sla.targetResponse}
                  </strong>
                </div>
                <div>
                  <span className="text-xs font-semibold text-zinc-300 block mb-1">Target Resolution Time:</span>
                  <strong className="text-base font-bold text-white">
                    {sla.targetResolution}
                  </strong>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 99.99% Availability & Financial Credits */}
        <div className="p-8 sm:p-10 rounded-2xl bg-zinc-900/40 space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-brand-red/10 flex items-center justify-center text-brand-red shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                99.99% Infrastructure Availability Target
              </h2>
            </div>
          </div>

          <p className="text-base text-zinc-300 font-semibold leading-relaxed">
            For critical production systems covered under our Enterprise SRE and Managed Cloud tiers, Devopstrio commits to an uptime availability target of 99.99% across any calendar month (excluding scheduled maintenance communicated at least 5 business days in advance).
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-5 rounded-xl bg-zinc-900/60 text-center">
              <p className="text-2xl font-bold text-white">&lt; 99.9% Uptime</p>
              <p className="text-sm font-semibold text-zinc-300 mt-1">10% Monthly Fee Credit</p>
            </div>
            <div className="p-5 rounded-xl bg-zinc-900/60 text-center">
              <p className="text-2xl font-bold text-white">&lt; 99.5% Uptime</p>
              <p className="text-sm font-semibold text-zinc-300 mt-1">25% Monthly Fee Credit</p>
            </div>
            <div className="p-5 rounded-xl bg-zinc-900/60 text-center">
              <p className="text-2xl font-bold text-brand-red">&lt; 99.0% Uptime</p>
              <p className="text-sm font-semibold text-zinc-300 mt-1">50% Monthly Fee Credit</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center pt-8">
          <Link
            href="/request-consultation"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-base font-semibold transition-all"
          >
            Discuss Custom SLA Requirements with an Architect
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
