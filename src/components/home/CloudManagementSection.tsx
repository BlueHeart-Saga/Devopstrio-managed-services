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
    <section className="py-20 bg-[#0c0c10] border-t border-border-subtle relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-red">
            Multi-Cloud Excellence
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 tracking-tight">
            Certified Cloud Operations Across Azure, AWS & Google Cloud
          </h2>
          <p className="text-sm sm:text-base text-text-secondary mt-3">
            Whether your workloads run on a single hyperscaler or an intricate hybrid multi-cloud estate, Devopstrio provides 24/7 proactive monitoring, infrastructure automation, and rigorous FinOps governance.
          </p>
        </div>

        {/* 3 Hyperscaler Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {clouds.map((cloud) => (
            <div
              key={cloud.name}
              className="p-8 rounded-2xl bg-card border border-border-subtle hover:border-brand-red/50 transition-all flex flex-col justify-between glow-hover group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/25 flex items-center justify-center">
                    <Cloud className="w-5 h-5 text-brand-red" />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-card-surface border border-border-subtle text-text-secondary">
                    {cloud.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-brand-red transition-colors mb-1">
                  {cloud.name}
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed mb-6">
                  {cloud.desc}
                </p>

                <div className="space-y-2 mb-6 pt-4 border-t border-border-subtle/70">
                  {cloud.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-text-primary">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-red" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href={cloud.href}
                className="text-xs font-bold text-brand-red hover:text-brand-red-hover flex items-center gap-1.5 transition-colors group/link"
              >
                Explore {cloud.name} Details
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
              </Link>
            </div>
          ))}
        </div>

        {/* Highlight Banner: Managed FinOps */}
        <div className="p-8 rounded-2xl bg-gradient-to-r from-card to-card-surface border border-border-subtle flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-brand-red/15 border border-brand-red/30 flex items-center justify-center shrink-0">
              <DollarSign className="w-6 h-6 text-brand-red" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-red">
                  Managed FinOps
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  Avg 35% Savings
                </span>
              </div>
              <h4 className="text-base font-bold text-white">
                Eliminate Cloud Waste & Optimize Monthly Invoices
              </h4>
              <p className="text-xs text-text-secondary max-w-2xl mt-1">
                Stop overpaying for idle virtual machines, forgotten snapshots, and unreserved compute capacity. Our FinOps practitioners analyze your cloud invoices monthly and execute automated rightsizing.
              </p>
            </div>
          </div>

          <Link
            href="/managed-services/managed-finops"
            className="px-6 py-3 rounded-xl bg-card-surface hover:bg-brand-red text-white text-xs font-bold border border-border-subtle hover:border-transparent transition-all whitespace-nowrap shadow-sm"
          >
            Learn About Managed FinOps
          </Link>
        </div>
      </div>
    </section>
  );
};
