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
    <div className="bg-black min-h-screen py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Complete Managed Services Portfolio
          </h1>
          <p className="text-base text-zinc-300 leading-relaxed font-semibold">
            Comprehensive suite of managed technology operations designed to keep your business secure, resilient, and optimized for scale.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/service-finder"
              className="px-6 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-semibold flex items-center gap-2 transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4 text-brand-red" />
              Try Service Finder
            </Link>
            <Link
              href="/request-it-assessment"
              className="px-6 py-3.5 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-sm font-semibold flex items-center gap-2 shadow-red-glow transition-colors"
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
                <div className="border-b border-zinc-850 pb-4">
                  <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-red" />
                    {cat.name}
                  </h2>
                  <p className="text-sm text-zinc-300 mt-1 font-semibold">{cat.tagline}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/managed-services/${service.slug}`}
                      className="p-6 rounded-2xl bg-zinc-900/40 hover:bg-zinc-900/70 transition-all flex flex-col justify-between group"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-zinc-800 text-zinc-300">
                            {service.slaTier.split(" - ")[0]}
                          </span>
                          {service.badge && (
                            <span className="text-xs px-2 py-0.5 rounded font-semibold bg-brand-red/15 text-brand-red">
                              {service.badge}
                            </span>
                          )}
                        </div>

                        <h3 className="text-xl font-semibold text-white group-hover:text-brand-red transition-colors mb-2">
                          {service.title}
                        </h3>

                        <p className="text-sm text-zinc-300 font-semibold leading-relaxed mb-6 line-clamp-2">
                          {service.shortDescription}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-zinc-850 flex items-center justify-between text-sm font-semibold text-brand-red">
                        <span>Explore Capabilities</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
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
