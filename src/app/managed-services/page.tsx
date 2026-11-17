import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { servicesData } from "@/data/servicesData";
import { ArrowRight, SlidersHorizontal, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Managed Technology Services Catalogue | Devopstrio",
  description:
    "Explore Devopstrio's complete managed technology services catalogue: workplace IT, Microsoft Azure, AWS, Google Cloud, DevOps, Kubernetes, 24/7 SOC, and disaster recovery.",
  alternates: {
    canonical: "/managed-services",
  },
};

export default function ManagedServicesHubPage() {
  const categories = [
    { id: "it-management", name: "Workplace IT & Support", tagline: "End-to-end device management, 10-minute helpdesk SLAs, and user onboarding." },
    { id: "cloud", name: "Multi-Cloud & FinOps Operations", tagline: "Certified Azure, AWS, and GCP cloud architecture, telemetry, and 30%+ cost optimization." },
    { id: "cybersecurity", name: "Managed Cybersecurity & SOC", tagline: "24/7 human-led SOC surveillance, MDR containment, and UK Cyber Essentials certification." },
    { id: "devops", name: "DevOps, Containers & SRE", tagline: "Platform engineering, automated GitOps CI/CD pipelines, Kubernetes, and 99.99% uptime." },
    { id: "infrastructure", name: "Infrastructure & Business Continuity", tagline: "Resilient server fleets, SD-WAN networks, 24/7 DBAs, and immutable cloud disaster recovery." },
    { id: "ai-ops", name: "Managed AI & Automation Ops", tagline: "Operational excellence for enterprise LLMs, GPU clusters, vector databases, and guardrails." },
  ];

  return (
    <div className="bg-black min-h-screen py-16 md:py-24 text-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light text-white tracking-wide leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            Complete Managed <span className="font-normal text-rose-500">Services Portfolio</span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed font-normal max-w-2xl mx-auto">
            Comprehensive suite of managed technology operations designed to keep your business secure, resilient, and optimized for scale.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/service-finder"
              className="px-6 py-3 rounded-full bg-zinc-900 hover:bg-zinc-800 text-white text-xs sm:text-sm font-medium border border-white/10 flex items-center gap-2 transition-all"
            >
              <SlidersHorizontal className="w-4 h-4 text-rose-500" />
              Try Service Finder
            </Link>
            <Link
              href="/request-it-assessment"
              className="px-6 py-3 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-semibold shadow-[0_0_20px_rgba(225,29,72,0.35)] flex items-center gap-2 transition-all"
            >
              <ShieldCheck className="w-4 h-4" />
              Request Free Assessment
            </Link>
          </div>
        </div>

        {/* Categories Sections */}
        <div className="space-y-16">
          {categories.map((cat) => {
            const items = servicesData.filter((s) => s.category === cat.id);
            if (items.length === 0) return null;

            return (
              <div key={cat.id} className="space-y-6">
                <div className="border-b border-white/[0.08] pb-4">
                  <h2 className="text-2xl sm:text-3xl font-light text-white tracking-wide flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    {cat.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-1 font-normal">{cat.tagline}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/managed-services/${service.slug}`}
                      className="p-6 rounded-2xl bg-zinc-950/70 border border-white/[0.08] hover:border-zinc-700/80 hover:bg-zinc-900/60 transition-all flex flex-col justify-between group"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/[0.04] text-zinc-300 border border-white/[0.06]">
                            {service.slaTier.split(" - ")[0]}
                          </span>
                          {service.badge && (
                            <span className="text-[11px] px-2.5 py-0.5 rounded-full font-semibold bg-rose-500/15 text-rose-400 border border-rose-500/30">
                              {service.badge}
                            </span>
                          )}
                        </div>

                        <h3 className="text-lg sm:text-xl font-light text-white tracking-wide group-hover:text-rose-400 transition-colors mb-2">
                          {service.title}
                        </h3>

                        <p className="text-sm text-zinc-400 font-normal leading-relaxed mb-6 line-clamp-2">
                          {service.shortDescription}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs sm:text-sm font-semibold text-rose-500 group-hover:text-rose-400">
                        <span>Explore Capabilities</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
