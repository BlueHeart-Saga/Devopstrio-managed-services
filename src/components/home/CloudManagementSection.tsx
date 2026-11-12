import React from "react";
import Link from "next/link";
import { 
  Cloud, 
  ArrowRight, 
  CheckCircle2, 
  DollarSign, 
  ShieldCheck, 
  Layers 
} from "lucide-react";

export const CloudManagementSection: React.FC = () => {
  const clouds = [
    {
      name: "Microsoft Azure",
      role: "Solutions Partner",
      href: "/managed-services/azure-managed-services",
      desc: "Certified Azure operations covering AKS container clusters, Azure SQL, Defender for Cloud security, and Azure Virtual Desktop.",
      features: ["Azure Kubernetes (AKS)", "Azure Landing Zones", "Microsoft Sentinel SIEM", "Azure FinOps Optimization"],
      badge: "Microsoft Partner",
    },
    {
      name: "Amazon Web Services (AWS)",
      role: "DevOps & Cloud Partner",
      href: "/managed-services/aws-managed-services",
      desc: "High-availability AWS operations covering Amazon EKS, Aurora DB, serverless Lambda architectures, and multi-region failovers.",
      features: ["Amazon EKS Operations", "Well-Architected Reviews", "AWS Graviton Migrations", "Automated Multi-AZ Drills"],
      badge: "AWS Certified",
    },
    {
      name: "Google Cloud (GCP)",
      role: "Cloud Partner",
      href: "/managed-services/google-cloud-managed-services",
      desc: "Cloud-native infrastructure management for Google Kubernetes Engine (GKE), BigQuery analytics platforms, and Anthos multi-cloud.",
      features: ["Google Kubernetes Engine", "BigQuery Infrastructure", "Vertex AI & GPU Ops", "VPC Network Peering"],
      badge: "GCP Certified",
    },
  ];

  return (
    <section className="py-20 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Certified Cloud Operations Across Azure, AWS & Google Cloud
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 mt-3 font-semibold leading-relaxed">
            Proactive 24/7 monitoring, infrastructure automation, and rigorous FinOps governance for single or multi-cloud estates.
          </p>
        </div>

        {/* 3 Hyperscaler Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {clouds.map((cloud) => (
            <div
              key={cloud.name}
              className="p-8 rounded-2xl bg-zinc-900/40 hover:bg-zinc-900/70 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-red/10 flex items-center justify-center">
                    <Cloud className="w-5 h-5 text-brand-red" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold px-2.5 py-0.5 rounded bg-zinc-800 text-zinc-200">
                    {cloud.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-brand-red transition-colors mb-1">
                  {cloud.name}
                </h3>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6 font-semibold">
                  {cloud.desc}
                </p>

                <div className="space-y-3 mb-6 pt-4 border-t border-zinc-850">
                  {cloud.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-sm sm:text-base text-zinc-200 font-semibold">
                      <CheckCircle2 className="w-4 h-4 text-brand-red shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href={cloud.href}
                className="text-sm sm:text-base font-semibold text-brand-red hover:text-brand-red-hover flex items-center gap-1.5 transition-colors group/link"
              >
                Explore {cloud.name} Details
                <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
              </Link>
            </div>
          ))}
        </div>

        {/* Highlight Banner: Managed FinOps */}
        <div className="p-8 rounded-2xl bg-zinc-900/40 hover:bg-zinc-900/60 transition-all flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-brand-red/15 flex items-center justify-center shrink-0">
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
              <p className="text-sm sm:text-base text-zinc-300 max-w-2xl mt-1 font-semibold leading-relaxed">
                Stop overpaying for idle virtual machines, forgotten snapshots, and unreserved compute capacity. Our FinOps practitioners analyze your cloud invoices monthly.
              </p>
            </div>
          </div>

          <Link
            href="/managed-services/managed-finops"
            className="px-6 py-3.5 rounded-xl bg-zinc-900 hover:bg-brand-red text-white text-sm sm:text-base font-semibold transition-all whitespace-nowrap shadow-sm"
          >
            Learn About Managed FinOps
          </Link>
        </div>
      </div>
    </section>
  );
};
