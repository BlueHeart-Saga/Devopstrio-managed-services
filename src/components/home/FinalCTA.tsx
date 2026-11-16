import React from "react";
import Link from "next/link";
import { ArrowRight, PhoneCall, ShieldCheck, Mail } from "lucide-react";
import { companyData } from "@/data/companyData";

export const FinalCTA: React.FC = () => {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Red Ambient Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-brand-red/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white tracking-wide leading-[1.25] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
          Let&apos;s Make Your Technology Work Better.
        </h2>

        <p className="text-base sm:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed font-normal">
          Book a strategy consultation with our senior architects or request a zero-obligation technical health audit today.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/request-consultation"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white font-semibold text-base shadow-red-glow hover:shadow-red-glow-lg transition-all duration-200 flex items-center justify-center gap-2 group"
          >
            Schedule a Consultation
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>

          <Link
            href="/request-it-assessment"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-semibold text-base transition-all duration-200 flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4 text-brand-red" />
            Request Free IT Assessment
          </Link>
        </div>

        {/* Direct Contact Links */}
        <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-sm sm:text-base font-semibold text-zinc-300 max-w-lg mx-auto">
          <a
            href={`tel:${companyData.phone}`}
            className="flex items-center gap-2 hover:text-white transition-colors"
          >
            <PhoneCall className="w-4 h-4 text-brand-red" />
            <span>Call Direct: <strong>{companyData.phoneDisplay}</strong></span>
          </a>
          <span>•</span>
          <a
            href={`mailto:${companyData.email}`}
            className="flex items-center gap-2 hover:text-white transition-colors"
          >
            <Mail className="w-4 h-4 text-brand-red" />
            <span>Email: <strong>{companyData.email}</strong></span>
          </a>
        </div>
      </div>
    </section>
  );
};
