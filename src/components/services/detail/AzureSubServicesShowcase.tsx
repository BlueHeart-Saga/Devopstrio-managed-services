"use client";

import React from "react";
import Link from "next/link";
import { serviceHref } from "@/lib/serviceUrls";
import {
  Compass,
  Monitor,
  ArrowRightCircle,
  TrendingDown,
  Cpu,
  Shield,
  ArrowRight,
  CheckCircle2,
  Cloud,
  Sparkles,
} from "lucide-react";

interface AzureSubServicesShowcaseProps {
  currentSlug?: string;
  isParentPage?: boolean;
}

export const AZURE_SUB_SERVICES = [
  {
    slug: "azure-consulting-services",
    title: "Azure Consulting & Strategy Advisory",
    badge: "Cloud Adoption Framework",
    icon: Compass,
    shortDescription:
      "Strategic Well-Architected Framework reviews, Microsoft CAF Enterprise Landing Zones, cloud migration roadmaps, and fractional vCTO advisory.",
    tags: ["Well-Architected Review", "Landing Zone IaC", "Cloud Strategy Roadmap", "vCTO Advisory"],
    highlight: "Enterprise Architecture",
  },
  {
    slug: "azure-virtual-desktop",
    title: "Azure Virtual Desktop (AVD) Managed Services",
    badge: "Enterprise Cloud VDI",
    icon: Monitor,
    shortDescription:
      "Enterprise Windows 11 multi-session virtual desktops, FSLogix profile caching on Azure Files, GPU workstation pools, and dynamic auto-scaling.",
    tags: ["Windows 11 Multi-Session", "FSLogix Cloud Cache", "50%+ Auto-Scaling Savings", "Zero-Trust Endpoint MFA"],
    highlight: "Remote Workforce",
  },
  {
    slug: "azure-cloud-migration",
    title: "Azure Cloud Migration & Modernisation",
    badge: "Zero-Downtime Cutover",
    icon: ArrowRightCircle,
    shortDescription:
      "De-risk workload migration from VMware, Hyper-V, AWS, or co-lo into Azure with agentless discovery, live replication, and database re-platforming.",
    tags: ["VMware to Azure", "Database Re-platforming", "App Containerisation", "Zero-Loss Cutover SLA"],
    highlight: "Migration Factory",
  },
  {
    slug: "azure-finops-optimization",
    title: "Azure FinOps & Cloud Cost Optimisation",
    badge: "Guaranteed 25-45% Savings",
    icon: TrendingDown,
    shortDescription:
      "FinOps Foundation-certified cost engineering. Eliminate zombie disks, rightsize compute, schedule dev/test shutdowns, and govern Reservations.",
    tags: ["Compute Rightsizing", "Reservation Governance", "Zombie Resource Purge", "Spend Anomaly Alerts"],
    highlight: "Cost Reduction",
  },
  {
    slug: "azure-kubernetes-aks",
    title: "Azure Kubernetes Service (AKS) Operations",
    badge: "Production Cloud-Native",
    icon: Cpu,
    shortDescription:
      "24/7 managed AKS cluster operations, automated zero-downtime version upgrades, GitOps continuous delivery via ArgoCD, and KEDA autoscaling.",
    tags: ["CKA Certified Operations", "Zero-Downtime Upgrades", "GitOps via ArgoCD/Flux", "KEDA Auto-Scaling"],
    highlight: "Microservices",
  },
  {
    slug: "azure-security-governance",
    title: "Azure Security, Microsoft Sentinel & Governance",
    badge: "Microsoft Sentinel 24/7 SOC",
    icon: Shield,
    shortDescription:
      "End-to-end cloud threat detection with Microsoft Sentinel SIEM/SOAR, Defender for Cloud CSPM, Entra ID Zero-Trust, and ISO 27001 audit compliance.",
    tags: ["24/7 Sentinel Cloud SOC", "Defender for Cloud CSPM", "Entra ID Zero-Trust", "ISO 27001 & Cyber Essentials"],
    highlight: "Cloud Security",
  },
];

