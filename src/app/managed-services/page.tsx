import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { servicesData } from "@/data/servicesData";
import { ArrowRight, SlidersHorizontal, ShieldCheck, CheckCircle2 } from "lucide-react";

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
    <div className="bg-[#09090b] min-h-screen py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-red">
            Global Service Catalogue
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Complete Managed Services Portfolio
          </h1>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            Discover our comprehensive suite of managed technology operations designed to keep your business secure, resilient, and optimized for scale.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/service-finder"
              className="px-6 py-3 rounded-xl bg-card hover:bg-card-surface border border-border-subtle text-white text-xs font-semibold flex items-center gap-2 transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4 text-brand-red" />
              Not sure where to start? Try Service Finder
            </Link>
            <Link
              href="/request-it-assessment"
              className="px-6 py-3 rounded-xl bg-brand-red/15 hover:bg-brand-red/25 border border-brand-red/30 text-brand-red text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
              Request Free IT Assessment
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
                <div className="border-b border-border-subtle pb-4">
                  <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-red" />
                    {cat.name}
                  </h2>
                  <p className="text-xs text-text-secondary mt-1">{cat.tagline}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/managed-services/${service.slug}`}
                      className="p-6 rounded-2xl bg-card border border-border-subtle hover:border-brand-red/50 transition-all flex flex-col justify-between glow-hover group"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-card-surface border border-border-subtle text-text-secondary">
                            {service.slaTier.split(" - ")[0]}
                          </span>
                          {service.badge && (
                            <span className="text-[9px] px-1.5 py-0.5 rounded font-semibold bg-brand-red/10 text-brand-red border border-brand-red/25">
                              {service.badge}
                            </span>
                          )}
                        </div>

                        <h3 className="text-base font-bold text-white group-hover:text-brand-red transition-colors mb-2">
                          {service.title}
                        </h3>

                        <p className="text-xs text-text-secondary leading-relaxed mb-6 line-clamp-3">
                          {service.shortDescription}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-border-subtle/50 flex items-center justify-between text-xs font-semibold text-brand-red">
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
