import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { companyData } from "@/data/companyData";
import { 
  MapPin, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Clock, 
  Cpu, 
  Users, 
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

export default function AboutPage() {
  return (
    <div className="bg-[#09090b] min-h-screen py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Hero */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-red/10 border border-brand-red/30 text-brand-red text-xs font-semibold">
            About Devopstrio
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Technology Managed. <br />
            <span className="bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
              Business Empowered.
            </span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-text-secondary leading-relaxed">
            Headquartered at 128 City Road in London, Devopstrio is a principal-led global Managed Services Provider (MSP) and cloud engineering firm. We bridge the gap between traditional IT helpdesks and elite cloud architecture consultancies.
          </p>
        </div>

        {/* Global Presence */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red">
              Follow-the-Sun Infrastructure
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              Global Operations Centers
            </h2>
            <p className="text-xs sm:text-sm text-text-secondary mt-2">
              Our follow-the-sun operational footprint guarantees round-the-clock proactive monitoring and sub-15 minute emergency incident triage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {companyData.offices.map((office, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-card border border-border-subtle hover:border-brand-red/40 transition-colors group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-base font-bold text-white group-hover:text-brand-red transition-colors flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-brand-red" />
                      {office.city}
                    </span>
                    {office.isHeadquarters && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded font-semibold bg-brand-red/15 text-brand-red border border-brand-red/30">
                        HQ
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-semibold text-brand-red mb-2">{office.role}</p>
                  <p className="text-xs text-text-secondary leading-relaxed mb-4 whitespace-pre-line">
                    {office.address}
                  </p>
                </div>

                <a
                  href={office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-text-secondary hover:text-white flex items-center gap-1 transition-colors"
                >
                  View Location <ExternalLink className="w-3 h-3 text-brand-red" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Core Principles */}
        <div className="p-8 sm:p-12 rounded-2xl bg-card border border-border-subtle space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red">
              Our Operating Philosophy
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              Three Guiding Commitments
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-xs sm:text-sm">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/25 flex items-center justify-center text-brand-red">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">1. Principal Technical Leadership</h3>
              <p className="text-text-secondary leading-relaxed">
                We do not outsource our talent or employ gatekeeper junior triage scripts. Every client engagement is steered by senior cloud architects and certified DevOps engineers.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/25 flex items-center justify-center text-brand-red">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">2. Complete Client Sovereignty</h3>
              <p className="text-text-secondary leading-relaxed">
                Zero proprietary lock-in. You retain 100% root ownership of your cloud subscriptions, code repositories, and systems. We connect through open, standard tools.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/25 flex items-center justify-center text-brand-red">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">3. Contractually Guaranteed SLAs</h3>
              <p className="text-text-secondary leading-relaxed">
                We stand behind our commitments. Under 15-minute response times for critical production outages, financial credits, and transparent monthly performance reporting.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center space-y-4">
          <h3 className="text-2xl font-bold text-white">
            Ready to Partner with Devopstrio?
          </h3>
          <p className="text-xs sm:text-sm text-text-secondary max-w-md mx-auto">
            Contact our London head office or schedule a consultation with our technology architects today.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/request-consultation"
              className="px-8 py-3.5 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold shadow-red-glow transition-all"
            >
              Schedule Consultation
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3.5 rounded-xl bg-card hover:bg-card-surface border border-border-subtle text-white text-xs font-semibold transition-all"
            >
              Contact Global Offices
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
