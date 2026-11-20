"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Phone, MessageSquare, X } from "lucide-react";
import { companyData } from "@/data/companyData";

export interface ServiceStickyCtaProps {
  serviceTitle: string;
}

export const ServiceStickyCta: React.FC<ServiceStickyCtaProps> = ({ serviceTitle }) => {
  const [closed, setClosed] = useState(false);

  if (closed) return null;

  return (
    <aside
      aria-label="Quick Consultation"
      className="hidden xl:block fixed bottom-6 right-6 z-40 max-w-sm w-full animate-fade-in"
    >
      <div className="p-5 rounded-2xl bg-zinc-950/95 border border-rose-500/30 shadow-[0_12px_40px_rgba(0,0,0,0.85)] backdrop-blur-xl relative">
        <button
          type="button"
          onClick={() => setClosed(true)}
          className="absolute top-3 right-3 text-zinc-500 hover:text-white transition-colors"
          aria-label="Dismiss quick consultation card"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-3 pr-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            <span className="text-[11px] font-mono uppercase tracking-wider text-rose-400 font-semibold">
              Live Operations Dispatch
            </span>
          </div>

          <h4 className="text-base font-normal text-white leading-snug">
            Need senior guidance for <span className="text-rose-400">{serviceTitle}</span>?
          </h4>

          <p className="text-xs text-zinc-400 leading-relaxed font-normal">
            Directly connect with our London engineering team or book an IT fleet assessment.
          </p>

          <div className="pt-2 flex flex-col gap-2">
            <Link
              href="/request-consultation"
              className="w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-sm"
            >
              <span>Schedule 30-Min Discovery</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <div className="flex items-center justify-between text-xs font-mono text-zinc-400 pt-1">
              <a
                href={`tel:${companyData.phone}`}
                className="hover:text-white flex items-center gap-1 transition-colors"
              >
                <Phone className="w-3 h-3 text-rose-500" />
                <span>Call Dispatch</span>
              </a>
              <span className="text-zinc-700">&bull;</span>
              <a
                href={companyData.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 flex items-center gap-1 transition-colors"
              >
                <MessageSquare className="w-3 h-3 text-emerald-400" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default ServiceStickyCta;
