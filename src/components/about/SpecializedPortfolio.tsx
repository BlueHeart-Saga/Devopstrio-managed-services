"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface CapabilityItem {
  id: string;
  tabLabel: string;
  title: string;
  description: string;
  href: string;
  image: string;
}

const capabilities: CapabilityItem[] = [
  {
    id: "it",
    tabLabel: "Managed IT",
    title: "Managed IT & Modern Workplace",
    description:
      "You're under pressure to eliminate employee ticket backlogs and keep hybrid teams productive. We deliver 24/7 proactive fleet monitoring, automated zero-touch MDM, rapid onboarding, and instant engineer escalation with guaranteed sub-15 min SLAs.",
    href: "/managed-services/managed-it-services",
    image: "/assets/portfolio-it-particles.jpg",
  },
  {
    id: "cloud",
    tabLabel: "Managed Cloud",
    title: "Multi-Cloud & FinOps Architecture",
    description:
      "You're under pressure to cut runaway cloud spend while scaling multi-region agility. We architect and operate AWS, Azure, and Google Cloud environments with automated 24/7 telemetry, Well-Architected governance, and proven 30%+ cost reduction.",
    href: "/managed-services/managed-cloud",
    image: "/assets/portfolio-cloud-particles.jpg",
  },
  {
    id: "cybersecurity",
    tabLabel: "Cybersecurity",
    title: "Cybersecurity & 24/7 SOC Operations",
    description:
      "You're under pressure to satisfy stringent regulatory compliance and protect client trust. Our UK and global security operations center provides continuous threat hunting, automated MDR containment, vulnerability scanning, and Cyber Essentials Plus alignment.",
    href: "/managed-services/managed-cybersecurity",
    image: "/assets/portfolio-shield-particles.jpg",
  },
  {
    id: "devops",
    tabLabel: "DevOps",
    title: "DevOps & Platform Engineering",
    description:
      "You're under pressure to accelerate release cycles without risking production downtime. We build self-healing Kubernetes clusters, automate GitOps CI/CD pipelines, and implement resilient IaC on Terraform to maximize developer velocity.",
    href: "/managed-services/managed-devops",
    image: "/assets/portfolio-devops-particles.jpg",
  },
  {
    id: "infrastructure",
    tabLabel: "Infrastructure",
    title: "Enterprise Infrastructure & BCDR",
    description:
      "You're under pressure to ensure zero data loss and uninterrupted operations during unexpected outages. We manage mission-critical server estates, enterprise SD-WAN networks, and multi-region immutable backup disaster recovery plans.",
    href: "/managed-services/server-management",
    image: "/assets/portfolio-infrastructure-particles.jpg",
  },
  {
    id: "automation",
    tabLabel: "Automation",
    title: "Intelligent Automation & SRE",
    description:
      "You're under pressure to reduce costs and refine service quality. We automate processes across development, testing, and operations. RPA solutions for back-office efficiency. DevOps pipelines for continuous delivery. Test automation for faster releases.",
    href: "/managed-services/sre-observability",
    image: "/assets/portfolio-particle-cube.jpg",
  },
];

export const SpecializedPortfolio: React.FC = () => {
  const [activeId, setActiveId] = useState<string>("automation");

  const current = capabilities.find((c) => c.id === activeId) || capabilities[0];

  return (
    <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 sm:space-y-10 font-sans">
      {/* 1. Centered Header */}
      <div className="text-center max-w-4xl mx-auto space-y-3">
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light text-rose-500 tracking-tight leading-tight">
          Tech capabilities that drive your business forward
        </h2>
      </div>

      {/* 2. Single-Row Navigation Tabs with Horizontal Scroll fallback */}
      <div className="w-full overflow-x-auto no-scrollbar border-b border-white/[0.08] pb-3">
        <div className="flex items-center justify-start md:justify-center gap-6 sm:gap-8 lg:gap-10 flex-nowrap whitespace-nowrap min-w-max md:min-w-0 px-2">
          {capabilities.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                onClick={() => setActiveId(item.id)}
                className={`text-sm sm:text-base lg:text-lg transition-all duration-200 cursor-pointer pb-2 relative font-medium select-none flex-shrink-0 ${
                  isActive
                    ? "text-rose-500 font-semibold"
                    : "text-zinc-400 hover:text-white"
                }`}
                aria-pressed={isActive}
              >
                {item.tabLabel}
                {isActive && (
                  <span className="absolute bottom-0 inset-x-0 h-0.5 bg-rose-500 rounded-full shadow-[0_0_12px_rgba(244,63,94,0.8)] animate-in fade-in" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Wide Premium Container (Floating Red Card + 3D Visual) */}
      <div className="relative rounded-3xl bg-zinc-950/80 border border-white/[0.08] p-6 sm:p-10 lg:p-12 shadow-2xl backdrop-blur-xl mb-16 sm:mb-24 lg:mb-52">
        {/* Subtle background ambient radial glow */}
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[380px] lg:min-h-[440px]">
          {/* Spacer for desktop so right column stays aligned */}
          <div className="hidden lg:block lg:col-span-5 pointer-events-none" />

          {/* Floating Vibrant Red Card (Half inside, half outside bottom on desktop) */}
          <div className="lg:absolute lg:left-8 xl:left-12 lg:bottom-0 lg:translate-y-1/2 lg:w-[420px] xl:w-[470px] z-20 w-full">
            <div
              key={`card-${current.id}`}
              className="rounded-3xl bg-gradient-to-br from-[#c81e3a] via-[#e11d48] to-[#9f1239] text-white p-7 sm:p-9 shadow-[0_30px_70px_rgba(225,29,72,0.45),0_15px_30px_rgba(0,0,0,0.8)] flex flex-col justify-between space-y-6 animate-in fade-in zoom-in-95 duration-300 min-h-[300px] sm:min-h-[340px] transition-all"
            >
              <div className="space-y-4">
                <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-white leading-snug">
                  {current.title}
                </h3>
                <p className="text-sm sm:text-base text-white/95 font-normal leading-relaxed">
                  {current.description}
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href={current.href}
                  className="inline-flex items-center gap-2 text-white font-semibold text-sm hover:underline group"
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Visual Object */}
          <div className="lg:col-span-7 flex items-center justify-center relative min-h-[280px] sm:min-h-[360px] lg:min-h-[420px]">
            <div className="relative w-full max-w-[460px] aspect-square flex items-center justify-center">
              <Image
                key={`img-${current.image}`}
                src={current.image}
                alt={`${current.title} 3D Visual`}
                width={500}
                height={500}
                priority
                className="w-full h-auto object-contain transition-all duration-500 hover:scale-105 select-none animate-in fade-in zoom-in-95 filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecializedPortfolio;
