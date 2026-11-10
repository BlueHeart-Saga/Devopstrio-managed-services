import React from "react";
import Link from "next/link";
import { 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Clock, 
  Server, 
  CheckCircle2, 
  SlidersHorizontal,
  ChevronRight
} from "lucide-react";
import { companyData } from "@/data/companyData";

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-32 bg-radial-mesh">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      {/* Decorative Radial Red Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-red/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto space-y-6">
          {/* Top Pill / Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card border border-border-subtle shadow-sm">
            <span className="w-2 h-2 rounded-full bg-brand-red animate-pulse" />
            <span className="text-xs font-semibold text-text-secondary">
              Global Managed Services Provider (MSP)
            </span>
            <span className="text-border-subtle">|</span>
            <span className="text-xs font-medium text-brand-red flex items-center gap-1">
              UK • USA • India 24/7 SRE Pods
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1]">
            We Manage Your Technology.{" "}
            <span className="bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
              You Focus on Growth.
            </span>
          </h1>

          {/* Supporting Copy */}
          <p className="text-base sm:text-lg md:text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed font-normal">
            From workplace IT support and multi-cloud operations (AWS, Azure, GCP) to DevOps automation, 
            24/7 cybersecurity SOC, and business continuity, Devopstrio delivers proactive managed services 
            and expert technical support designed for ambitious SMEs and global enterprises.
          </p>

          {/* CTAs */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/managed-services"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white font-bold text-sm shadow-red-glow hover:shadow-red-glow-lg transition-all duration-200 flex items-center justify-center gap-2 group"
            >
              Explore Managed Services
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/request-consultation"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-card hover:bg-card-surface border border-border-subtle hover:border-border-strong text-white font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2"
            >
              Talk to an Expert
              <ChevronRight className="w-4 h-4 text-text-muted" />
            </Link>

            <Link
              href="/service-finder"
              className="w-full sm:w-auto px-6 py-4 rounded-xl bg-transparent hover:bg-card/50 text-text-secondary hover:text-white font-medium text-sm transition-all duration-200 flex items-center justify-center gap-2"
            >
              <SlidersHorizontal className="w-4 h-4 text-brand-red" />
              Service Finder
            </Link>
          </div>

          {/* Trust Guarantees */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-text-muted">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-brand-red" />
              No Long-Term Lock-in
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-brand-red" />
              Full Cloud Tenant Ownership
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-brand-red" />
              Contractually Guaranteed SLAs
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-brand-red" />
              Cyber Essentials Certified
            </span>
          </div>
        </div>

        {/* Stats Metrics Card Strip */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {companyData.stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#111114]/90 border border-border-subtle hover:border-brand-red/40 transition-all text-center glow-hover"
            >
              <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-1">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm font-medium text-text-secondary">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
