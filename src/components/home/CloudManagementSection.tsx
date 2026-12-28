"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface CloudCard {
  id: string;
  badge: string;
  title: string;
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
      logo: "/assets/tech-logos/Microsoft-Azure.svg",
      href: "/azure-managed-services",
      glow: "group-hover:border-blue-500/40",
      glowColor: "from-blue-600/15 via-sky-500/10 to-transparent",
    },
    {
      id: "aws",
      badge: "Well-Architected",
      title: "AWS Cloud Operations",
      logo: "/assets/tech-logos/AWS.svg",
      href: "/aws-managed-services",
      glow: "group-hover:border-amber-500/40",
      glowColor: "from-amber-600/15 via-orange-500/10 to-transparent",
    },
    {
      id: "gcp",
      badge: "Cloud-Native",
      title: "Google Cloud Architecture",
      logo: "/assets/tech-logos/Google_Cloud.svg",
      href: "/gcp-managed-services",
      glow: "group-hover:border-rose-500/40",
      glowColor: "from-rose-600/15 via-red-500/10 to-transparent",
    },
    {
      id: "kubernetes",
      badge: "Zero-Downtime GitOps",
      title: "Kubernetes Platform Ops",
      logo: "/assets/tech-logos/Kubernetes.svg",
      href: "/kubernetes-managed-services",
      glow: "group-hover:border-indigo-500/40",
      glowColor: "from-indigo-600/15 via-blue-500/10 to-transparent",
    },
    {
      id: "finops",
      badge: "Avg 35% Savings",
      title: "Managed FinOps Operations",
      logo: "/assets/tech-logos/Datadog.svg",
      href: "/finops-managed-services",
      glow: "group-hover:border-purple-500/40",
      glowColor: "from-purple-600/15 via-fuchsia-500/10 to-transparent",
    },
    {
      id: "hybrid",
      badge: "Hybrid & Multi-Cloud",
      title: "Hybrid Cloud & Red Hat",
      logo: "/assets/tech-logos/red_hat.svg",
      href: "/hybrid-cloud",
      glow: "group-hover:border-red-500/40",
      glowColor: "from-red-600/15 via-rose-500/10 to-transparent",
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-black text-white relative overflow-hidden font-sans">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-[1200px] h-[500px] bg-rose-600/[0.04] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-4xl mx-auto mb-14">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
            &ldquo;Smarter <Link href="/cloud-managed-services" className="contextual-internal-link">cloud management</Link> across <span className="font-light text-rose-500"><Link href="/azure" className="contextual-internal-link">Azure</Link>, <Link href="/aws" className="contextual-internal-link">AWS</Link> &amp; <Link href="/gcp" className="contextual-internal-link">Google Cloud</Link>&rdquo;</span>
          </h2>
        </div>

        {/* 6 Clean Minimalist Glassic Cloud Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {cards.map((card) => (
            <Link
              key={card.id}
              href={card.href}
              className={`group relative rounded-3xl bg-zinc-950/70 hover:bg-zinc-900/60 backdrop-blur-2xl border border-white/[0.08] ${card.glow} p-7 sm:p-8 flex flex-col justify-between min-h-[250px] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_16px_40px_rgba(0,0,0,0.85)] overflow-hidden cursor-pointer`}
            >
              {/* Subtle top-right corner ambient brand glow */}
              <div
                className={`absolute -top-16 -right-16 w-44 h-44 rounded-full bg-gradient-to-br ${card.glowColor} blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
              />

              {/* Top Row: Large Borderless Logo + Minimal Badge (shows only on hover) */}
              <div className="flex items-center justify-between gap-4 relative z-10 mb-8">
                {/* Borderless Large Logo */}
                <div className="h-12 sm:h-14 flex items-center shrink-0">
                  <Image
                    src={card.logo}
                    alt={card.title}
                    width={80}
                    height={52}
                    className="h-10 sm:h-12 w-auto max-h-12 object-contain filter drop-shadow-[0_4px_16px_rgba(0,0,0,0.7)] group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Badge Pill Tag - Hover only show */}
                <span className="text-xs font-normal px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.12] text-zinc-200 tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-1 group-hover:translate-x-0">
                  {card.badge}
                </span>
              </div>

              {/* Center Title (Clean, elegant thin font) */}
              <div className="my-auto relative z-10">
                <h3 className="text-xl sm:text-2xl font-light text-white tracking-wide leading-snug group-hover:text-rose-400 transition-colors">
                  {card.title}
                </h3>
              </div>

              {/* Bottom Clean Action */}
              <div className="pt-5 mt-6 border-t border-white/[0.06] flex items-center justify-between relative z-10 text-xs sm:text-sm font-normal text-rose-500 group-hover:text-rose-400 transition-colors tracking-wide uppercase">
                <span className="flex items-center gap-1.5">
                  Explore Architecture
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CloudManagementSection;
