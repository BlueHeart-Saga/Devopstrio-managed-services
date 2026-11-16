"use client";

import React, { useState } from "react";
import { ChevronRight, ArrowRight } from "lucide-react";
import Link from "next/link";

const pillars = [
  {
    id: "managed-services",
    title: "Managed Services",
    description:
      "Comprehensive operational ownership of your workplace IT, multi-cloud platforms, DevOps automation, and security posture with 24/7/365 follow-the-sun monitoring.",
    mainLink: "/managed-services",
    services: [
      { name: "24/7 Managed Cloud Services", href: "/managed-services/managed-cloud" },
      { name: "Modern Workplace & IT Support", href: "/managed-services/managed-it-services" },
      { name: "Managed Cybersecurity & SOC", href: "/managed-services/managed-cybersecurity" },
      { name: "DevOps & Platform Engineering", href: "/managed-services/managed-devops" },
      { name: "Managed FinOps & Cost Savings", href: "/managed-services/managed-finops" },
    ],
    ctaHref: "/managed-services",
    ctaText: "Explore Managed Services",
  },
  {
    id: "technology-consulting",
    title: "Technology Consulting",
    description:
      "High-impact advisory engagements helping leadership evaluate existing architecture, design cloud landing zones, pass cybersecurity audits, and eliminate cloud waste.",
    mainLink: "/request-consultation",
    services: [
      { name: "Comprehensive IT & Cloud Assessment", href: "/request-it-assessment" },
      { name: "Cyber Essentials & Gap Audits", href: "/managed-services/cyber-essentials-certification" },
      { name: "Infrastructure as Code (IaC)", href: "/managed-services/infrastructure-as-code" },
      { name: "Managed AI Operations & Strategy", href: "/managed-services/managed-ai-operations" },
      { name: "Virtual CIO (vCIO) Advisory", href: "/request-consultation" },
    ],
    ctaHref: "/request-consultation",
    ctaText: "Request Consultation",
  },
  {
    id: "technical-support",
    title: "Technical Support",
    description:
      "Multi-tiered technical assistance ranging from everyday user software issues and laptop deployments to emergency disaster failovers and on-call engineers.",
    mainLink: "/service-level-agreements",
    services: [
      { name: "Sub-15 Min Critical Incident SLAs", href: "/service-level-agreements" },
      { name: "Tier 1–4 Technical Support Engineers", href: "/managed-services/it-support-services" },
      { name: "SRE & Observability Telemetry", href: "/managed-services/sre-observability" },
      { name: "Backup & Disaster Recovery", href: "/managed-services/backup-disaster-recovery" },
      { name: "Onsite Field Dispatch & Escapes", href: "/contact" },
    ],
    ctaHref: "/service-level-agreements",
    ctaText: "View Support Options",
  },
];

