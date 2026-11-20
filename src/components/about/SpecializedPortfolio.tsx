"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface CapabilityItem {
  id: string;
  tabLabel: string;
  title: string;
  description: string;
  href: string;
  bannerImage: string;
}

const capabilities: CapabilityItem[] = [
  {
    id: "it",
    tabLabel: "Managed IT",
    title: "Enterprise Managed IT & Modern Workplace",
    description:
      "Eliminate support ticket backlogs and keep hybrid workforces productive with 24/7 proactive fleet monitoring, automated zero-touch MDM, rapid onboarding, and instant tier-3 engineer escalation guaranteed by sub-15 min SLAs.",
    href: "/managed-services/managed-it-services",
    bannerImage: "/assets/capability/banner/Managed_Services.webp",
  },
  {
    id: "cloud",
    tabLabel: "Managed Cloud",
    title: "Multi-Cloud & FinOps Architecture",
    description:
      "Govern and scale mission-critical AWS, Microsoft Azure, and hybrid cloud infrastructures. Automated 24/7 telemetry, Well-Architected governance frameworks, and continuous FinOps rightsizing deliver 30%+ cloud cost reductions.",
    href: "/managed-services/managed-cloud",
    bannerImage: "/assets/capability/banner/cloudservices.webp",
  },
  {
    id: "cybersecurity",
    tabLabel: "Cybersecurity",
    title: "Cybersecurity & 24/7 Managed SOC",
    description:
      "Safeguard critical corporate assets and meet stringent ISO 27001 and Cyber Essentials accreditation. Continuous SIEM threat hunting, automated MDR containment, vulnerability scanning, and rapid incident response.",
    href: "/managed-services/managed-cybersecurity",
    bannerImage: "/assets/capability/banner/Cybersecurity.webp",
  },
  {
    id: "devops",
    tabLabel: "DevOps",
    title: "DevOps Automation & Platform Engineering",
    description:
      "Accelerate release velocity without risking production reliability. We engineer self-healing Kubernetes clusters, automate GitOps CI/CD delivery pipelines, and establish immutable Terraform infrastructure-as-code.",
    href: "/managed-services/managed-devops",
    bannerImage: "/assets/capability/banner/devopsautomation.webp",
  },
  {
    id: "infrastructure",
    tabLabel: "Infrastructure",
    title: "Enterprise Infrastructure & BCDR Operations",
    description:
      "Ensure zero data loss and continuous availability across physical server clusters and multi-region hybrid networks. Robust SD-WAN management, SAN/NAS storage arrays, and immutable backup disaster recovery plans.",
    href: "/managed-services/server-management",
    bannerImage: "/assets/capability/banner/IT_Consulting.webp",
  },
  {
    id: "automation",
    tabLabel: "Automation",
    title: "Intelligent Automation & SRE Observability",
    description:
      "Transform reactive firefighting into self-healing platforms. Full-stack OpenTelemetry tracing, synthetic end-user monitoring, AI incident triage, and automated remediation workflows eliminate outages before clients notice.",
    href: "/managed-services/sre-observability",
    bannerImage: "/assets/capability/banner/aidatainnovation.webp",
  },
];

