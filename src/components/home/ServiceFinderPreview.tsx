"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  SlidersHorizontal, 
  ArrowRight, 
  Check, 
  ShieldAlert, 
  Cloud, 
  Monitor, 
  GitBranch, 
  Database,
  Building,
  RotateCcw
} from "lucide-react";

export const ServiceFinderPreview: React.FC = () => {
  const [challenge, setChallenge] = useState<string>("cloud-cost");
  const [size, setSize] = useState<string>("sme");
  const [tech, setTech] = useState<string>("azure");
  const [engagement, setEngagement] = useState<string>("fully-managed");

  const challenges = [
    { id: "it-outages", label: "IT Outages & User Support", icon: <Monitor className="w-4 h-4" /> },
    { id: "cloud-cost", label: "Cloud Costs & Sprawl", icon: <Cloud className="w-4 h-4" /> },
    { id: "cyber-risk", label: "Security & Cyber Essentials", icon: <ShieldAlert className="w-4 h-4" /> },
    { id: "devops-slow", label: "Slow CI/CD & Deployments", icon: <GitBranch className="w-4 h-4" /> },
  ];

  const sizes = [
    { id: "startup", label: "Startup (< 20 Users)" },
    { id: "sme", label: "SME (20 - 150 Users)" },
    { id: "mid-market", label: "Mid-Market (150 - 500)" },
    { id: "enterprise", label: "Enterprise (500+)" },
  ];

  const technologies = [
    { id: "azure", label: "Microsoft Azure & M365" },
    { id: "aws", label: "Amazon Web Services (AWS)" },
    { id: "gcp", label: "Google Cloud Platform" },
    { id: "hybrid", label: "Hybrid / On-Premise" },
  ];

  const getRecommendations = () => {
    if (challenge === "cloud-cost") {
      return [
        {
          title: "Managed FinOps & Cost Optimization",
          href: "/managed-services/managed-finops",
          desc: "Targeted 30%+ reduction in monthly cloud invoices through rightsizing & reservation governance.",
          tag: "Top Match",
        },
        {
          title: tech === "aws" ? "AWS Managed Services" : "Azure Managed Services",
          href: tech === "aws" ? "/managed-services/aws-managed-services" : "/managed-services/azure-managed-services",
          desc: "24/7 proactive cloud architecture, monitoring, and automated workload governance.",
          tag: "Recommended",
        },
      ];
    } else if (challenge === "it-outages") {
      return [
        {
          title: "Managed IT Services",
          href: "/managed-services/managed-it-services",
          desc: "End-to-end device management, out-of-hours patching, and 10-minute helpdesk SLAs.",
          tag: "Top Match",
        },
        {
          title: "Backup & Disaster Recovery",
          href: "/managed-services/backup-disaster-recovery",
          desc: "Immutable air-gapped backups with guaranteed sub-hour recovery time objectives.",
          tag: "Essential",
        },
      ];
    } else if (challenge === "cyber-risk") {
      return [
        {
          title: "Cyber Essentials Certification Support",
          href: "/managed-services/cyber-essentials-certification",
          desc: "UK accredited gap audit, remediation and verified certification submission.",
          tag: "Top Match",
        },
        {
          title: "Managed Cybersecurity (24/7 SOC & MDR)",
          href: "/managed-services/managed-cybersecurity",
          desc: "Round-the-clock telemetry surveillance and sub-15 minute threat containment.",
          tag: "Continuous Defense",
        },
      ];
    } else {
      return [
        {
          title: "Managed DevOps & Platform Engineering",
          href: "/managed-services/managed-devops",
          desc: "GitOps automation, automated CI/CD pipelines, and Kubernetes orchestration.",
          tag: "Top Match",
        },
        {
          title: "SRE & Observability Services",
          href: "/managed-services/sre-observability",
          desc: "99.99% uptime guarantee with distributed telemetry and error budget alerting.",
          tag: "Reliability",
        },
      ];
    }
  };

  const recommendations = getRecommendations();

  return (
    <section className="py-20 bg-[#0c0c10] border-y border-border-subtle relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-red/10 border border-brand-red/30 text-brand-red text-xs font-semibold mb-3">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Interactive Qualification Engine
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Find Your Ideal Managed Service Package
            </h2>
            <p className="text-sm text-text-secondary mt-2 max-w-xl">
              Answer 3 quick criteria below to see your customized managed technology architecture and service tier recommendations instantly.
            </p>
          </div>

          <Link
            href="/service-finder"
            className="self-start lg:self-auto text-xs font-semibold px-5 py-2.5 rounded-xl bg-card hover:bg-card-surface border border-border-subtle text-white flex items-center gap-2 transition-colors"
          >
            Launch Full 5-Step Service Finder
            <ArrowRight className="w-4 h-4 text-brand-red" />
          </Link>
        </div>

        {/* Interactive Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls (7 Cols) */}
          <div className="lg:col-span-7 space-y-6 bg-card p-6 sm:p-8 rounded-2xl border border-border-subtle">
            {/* Step 1: Challenge */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-white block mb-3">
                1. What is your primary technology challenge?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {challenges.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setChallenge(c.id)}
                    className={`p-3 rounded-xl border text-left text-xs font-medium flex items-center gap-2.5 transition-all ${
                      challenge === c.id
                        ? "bg-brand-red/15 border-brand-red text-white shadow-sm"
                        : "bg-card-surface border-border-subtle text-text-secondary hover:text-white hover:border-border-strong"
                    }`}
                  >
                    <div className={challenge === c.id ? "text-brand-red" : "text-text-muted"}>
                      {c.icon}
                    </div>
                    <span>{c.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Company Size */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-white block mb-3">
                2. What is your company size?
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {sizes.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSize(s.id)}
                    className={`p-2.5 rounded-xl border text-center text-xs font-medium transition-all ${
                      size === s.id
                        ? "bg-brand-red/15 border-brand-red text-white shadow-sm"
                        : "bg-card-surface border-border-subtle text-text-secondary hover:text-white"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Technology Stack */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-white block mb-3">
                3. What is your primary cloud or platform?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {technologies.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTech(t.id)}
                    className={`p-2.5 rounded-xl border text-left text-xs font-medium transition-all flex items-center justify-between ${
                      tech === t.id
                        ? "bg-brand-red/15 border-brand-red text-white shadow-sm"
                        : "bg-card-surface border-border-subtle text-text-secondary hover:text-white"
                    }`}
                  >
                    <span>{t.label}</span>
                    {tech === t.id && <Check className="w-3.5 h-3.5 text-brand-red" />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Real-time Recommendations Box (5 Cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-[#14141a] border border-brand-red/30 shadow-2xl relative">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-border-subtle">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-red">
                  Recommended Package
                </span>
                <h3 className="text-lg font-bold text-white">
                  Tailored Operations Solution
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setChallenge("cloud-cost");
                  setSize("sme");
                  setTech("azure");
                }}
                className="text-[11px] text-text-muted hover:text-white flex items-center gap-1 transition-colors"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            </div>

            <div className="space-y-4 mb-6">
              {recommendations.map((rec, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-card border border-border-subtle hover:border-brand-red/50 transition-colors"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <h4 className="text-sm font-bold text-white">{rec.title}</h4>
                    <span className="text-[10px] px-2 py-0.5 rounded font-semibold bg-brand-red/15 text-brand-red border border-brand-red/30">
                      {rec.tag}
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary leading-relaxed mb-3">
                    {rec.desc}
                  </p>
                  <Link
                    href={rec.href}
                    className="text-xs font-semibold text-brand-red hover:text-brand-red-hover flex items-center gap-1"
                  >
                    View Service Details <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-card-surface/70 border border-border-subtle/80 space-y-3">
              <div className="flex items-center justify-between text-xs text-white">
                <span>Estimated Support SLA:</span>
                <strong className="text-brand-red">P1 &lt; 15 Minutes (24/7)</strong>
              </div>
              <div className="flex items-center justify-between text-xs text-white">
                <span>Onboarding Timeline:</span>
                <strong className="text-white">7 to 14 Days Typical</strong>
              </div>
              <Link
                href="/request-consultation"
                className="w-full py-3 px-4 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold text-center block shadow-red-glow transition-all"
              >
                Schedule Free Solution Review
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