export function BusinessPillars() {
  const [activeHoverId, setActiveHoverId] = useState<string | null>(null);

  return (
    <section className="w-full pt-2 sm:pt-4 pb-16 sm:pb-20 bg-black text-white relative overflow-hidden border-b-0">
      {/* Top Ambient Blend with Hero Section BG */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black via-black/80 to-transparent pointer-events-none z-10" />

      {/* Background Ambient Curved Light Halo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[95vw] max-w-[1250px] h-[400px] md:h-[550px] bg-gradient-to-r from-red-600/10 via-rose-500/15 to-red-600/10 rounded-[100%] blur-[140px] pointer-events-none opacity-80" />

      <div className="max-w-7xl mx-auto w-full px-6 sm:px-8 relative z-10">
        {/* Top Tagline */}
        <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-10">
          <div className="relative inline-block w-full">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-wide text-white mb-4 font-sans leading-[1.3] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
              Three Pillars{" "}
              <span className="bg-rose-500 text-white font-normal px-4 py-1 mx-1.5 rounded-xl inline-block shadow-[0_0_20px_rgba(244,63,94,0.35)]">
                Supporting
              </span>{" "}
              Your{" "}
              <span className="relative inline-block text-white px-1 mx-1 whitespace-nowrap">
                <span className="text-white font-light relative z-10">
                  Business IT
                </span>
                {/* Modern Pencil Art Hand-Sketched Underline */}
                <svg
                  className="absolute -bottom-4 left-0 w-full h-5 text-rose-500 pointer-events-none overflow-visible z-0"
                  viewBox="0 0 250 20"
                  preserveAspectRatio="none"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Primary artistic pencil stroke */}
                  <path
                    d="M 3 14 C 50 6, 130 17, 245 9"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    className="opacity-90 filter drop-shadow-[0_0_10px_rgba(244,63,94,0.6)]"
                  />
                  {/* Secondary graphite texture pencil stroke overlay */}
                  <path
                    d="M 12 17 C 75 11, 165 18, 238 12"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeDasharray="6 3 14 4"
                    className="opacity-75 filter drop-shadow-[0_0_5px_rgba(244,63,94,0.4)]"
                  />
                </svg>
              </span>
            </h2>
            
          </div>
        </div>

        {/* 3 Pillar Cards Container (Bottom border line removed) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-b-0 border-zinc-800/80 divide-y md:divide-y-0 md:divide-x divide-zinc-800/80 bg-zinc-950/30 backdrop-blur-md rounded-2xl overflow-hidden min-h-[480px] md:min-h-[530px] transition-all duration-500">
          {pillars.map((pillar) => {
            const isHovered = activeHoverId === pillar.id;

            return (
              <div
                key={pillar.id}
                onMouseEnter={() => setActiveHoverId(pillar.id)}
                onMouseLeave={() => setActiveHoverId(null)}
                onClick={() => setActiveHoverId(activeHoverId === pillar.id ? null : pillar.id)}
                className={`p-8 md:p-10 flex flex-col justify-between h-full relative transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] min-h-[480px] md:min-h-[530px] cursor-pointer group ${
                  isHovered
                    ? "bg-[#030303] shadow-[0_20px_50px_rgba(0,0,0,0.95)] z-20"
                    : "bg-transparent"
                }`}
              >
                {/* Title & Subtitle Block (Vertically centered by default, glides UP smoothly on hover) */}
                <div
                  className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isHovered
                      ? "translate-y-0 mb-6"
                      : "translate-y-[135px] md:translate-y-[160px] mb-0"
                  }`}
                >
                  <div className="mb-2 flex items-baseline justify-between">
                    <Link href={pillar.mainLink} className="group/title block">
                      <h3 className="text-3xl lg:text-4xl xl:text-5xl font-light tracking-wide text-rose-500 group-hover/title:text-rose-400 font-sans transition-colors duration-300 leading-tight">
                        {pillar.title}
                      </h3>
                    </Link>
                  </div>

                 
                </div>

                {/* Interactive Services List & CTA (Smoothly slides & fades in on hover) */}
                <div
                  className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isHovered
                      ? "opacity-100 translate-y-0 visible"
                      : "opacity-0 translate-y-8 invisible pointer-events-none"
                  }`}
                >
                  <div className="flex flex-col border-t border-zinc-800/80">
                    {pillar.services.map((service, sIdx) => (
                      <Link
                        key={service.name}
                        href={service.href}
                        className="group/item flex items-center justify-between py-3 border-b border-zinc-800/60 hover:border-rose-500/40 transition-all duration-300 text-sm md:text-base font-medium text-white hover:text-rose-400"
                        style={{
                          transitionDelay: isHovered ? `${sIdx * 35}ms` : "0ms",
                        }}
                      >
                        <span className="group-hover/item:translate-x-1.5 group-hover/item:text-rose-400 transition-all duration-300">
                          {service.name}
                        </span>
                        <ChevronRight className="w-4 h-4 text-zinc-400 group-hover/item:text-rose-500 group-hover/item:translate-x-1 transition-all duration-300" />
                      </Link>
                    ))}
                  </div>

                  {/* Bottom CTA Row: "Explore all services →" */}
                  <div className="pt-5 mt-2">
                    <Link
                      href={pillar.ctaHref}
                      className="inline-flex items-center justify-between w-full pt-3 border-t border-zinc-800/80 group/all"
                    >
                      <span className="text-sm md:text-base font-bold text-rose-500 group-hover/all:text-rose-400 transition-colors">
                        {pillar.ctaText}
                      </span>
                      <div className="w-8 h-8 rounded-full border border-rose-500/40 bg-rose-500/10 flex items-center justify-center text-rose-500 group-hover/all:bg-rose-600 group-hover/all:text-white group-hover/all:border-rose-600 group-hover/all:scale-110 transition-all duration-300 shadow-[0_0_20px_rgba(225,29,72,0.35)]">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
