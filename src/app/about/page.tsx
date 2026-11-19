import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { companyData } from "@/data/companyData";
import { 
  MapPin, 
  ShieldCheck, 
  Cpu, 
  Clock, 
  ExternalLink 
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Devopstrio | Global Technology Operations & Managed Services",
  description:
    "Learn about Devopstrio, a premier principal-led Managed Services Provider headquartered in London with 24/7 operations centers in the UK, USA, and India.",
  alternates: {
    canonical: "/about",
  },
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function AboutPage() {
  return (
    <div className="bg-black min-h-screen py-16 md:py-24 text-white font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Hero */}
        <div className="text-center max-w-4xl mx-auto space-y-5">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light text-white tracking-wide leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            Technology Managed. <br />
            <span className="font-normal text-rose-500">
              Business Empowered.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed font-normal max-w-3xl mx-auto">
            Headquartered at 128 City Road in London, Devopstrio is a principal-led global Managed Services Provider (MSP) and cloud engineering firm. We bridge the gap between traditional IT helpdesks and elite cloud architecture consultancies.
          </p>
        </div>

        {/* Global Presence */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-light text-white tracking-wide">
              Global Operations <span className="font-normal text-rose-500">Centers</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 mt-2 font-normal">
              Our follow-the-sun operational footprint guarantees round-the-clock proactive monitoring and sub-15 minute emergency incident triage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {companyData.offices.map((office, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-zinc-950/70 border border-white/[0.08] hover:border-zinc-700/80 hover:bg-zinc-900/60 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-base font-light text-white group-hover:text-rose-400 transition-colors flex items-center gap-1.5 tracking-wide">
                      <MapPin className="w-4 h-4 text-rose-500" />
                      {office.city}
                    </span>
                    {office.isHeadquarters && (
                      <span className="text-xs px-2 py-0.5 rounded font-medium bg-rose-500/15 text-rose-400 border border-rose-500/30">
                        HQ
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-semibold text-rose-500 mb-2 uppercase tracking-wider">{office.role}</p>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-4 whitespace-pre-line font-normal">
                    {office.address}
                  </p>
                </div>

                <a
                  href={office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-zinc-400 hover:text-white flex items-center gap-1 transition-colors"
                >
                  View Location <ExternalLink className="w-3.5 h-3.5 text-rose-500" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Core Principles */}
        <div className="p-8 sm:p-12 rounded-2xl bg-zinc-950/70 border border-white/[0.08] space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-light text-white tracking-wide">
              Three Guiding <span className="font-normal text-rose-500">Commitments</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-lg sm:text-xl font-light text-white tracking-wide">1. Principal Leadership</h3>
              <p className="text-sm text-zinc-400 leading-relaxed font-normal">
                We do not outsource our talent or employ gatekeeper junior triage scripts. Every client engagement is steered by senior cloud architects and certified DevOps engineers.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg sm:text-xl font-light text-white tracking-wide">2. Client Sovereignty</h3>
              <p className="text-sm text-zinc-400 leading-relaxed font-normal">
                Zero proprietary lock-in. You retain 100% root ownership of your cloud subscriptions, code repositories, and systems. We connect through open, standard tools.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-lg sm:text-xl font-light text-white tracking-wide">3. Guaranteed SLAs</h3>
              <p className="text-sm text-zinc-400 leading-relaxed font-normal">
                We stand behind our commitments. Under 15-minute response times for critical production outages, financial credits, and transparent monthly performance reporting.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center space-y-4">
          <h3 className="text-2xl sm:text-3xl font-light text-white tracking-wide">
            Ready to Partner with <span className="font-normal text-rose-500">Devopstrio?</span>
          </h3>
          <p className="text-base text-zinc-400 max-w-md mx-auto font-normal">
            Contact our London head office or schedule a consultation with our technology architects today.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/request-consultation"
              className="px-8 py-3.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-semibold shadow-[0_0_20px_rgba(225,29,72,0.35)] transition-all"
            >
              Schedule Consultation
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-white text-xs sm:text-sm font-medium border border-white/10 transition-all"
            >
              Contact Global Offices
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