export const SpecializedPortfolio: React.FC = () => {
  const [activeId, setActiveId] = useState<string>("it");

  const activeData = capabilities.find((c) => c.id === activeId) || capabilities[0];

  return (
    <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 sm:space-y-10 font-sans">
      {/* 1. Section Title (Matching IndustryExpertise reference styling) */}
      <div className="text-center max-w-4xl mx-auto mb-10 relative">
        <div className="inline-flex items-center gap-2 text-rose-500 text-sm sm:text-base font-semibold uppercase tracking-wider mb-3">
          <span>Practice Areas &amp; Capabilities</span>
        </div>
        <h2 className="text-3xl md:text-4xl xl:text-5xl font-semibold tracking-tight text-white mb-4 leading-tight">
          Tech capabilities that drive your business{" "}
          <span className="inline-block bg-rose-500 text-black font-extrabold px-3 py-0.5 mx-1.5 rounded-xs transform -rotate-3 shadow-[0_4px_20px_rgba(225,29,72,0.45)] align-middle">
            forward
          </span>
        </h2>
        <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed max-w-3xl mx-auto">
          Modular, scalable technology management frameworks engineered to keep your critical enterprise services available, resilient, and audit-ready 24/7/365.
        </p>
      </div>

      {/* 2. Dynamic Category Pills (Matching IndustryExpertise reference styling) */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 md:mb-12">
        {capabilities.map((tab) => {
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveId(tab.id)}
              className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                isActive
                  ? "bg-rose-600 text-white shadow-[0_0_20px_rgba(225,29,72,0.4)] border border-rose-500 scale-105"
                  : "bg-zinc-900/80 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800/80"
              }`}
            >
              {tab.tabLabel}
            </button>
          );
        })}
      </div>

      {/* 3. Dynamic Showcase Container (Exact IndustryExpertise reference architecture) */}
      <div>
        {/* Mobile View: Vertical Stacked Banner (< md) */}
        <div className="md:hidden flex flex-col rounded-3xl overflow-hidden bg-zinc-950 border border-zinc-800/80 shadow-[0_15px_35px_rgba(0,0,0,0.8)] mb-12">
          {/* Mobile Image */}
          <div className="relative w-full h-[240px] sm:h-[300px] overflow-hidden">
            <img
              key={`mob-${activeData.id}`}
              src={activeData.bannerImage}
              alt={activeData.title}
              className="w-full h-full object-cover pointer-events-none brightness-95 animate-in fade-in duration-500"
            />
          </div>

          {/* Mobile Solid Rose Content Card */}
          <div className="relative z-10 w-full bg-rose-600 p-6 flex flex-col justify-between min-h-[220px] shadow-2xl">
            <div>
              <h3 className="text-xl font-bold tracking-tight text-white mb-2.5">
                {activeData.title}
              </h3>
              <p className="text-white text-xs font-medium leading-relaxed opacity-95">
                {activeData.description}
              </p>
            </div>
            
            <div className="pt-4">
              <Link 
                href={activeData.href} 
                className="text-xs font-bold text-white hover:text-rose-100 uppercase tracking-wider inline-flex items-center gap-2 group/btn w-fit relative z-30"
              >
                <span>Learn more</span>
                <ArrowUpRight size={16} className="transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-0.5 transition-transform text-white" />
              </Link>
            </div>
          </div>
        </div>

        {/* Desktop / Laptop View: Floating Overlapping Red Card extending half outside bottom (>= md) */}
        <div className="hidden md:flex relative w-full rounded-3xl bg-zinc-950 border border-zinc-800/80 shadow-[0_20px_50px_rgba(0,0,0,0.8)] min-h-[340px] lg:min-h-[400px] flex items-center mb-36 lg:mb-44">
          {/* Background Full Banner Image Container */}
          <div className="absolute inset-0 rounded-3xl overflow-hidden">
            <img
              key={`desk-bg-${activeData.id}`}
              src={activeData.bannerImage}
              alt={activeData.title}
              className="w-full h-full object-cover pointer-events-none brightness-[0.85] contrast-100 animate-in fade-in duration-500"
            />
            <div className="absolute inset-0 bg-black/25 pointer-events-none" />
          </div>

          {/* Floating Red Detail Card on Left extending half outside bottom */}
          <div className="relative z-10 max-w-sm lg:max-w-md ml-8 lg:ml-14 mt-20 -mb-20 bg-rose-600 border border-rose-500 rounded-2xl p-8 lg:p-10 shadow-[0_25px_50px_rgba(0,0,0,0.7),0_0_30px_rgba(225,29,72,0.4)] flex flex-col justify-between min-h-[300px] lg:min-h-[340px] group overflow-hidden transition-all duration-500 hover:shadow-[0_25px_60px_rgba(0,0,0,0.8),0_0_40px_rgba(225,29,72,0.6)]">
            {/* Glass Slide Sheen Light Sweep on Hover */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none z-20" />

            <div>
              <h3 className="text-xl lg:text-2xl font-bold tracking-tight text-white mb-4">
                {activeData.title}
              </h3>
              <p className="text-white text-xs lg:text-sm font-medium leading-relaxed opacity-95">
                {activeData.description}
              </p>
            </div>
            
            <div>
              <Link 
                href={activeData.href} 
                className="text-xs font-bold text-white hover:text-rose-100 uppercase tracking-wider flex items-center gap-1.5 mt-8 group/btn w-fit relative z-30"
              >
                <span>Learn more</span>
                <ArrowUpRight size={14} className="transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-0.5 transition-transform text-white" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecializedPortfolio;
