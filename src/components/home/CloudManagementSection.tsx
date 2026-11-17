"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface CloudCard {
  id: string;
  badge: string;
  title: string;
  subTitle: string;
  logo: string;
  href: string;
  glow: string;
  glowColor: string;
}

export const CloudManagementSection: React.FC = () => {
  const cards: CloudCard[] = [
    {
      id: "azure",
      badge: "99.99% Uptime SLA",
      title: "Azure Cloud Infrastructure",
      subTitle: "Azure Solutions Partner",
      logo: "/assets/tech-logos/Microsoft-Azure.svg",
      href: "/managed-services/azure-managed-services",
      glow: "group-hover:border-blue-500/40",
      glowColor: "from-blue-600/15 via-sky-500/10 to-transparent",
    },
    {
      id: "aws",
      badge: "Well-Architected Review",
      title: "AWS Cloud Operations",
      subTitle: "AWS Certified Partner",
      logo: "/assets/tech-logos/AWS.svg",
      href: "/managed-services/aws-managed-services",
      glow: "group-hover:border-amber-500/40",
      glowColor: "from-amber-600/15 via-orange-500/10 to-transparent",
    },
    {
      id: "gcp",
      badge: "Cloud-Native Scaling",
      title: "Google Cloud Architecture",
      subTitle: "GCP Certified Partner",
      logo: "/assets/tech-logos/Google_Cloud.svg",
      href: "/managed-services/google-cloud-managed-services",
      glow: "group-hover:border-rose-500/40",
      glowColor: "from-rose-600/15 via-red-500/10 to-transparent",
    },
    {
      id: "kubernetes",
      badge: "Zero-Downtime GitOps",
      title: "Kubernetes Platform Ops",
      subTitle: "Certified Kubernetes (CKA)",
      logo: "/assets/tech-logos/Kubernetes.svg",
      href: "/managed-services/kubernetes-management",
      glow: "group-hover:border-indigo-500/40",
      glowColor: "from-indigo-600/15 via-blue-500/10 to-transparent",
    },
    {
      id: "finops",
      badge: "Avg 35% Cost Savings",
      title: "Managed FinOps Operations",
      subTitle: "FinOps Cost Governance",
      logo: "/assets/tech-logos/Datadog.svg",
      href: "/managed-services/managed-finops",
      glow: "group-hover:border-purple-500/40",
      glowColor: "from-purple-600/15 via-fuchsia-500/10 to-transparent",
    },
    {
      id: "hybrid",
      badge: "Enterprise Co-Managed",
      title: "Hybrid Cloud & Red Hat",
      subTitle: "Red Hat & Nutanix Partner",
      logo: "/assets/tech-logos/red_hat.svg",
      href: "/managed-services/managed-cloud",
      glow: "group-hover:border-red-500/40",
      glowColor: "from-red-600/15 via-rose-500/10 to-transparent",
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-black text-white relative overflow-hidden font-sans">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-[1200px] h-[500px] bg-rose-600/[0.04] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-light text-white tracking-wide leading-[1.25] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            Smarter Cloud Management for{" "}
            <span className="font-normal text-rose-500">
               Azure, AWS and Google Cloud
            </span>
          </h2>
        </div>

        {/* 6 High-Level Glassic Dark Cloud Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 mb-12">
          {cards.map((card) => (
            <Link
              key={card.id}
              href={card.href}
              className={`group relative rounded-3xl bg-zinc-950/70 hover:bg-zinc-900/60 backdrop-blur-2xl border border-white/[0.08] ${card.glow} p-7 sm:p-8 flex flex-col justify-between min-h-[290px] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_16px_40px_rgba(0,0,0,0.85)] overflow-hidden cursor-pointer`}
            >
              {/* Subtle top-right corner ambient brand glow */}
              <div
                className={`absolute -top-16 -right-16 w-44 h-44 rounded-full bg-gradient-to-br ${card.glowColor} blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
              />

              {/* Top Row: High-Level Logo + Badge */}
              <div className="flex items-center justify-between gap-4 relative z-10">
                {/* High-Level Logo Container */}
                <div className="w-14 h-14 rounded-2xl bg-white/[0.05] border border-white/[0.1] backdrop-blur-md flex items-center justify-center p-3 shadow-[0_4px_20px_rgba(0,0,0,0.5)] group-hover:border-white/[0.25] group-hover:bg-white/[0.08] group-hover:scale-105 transition-all duration-300">
                  <Image
                    src={card.logo}
                    alt={card.title}
                    width={38}
                    height={38}
                    className="w-full h-full object-contain filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]"
                  />
                </div>

                {/* Badge Pill */}
                <span className="text-[11px] sm:text-xs font-medium px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-300 tracking-wide group-hover:border-white/[0.16] transition-colors">
                  {card.badge}
                </span>
              </div>

              {/* Middle Section: Certification & Title */}
              <div className="my-6 relative z-10 space-y-2">
                <span className="text-xs font-semibold text-zinc-400 tracking-wider uppercase block">
                  {card.subTitle}
                </span>
                <h3 className="text-xl sm:text-[23px] font-bold text-white tracking-tight leading-snug group-hover:text-rose-400 transition-colors">
                  {card.title}
                </h3>
              </div>

              {/* Bottom Action Strip */}
              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between relative z-10">
                <span className="text-xs sm:text-sm font-semibold text-rose-500 group-hover:text-rose-400 flex items-center gap-2 transition-colors">
                  Explore Architecture
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </span>

                <div className="w-7 h-7 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-400 group-hover:text-white group-hover:bg-rose-500/20 group-hover:border-rose-500/40 transition-all">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CloudManagementSection;
