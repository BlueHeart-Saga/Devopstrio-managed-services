"use client";

import React from "react";
import { companyData } from "@/data/companyData";
import PremiumContactSection from "@/components/contact/PremiumContactSection";
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageSquare, 
  ExternalLink, 
  Clock, 
  ShieldCheck, 
  Globe 
} from "lucide-react";

export default function ContactPage() {
  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-rose-500 selection:text-white">
      {/* SECTION 01: PREMIUM ARCHITECTURAL CONTACT SECTION (LET'S GET IN TOUCH) */}
      <section className="pt-8 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <PremiumContactSection />
      </section>

      {/* SECTION 02: ALL REGIONAL OPERATIONS CENTERS */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08] space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-rose-500 text-sm sm:text-base font-semibold uppercase tracking-wider">
              <Globe className="w-4 h-4" />
              <span>Worldwide Presence</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">
              Global Operations <span className="font-normal text-rose-500">Centers</span>
            </h2>
          </div>
          <p className="text-base sm:text-lg text-zinc-300 max-w-xl font-normal leading-relaxed">
            Follow-the-sun managed services engineering and direct on-site support dispatch across the United Kingdom, United States, and India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companyData.offices.map((office, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-zinc-950/70 border border-white/[0.08] hover:border-rose-500/30 hover:bg-zinc-900/40 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-rose-500/10 flex items-center justify-center text-rose-500 group-hover:bg-rose-500 group-hover:text-white transition-colors">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-normal text-white tracking-wide">
                      {office.city}
                    </h3>
                  </div>
                  {office.isHeadquarters ? (
                    <span className="text-xs sm:text-sm font-mono px-3 py-1 rounded-full bg-rose-500/15 text-rose-400 border border-rose-500/30">
                      Headquarters
                    </span>
                  ) : (
                    <span className="text-xs sm:text-sm font-mono text-zinc-400">
                      {office.country}
                    </span>
                  )}
                </div>

                <div>
                  <p className="text-sm font-semibold text-rose-500 uppercase tracking-wider mb-2">
                    {office.role}
                  </p>
                  <p className="text-base text-zinc-200 font-normal leading-relaxed whitespace-pre-line">
                    {office.address}
                  </p>
                </div>

                {office.phone && (
                  <p className="text-sm sm:text-base text-zinc-200 font-mono flex items-center gap-2 pt-2">
                    <Phone className="w-4 h-4 text-rose-500" />
                    <a href={`tel:${office.phone}`} className="hover:text-white transition-colors">
                      {office.phone}
                    </a>
                  </p>
                )}
              </div>

              <div className="pt-6 border-t border-white/[0.06] mt-6 flex items-center justify-between">
                <a
                  href={office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-zinc-300 hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  View on Google Maps <ExternalLink className="w-4 h-4 text-rose-500" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 03: IMMEDIATE ASSISTANCE & SLA COMMITMENTS */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08] space-y-12 mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Channel 1: Telephone */}
          <div className="p-8 sm:p-10 rounded-3xl bg-zinc-950/70 border border-white/[0.08] space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/10 flex items-center justify-center text-rose-500">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-light text-white tracking-wide">
              Direct Telephone
            </h3>
            <p className="text-base text-zinc-300 font-normal leading-relaxed">
              Immediate connection to our senior operations dispatch desk and escalation engineers.
            </p>
            <div className="pt-2">
              <a
                href={`tel:${companyData.phone}`}
                className="text-xl sm:text-2xl font-mono font-medium text-rose-400 hover:text-rose-300 hover:underline"
              >
                {companyData.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Channel 2: Email */}
          <div className="p-8 sm:p-10 rounded-3xl bg-zinc-950/70 border border-white/[0.08] space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/10 flex items-center justify-center text-rose-500">
              <Mail className="w-6 h-6" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-light text-white tracking-wide">
              Managed Operations Email
            </h3>
            <p className="text-base text-zinc-300 font-normal leading-relaxed">
              For contract onboarding, SLA inquiries, architecture audits, and enterprise proposals.
            </p>
            <div className="pt-2">
              <a
                href={`mailto:${companyData.email}`}
                className="text-xl sm:text-2xl font-mono font-medium text-rose-400 hover:text-rose-300 hover:underline"
              >
                {companyData.email}
              </a>
            </div>
          </div>

          {/* Channel 3: WhatsApp Dispatch */}
          <div className="p-8 sm:p-10 rounded-3xl bg-zinc-950/70 border border-white/[0.08] space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-light text-white tracking-wide">
              WhatsApp Business Dispatch
            </h3>
            <p className="text-base text-zinc-300 font-normal leading-relaxed">
              Rapid direct messaging for active clients, emergency notifications, and on-call routing.
            </p>
            <div className="pt-2">
              <a
                href={companyData.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xl sm:text-2xl font-mono font-medium text-emerald-400 hover:text-emerald-300 hover:underline"
              >
                {companyData.whatsapp}
              </a>
            </div>
          </div>
        </div>

        {/* SLA Guarantee Strip */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/15 flex items-center justify-center text-rose-500 shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg sm:text-xl font-medium text-white tracking-wide">
                Contractual 15-Minute Critical Incident Response
              </h4>
              <p className="text-sm sm:text-base text-zinc-300 mt-1">
                Every enterprise contract backed by strict financial-grade SLAs and ISO 27001 aligned processes.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="flex items-center gap-1.5 text-sm sm:text-base text-zinc-200 font-mono">
              <ShieldCheck className="w-5 h-5 text-rose-500" /> Verified Uptime: 99.99%
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
