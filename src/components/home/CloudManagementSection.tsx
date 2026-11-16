"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Bookmark, ArrowRight, DollarSign } from "lucide-react";

interface CloudCard {
  id: string;
  badge: string;
  title: string;
  subTitle: string;
  logo: string;
  href: string;
  bgTint: string;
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
      bgTint: "bg-[#F4F6FC]",
    },
    {
      id: "aws",
      badge: "Well-Architected Review",
      title: "AWS Cloud Operations",
      subTitle: "AWS Certified Partner",
      logo: "/assets/tech-logos/AWS-dark.svg",
      href: "/managed-services/aws-managed-services",
      bgTint: "bg-[#FFF9EE]",
    },
    {
      id: "gcp",
      badge: "Cloud-Native Scaling",
      title: "Google Cloud Architecture",
      subTitle: "GCP Certified Partner",
      logo: "/assets/tech-logos/Google_Cloud.svg",
      href: "/managed-services/google-cloud-managed-services",
      bgTint: "bg-[#F2F8F5]",
    },
    {
      id: "kubernetes",
      badge: "Zero-Downtime GitOps",
      title: "Kubernetes Platform Ops",
      subTitle: "Certified Kubernetes (CKA)",
      logo: "/assets/tech-logos/Kubernetes.svg",
      href: "/managed-services/kubernetes-management",
      bgTint: "bg-[#F7F5FC]",
    },
    {
      id: "finops",
      badge: "Avg 35% Cost Savings",
      title: "Managed FinOps Operations",
      subTitle: "FinOps Cost Governance",
      logo: "/assets/tech-logos/Datadog.svg",
      href: "/managed-services/managed-finops",
      bgTint: "bg-[#FAF8EE]",
    },
    {
      id: "hybrid",
      badge: "Enterprise Co-Managed",
      title: "Hybrid Cloud & Red Hat",
      subTitle: "Red Hat & Nutanix Partner",
      logo: "/assets/tech-logos/red_hat.svg",
      href: "/managed-services/managed-cloud",
      bgTint: "bg-[#FFF3F3]",
    },
  ];

  return (
    <section className="py-24 bg-[#030303] text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-[1200px] h-[450px] bg-gradient-to-r from-red-600/10 via-rose-500/15 to-red-600/10 rounded-[100%] blur-[140px] pointer-events-none opacity-70" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-light text-white tracking-wide leading-[1.25] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            Certified Cloud Operations Across Azure, AWS & Google Cloud
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 mt-4 font-normal leading-relaxed">
            Proactive 24/7 monitoring, infrastructure automation, and rigorous FinOps governance for single or multi-cloud estates.
          </p>
        </div>

        {/* 6 High-Contrast Certified Cloud Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {cards.map((card) => (
            <Link
              key={card.id}
              href={card.href}
              className="rounded-3xl border border-zinc-800/80 hover:border-zinc-500/50 shadow-md hover:shadow-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 group cursor-pointer"
            >
              {/* Top Pastel Tint Body */}
              <div
                className={`${card.bgTint} p-6 sm:p-7 flex flex-col justify-between min-h-[220px] sm:min-h-[240px] transition-colors`}
              >
                {/* Top Row: Rate/Badge + Bookmark Icon */}
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-[13px] font-bold text-zinc-800 tracking-tight">
                    {card.badge}
                  </span>
                  <div className="text-zinc-600 group-hover:text-black transition-colors">
                    <Bookmark className="w-4 h-4" />
                  </div>
                </div>

                {/* Center Title + Right Arrow */}
                <div className="flex items-center justify-between gap-4 my-auto py-5">
                  <h3 className="text-2xl sm:text-[26px] font-bold text-zinc-950 tracking-tight leading-tight group-hover:text-black transition-colors">
                    {card.title}
                  </h3>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-zinc-800 group-hover:text-black group-hover:translate-x-1.5 transition-all">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>

                {/* 4 Pagination Indicator Dots */}
                <div className="flex items-center justify-center gap-1.5 pt-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-300" />
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-300" />
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-300" />
                </div>
              </div>

              {/* Bottom White Footer Strip with Real Logo */}
              <div className="bg-white p-4 px-6 border-t border-zinc-200/80 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 relative shrink-0 flex items-center justify-center">
                    <Image
                      src={card.logo}
                      alt={card.title}
                      width={28}
                      height={28}
                      className="object-contain max-h-7"
                    />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-zinc-900 tracking-tight truncate">
                    {card.subTitle}
                  </span>
                </div>

                <div className="shrink-0">
                  <span className="inline-block px-4 py-1.5 rounded-full bg-black text-white text-xs font-semibold group-hover:bg-brand-red transition-colors shadow-sm">
                    View
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Highlight Banner: Managed FinOps & Cloud Savings */}
        <div className="p-8 rounded-3xl bg-zinc-900/40 hover:bg-zinc-900/60 border border-zinc-800/80 transition-all flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-red/15 flex items-center justify-center shrink-0">
              <DollarSign className="w-6 h-6 text-brand-red" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs sm:text-sm px-2.5 py-0.5 rounded font-semibold bg-emerald-500/15 text-emerald-400">
                  Avg 35% Savings
                </span>
              </div>
              <h4 className="text-xl font-bold text-white">
                Managed FinOps: Eliminate Cloud Waste & Optimize Monthly Invoices
              </h4>
              <p className="text-sm sm:text-base text-zinc-300 max-w-2xl mt-1 font-medium leading-relaxed">
                Stop overpaying for idle virtual machines, forgotten snapshots, and unreserved compute capacity. Our FinOps practitioners analyze your cloud invoices monthly.
              </p>
            </div>
          </div>

          <Link
            href="/managed-services/managed-finops"
            className="px-6 py-3.5 rounded-xl bg-zinc-900 hover:bg-brand-red text-white text-sm sm:text-base font-semibold transition-all whitespace-nowrap shadow-sm border border-zinc-800 hover:border-brand-red"
          >
            Learn About Managed FinOps
          </Link>
        </div>
      </div>
    </section>
  );
};
