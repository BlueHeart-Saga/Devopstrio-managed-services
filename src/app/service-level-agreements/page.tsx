import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { companyData } from "@/data/companyData";
import { ShieldAlert, ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { RepresentativeCTA } from "@/components/ui/RepresentativeCTA";
import { AccordionFaqSection, FaqItemWithTags } from "@/components/ui/AccordionFaqSection";

export const metadata: Metadata = buildMetadata({
  title: "Contractual SLAs & Response Guarantees | Devopstrio",
  description:
    "Review Devopstrio's contractual SLAs: sub-15 minute P1 response times, 99.9% availability commitments, and financially backed service credit guarantees.",
  path: "/service-level-agreements",
  section: "SLAs",
  keywords: ["IT support SLA", "managed services SLA", "P1 response time", "uptime guarantee", "service credits"],
});

// FAQs: 4 per-priority targets from companyData + 4 from the facts on this page.
const SLA_FAQS: FaqItemWithTags[] = [
  ...companyData.slas.map((sla) => ({
    question: `What is the SLA target for ${sla.priority}?`,
    answer: `Target response: ${sla.targetResponse}. Target resolution: ${sla.targetResolution}. Coverage: ${sla.coverage}. ${sla.description}`,
  })),
  {
    question: "What availability SLA does Devopstrio commit to?",
    answer:
      "Cloud Pro carries a 99.99% financially backed availability SLA for multi-zone architectures across any calendar month, excluding scheduled maintenance communicated at least 5 business days in advance. Managed AI Ops carries a 99.9% availability SLA.",
  },
  {
    question: "What service credits apply if availability targets are missed?",
    answer:
      "Below 99.9% monthly uptime you receive a 10% monthly fee credit, below 99.5% a 25% credit, and below 99.0% a 50% credit.",
  },
  {
    question: "What are your engineering day rates and out-of-hours rates?",
    answer:
      "Standard engineering is £650 per day (£350 per half day) for scheduled project work. Out-of-hours engineering for evenings, weekends and overnight maintenance windows is £95 per hour.",
  },
  {
    question: "How quickly can an engineer be on site in an emergency?",
    answer:
      "Emergency on-site dispatch is £195 per hour with a 2-hour minimum and a 4-hour on-site arrival commitment.",
  },
];

export default function SLAPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://msp.devopstrio.co.uk/service-level-agreements#service",
        "name": "Devopstrio Contractual SLAs & Guarantees",
        "description": "Sub-15 minute P1 emergency response times, 99.9% uptime availability commitments, and financial service credits.",
        "provider": {
          "@id": "https://devopstrio.co.uk/#organization"
        }
      },
    ]
  };

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 relative z-10">
        <Breadcrumbs currentPath="/service-level-agreements" items={[{ name: "Service Level Agreements" }]} />
      </div>
    <div className="bg-black min-h-screen py-16 md:py-24 text-white font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light text-white tracking-wide leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            Service Level <span className="font-normal text-rose-500">Agreements (SLAs)</span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed font-normal">
            At Devopstrio, we do not hide behind vague promises. Our operational commitments are backed by explicit contractual metrics and financial service credits.
          </p>
        </div>

        {/* Priority Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {companyData.slas.map((sla, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl bg-zinc-950/70 border border-white/[0.08] hover:border-zinc-700/80 transition-all space-y-6"
            >
              <div className="flex items-center justify-between">
                <span className={`text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider ${
                  idx === 0 
                    ? "bg-rose-500/20 text-rose-400 border border-rose-500/30" 
                    : "bg-white/[0.04] text-zinc-300 border border-white/[0.08]"
                }`}>
                  {sla.priority}
                </span>
                <span className="text-xs font-medium text-zinc-400">{sla.coverage}</span>
              </div>

              <p className="text-sm text-zinc-400 font-normal leading-relaxed">
                {sla.description}
              </p>

              <div className="p-5 rounded-xl bg-zinc-900/60 border border-white/[0.06] grid grid-cols-2 gap-4">
                <div>
                  <span className="text-xs font-normal text-zinc-400 block mb-1">Target Response:</span>
                  <strong className={`text-base font-light tracking-wide ${idx === 0 ? "text-rose-500 font-normal" : "text-white"}`}>
                    {sla.targetResponse}
                  </strong>
                </div>
                <div>
                  <span className="text-xs font-normal text-zinc-400 block mb-1">Target Resolution:</span>
                  <strong className="text-base font-light tracking-wide text-white">
                    {sla.targetResolution}
                  </strong>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 99.99% Availability & Financial Credits */}
        <div className="p-8 sm:p-10 rounded-2xl bg-zinc-950/70 border border-white/[0.08] space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500 shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-light text-white tracking-wide">
                99.99% Availability SLA <span className="font-normal text-rose-500">(Cloud Pro Multi-Zone)</span>
              </h2>
            </div>
          </div>

          <p className="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">
            Devopstrio commits to a 99.99% financially backed availability SLA on Cloud Pro for multi-zone architectures across any calendar month (excluding scheduled maintenance communicated at least 5 business days in advance). Managed AI Ops carries a 99.9% availability SLA.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-5 rounded-xl bg-zinc-900/60 border border-white/[0.06] text-center">
              <p className="text-xl sm:text-2xl font-light text-white">&lt; 99.9% Uptime</p>
              <p className="text-xs text-zinc-400 mt-1 font-normal">10% Monthly Fee Credit</p>
            </div>
            <div className="p-5 rounded-xl bg-zinc-900/60 border border-white/[0.06] text-center">
              <p className="text-xl sm:text-2xl font-light text-white">&lt; 99.5% Uptime</p>
              <p className="text-xs text-zinc-400 mt-1 font-normal">25% Monthly Fee Credit</p>
            </div>
            <div className="p-5 rounded-xl bg-zinc-900/60 border border-white/[0.06] text-center">
              <p className="text-xl sm:text-2xl font-light text-rose-500">&lt; 99.0% Uptime</p>
              <p className="text-xs text-zinc-400 mt-1 font-normal">50% Monthly Fee Credit</p>
            </div>
          </div>
        </div>

        {/* Engineering Day Rates & On-Site Response */}
        <div className="p-8 sm:p-10 rounded-2xl bg-zinc-950/70 border border-white/[0.08] space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-light text-white tracking-wide">
              Engineering, On-Site &amp; <span className="font-normal text-rose-500">Out-of-Hours Rates</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">
              Transparent, published rates for ad-hoc projects, engineer dispatch, and scheduled out-of-hours changes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-5 rounded-xl bg-zinc-900/60 border border-white/[0.06] space-y-2">
              <p className="text-xs uppercase tracking-wider text-rose-400 font-semibold">Standard Day Rate</p>
              <p className="text-xl sm:text-2xl font-light text-white">£650<span className="text-xs text-zinc-400 font-normal"> / day</span></p>
              <p className="text-xs text-zinc-400 font-normal">£350 half day for scheduled engineering &amp; project work.</p>
            </div>
            <div className="p-5 rounded-xl bg-zinc-900/60 border border-white/[0.06] space-y-2">
              <p className="text-xs uppercase tracking-wider text-rose-400 font-semibold">Out-of-Hours Engineering</p>
              <p className="text-xl sm:text-2xl font-light text-white">£95<span className="text-xs text-zinc-400 font-normal"> / hr</span></p>
              <p className="text-xs text-zinc-400 font-normal">Evenings, weekends &amp; scheduled overnight maintenance windows.</p>
            </div>
            <div className="p-5 rounded-xl bg-zinc-900/60 border border-white/[0.06] space-y-2">
              <p className="text-xs uppercase tracking-wider text-rose-400 font-semibold">Emergency On-Site Dispatch</p>
              <p className="text-xl sm:text-2xl font-light text-white">£195<span className="text-xs text-zinc-400 font-normal"> / hr</span></p>
              <p className="text-xs text-zinc-400 font-normal">2-hour minimum, 4-hour on-site arrival commitment.</p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ (site-wide FAQ component + FAQPage schema) */}
      <AccordionFaqSection topic="our contractual SLAs" items={SLA_FAQS} fill={false} />

      {/* CTA */}
      <RepresentativeCTA
        title="Need A Tailored Contractual"
        highlightText="SLA For Your Enterprise?"
        description="Discuss mission-critical availability targets, custom incident escalation matrices, and financially-backed guarantees with our leadership team."
        primaryButtonText="Discuss Enterprise SLAs"
        primaryButtonLink="/request-consultation"
        secondaryButtonText="Explore Managed Services"
        secondaryButtonLink="/managed-services"
      />
    </div>
    </>
  );
}
