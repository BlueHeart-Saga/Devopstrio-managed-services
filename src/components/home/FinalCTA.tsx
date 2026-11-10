import React from "react";
import Link from "next/link";
import { ArrowRight, PhoneCall, ShieldCheck, Mail } from "lucide-react";
import { companyData } from "@/data/companyData";

export const FinalCTA: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-[#09090b] via-[#140a0b] to-[#09090b] border-t border-border-subtle relative overflow-hidden">
      {/* Red Ambient Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-brand-red/15 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card border border-border-subtle shadow-sm">
          <span className="w-2 h-2 rounded-full bg-brand-red animate-pulse" />
          <span className="text-xs font-semibold text-white">
            Ready to Partner with Devopstrio?
          </span>
        </div>

        <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight">
          Let&apos;s Make Your Technology Work Better.
        </h2>

        <p className="text-base sm:text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
          Stop worrying about server crashes, slow helpdesks, and surprise cloud bills. Book a strategy consultation with our senior architects or request a zero-obligation technical health audit today.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/request-consultation"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white font-bold text-sm shadow-red-glow hover:shadow-red-glow-lg transition-all duration-200 flex items-center justify-center gap-2 group"
          >
            Schedule a Consultation
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>

          <Link
            href="/request-it-assessment"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-card hover:bg-card-surface border border-border-subtle hover:border-border-strong text-white font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4 text-brand-red" />
            Request Free IT Assessment
          </Link>
        </div>

        {/* Direct Contact Links */}
        <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-text-secondary border-t border-border-subtle/40 max-w-lg mx-auto">
          <a
            href={`tel:${companyData.phone}`}
            className="flex items-center gap-2 hover:text-white transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5 text-brand-red" />
            <span>Call Direct: <strong>{companyData.phoneDisplay}</strong></span>
          </a>
          <span>•</span>
          <a
            href={`mailto:${companyData.email}`}
            className="flex items-center gap-2 hover:text-white transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-brand-red" />
            <span>Email: <strong>{companyData.email}</strong></span>
          </a>
        </div>
      </div>
    </section>
  );
};