export function AzureSubServicesShowcase({
  currentSlug = "azure-managed-services",
  isParentPage = true,
}: AzureSubServicesShowcaseProps) {
  return (
    <section className="relative py-20 bg-black border-y border-zinc-800/80 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-rose-600/10 via-rose-500/5 to-transparent blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-24 right-10 w-96 h-96 bg-blue-600/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-normal tracking-widest uppercase mb-5">
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            <span>Microsoft Solutions Partner Ecosystem</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-wide text-white mb-5 leading-tight">
            {isParentPage
              ? "Specialized Azure Managed Services & Consulting Practices"
              : "Explore Dedicated Azure Practices & Sub-Services"}
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed tracking-wide">
            {isParentPage
              ? "Devopstrio delivers end-to-end Microsoft Azure lifecycle engineering. Beyond general management, explore our specialized commercial practices designed for high-scale enterprise workloads."
              : "Seamlessly navigate our specialized Microsoft Azure practices, each supported by certified Solutions Architects, strict SLAs, and 24/7 follow-the-sun SRE operations."}
          </p>
        </div>

        {/* Sub-services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {AZURE_SUB_SERVICES.map((practice) => {
            const Icon = practice.icon;
            const isCurrent = currentSlug === practice.slug;

            return (
              <div
                key={practice.slug}
                className={`group relative rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                  isCurrent
                    ? "bg-zinc-950/90 border-2 border-rose-500/80 shadow-[0_0_30px_rgba(244,63,94,0.2)]"
                    : "bg-zinc-950/80 border border-zinc-800/80 hover:border-rose-500/40 hover:bg-zinc-900/40 hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
                }`}
              >
                <div>
                  {/* Top bar with Icon & Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${
                        isCurrent
                          ? "bg-rose-500/20 text-rose-400 border border-rose-500/40"
                          : "bg-zinc-900 text-zinc-300 border border-zinc-800 group-hover:bg-rose-500/10 group-hover:text-rose-400 group-hover:border-rose-500/20"
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-normal uppercase tracking-wider px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 group-hover:border-zinc-700">
                      {practice.badge}
                    </span>
                  </div>

                  {/* Title & Tag */}
                  <div className="mb-3">
                    <div className="text-xs font-normal text-rose-400 tracking-wider uppercase mb-1">
                      {practice.highlight}
                    </div>
                    <h3 className="text-2xl font-light text-white tracking-wide group-hover:text-rose-100 transition-colors">
                      <Link
                        href={serviceHref(practice.slug)}
                        className="hover:underline focus:outline-none"
                      >
                        {practice.title}
                      </Link>
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-zinc-300 text-sm font-light leading-relaxed mb-6">
                    {practice.shortDescription}
                  </p>

                  {/* Feature Tags */}
                  <div className="space-y-2.5 mb-8">
                    {practice.tags.map((tag) => (
                      <div
                        key={tag}
                        className="flex items-center text-sm font-light text-zinc-300 gap-2.5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-rose-400 flex-shrink-0" />
                        <span>{tag}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer CTA */}
                <div className="pt-5 border-t border-zinc-800/80">
                  {isCurrent ? (
                    <div className="flex items-center justify-between text-xs font-normal tracking-wide text-rose-400 uppercase">
                      <span>Currently Viewing Practice</span>
                      <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                    </div>
                  ) : (
                    <Link
                      href={serviceHref(practice.slug)}
                      className="inline-flex items-center justify-between w-full text-sm font-normal text-zinc-300 hover:text-white group/btn tracking-wide"
                    >
                      <span>Explore Azure Practice</span>
                      <span className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover/btn:bg-rose-500 group-hover/btn:text-white group-hover/btn:border-rose-400 transition-all duration-200">
                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
                      </span>
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Global Azure Overview link if on sub-page */}
        {!isParentPage && (
          <div className="mt-12 text-center">
            <Link
              href={serviceHref("azure-managed-services")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 hover:border-zinc-700 text-sm font-medium text-zinc-300 hover:text-white transition-all shadow-sm"
            >
              <Cloud className="w-4 h-4 text-rose-400" />
              <span>Back to Master Microsoft Azure Managed Services Overview</span>
              <ArrowRight className="w-3.5 h-3.5 text-zinc-400" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
