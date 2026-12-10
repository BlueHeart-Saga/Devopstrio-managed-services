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
          href: "/finops-managed-services",
          desc: <>{"Targeted 20–40% reduction in monthly cloud invoices through "}<Link href="/cloud-cost-optimization-managed-services" className="contextual-internal-link">{"rightsizing & reservation governance"}</Link>{"."}</>,
          tag: "Top Match",
        },
        {
          title: tech === "aws" ? "AWS Managed Services" : "Azure Managed Services",
          href: tech === "aws" ? "/aws-managed-services" : "/azure-managed-services",
          desc: <>{"24/7 proactive "}<Link href="/cloud-architecture-review-managed-services" className="contextual-internal-link">{"cloud architecture"}</Link>{", monitoring, and automated "}<Link href="/cloud-governance-managed-services" className="contextual-internal-link">{"workload governance"}</Link>{"."}</>,
          tag: "Recommended",
        },
      ];
    } else if (challenge === "it-outages") {
      return [
        {
          title: "Managed IT Services",
          href: "/it-managed-services",
          desc: <>{"End-to-end "}<Link href="/device-lifecycle-managed-services" className="contextual-internal-link">{"device management"}</Link>{", out-of-hours patching, and 10-minute "}<Link href="/service-level-agreements" className="contextual-internal-link">{"helpdesk SLAs"}</Link>{"."}</>,
          tag: "Top Match",
        },
        {
          title: "Backup & Disaster Recovery",
          href: "/backup-disaster-recovery-managed-services",
          desc: <>{"Immutable "}<Link href="/backup-disaster-recovery-managed-services" className="contextual-internal-link">{"air-gapped backups"}</Link>{" with guaranteed sub-hour recovery time objectives."}</>,
          tag: "Essential",
        },
      ];
    } else if (challenge === "cyber-risk") {
      return [
        {
          title: "Cyber Essentials Certification Support",
          href: "/cyber-essentials-certification-managed-services",
          desc: "UK accredited gap audit, remediation and verified certification submission.",
          tag: "Top Match",
        },
        {
          title: "Managed Cybersecurity (24/7 SOC & MDR)",
          href: "/cybersecurity-managed-services",
          desc: <>{"Round-the-clock telemetry surveillance and sub-15 minute "}<Link href="/detection-response-managed-services" className="contextual-internal-link">{"threat containment"}</Link>{"."}</>,
          tag: "Continuous Defense",
        },
      ];
    } else {
      return [
        {
          title: "Managed DevOps & Platform Engineering",
          href: "/devops-managed-services",
          desc: <><Link href="/devops-managed-services" className="contextual-internal-link">{"GitOps automation"}</Link>{", "}<Link href="/ci-cd-pipeline-managed-services" className="contextual-internal-link">{"automated CI/CD pipelines"}</Link>{", and "}<Link href="/kubernetes-managed-services" className="contextual-internal-link">{"Kubernetes orchestration"}</Link>{"."}</>,
          tag: "Top Match",
        },
        {
          title: "SRE & Observability Services",
          href: "/sre-observability-managed-services",
          desc: <>{"99.99% uptime guarantee with "}<Link href="/cloud-observability-managed-services" className="contextual-internal-link">{"distributed telemetry"}</Link>{" and error budget alerting."}</>,
          tag: "Reliability",
        },
      ];
    }
  };

  const recommendations = getRecommendations();

  return (
    <section className="py-20 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Find Your Ideal Managed Service Package
            </h2>
            <p className="text-base sm:text-lg text-zinc-300 mt-2 max-w-xl font-semibold leading-relaxed">
              Answer 3 quick criteria below to see your customized managed technology architecture and service tier recommendations.
            </p>
          </div>

          <Link
            href="/service-finder"
            className="self-start lg:self-auto text-sm font-semibold px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white flex items-center gap-2 transition-colors"
          >
            Launch Full Service Finder
            <ArrowRight className="w-4 h-4 text-brand-red" />
          </Link>
        </div>

        {/* Interactive Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls (7 Cols) */}
          <div className="lg:col-span-7 space-y-6 bg-zinc-900/40 p-6 sm:p-8 rounded-2xl">
            {/* Step 1: Challenge */}
            <div>
              <label className="text-sm font-semibold text-white block mb-3">
                1. What is your primary technology challenge?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {challenges.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setChallenge(c.id)}
                    className={`p-3.5 rounded-xl text-left text-sm font-semibold flex items-center gap-3 transition-all ${
                      challenge === c.id
                        ? "bg-brand-red text-white shadow-sm"
                        : "bg-zinc-800/50 text-zinc-300 hover:text-white hover:bg-zinc-800"
                    }`}
                  >
                    <div>{c.icon}</div>
                    <span>{c.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Company Size */}
            <div>
              <label className="text-sm font-semibold text-white block mb-3">
                2. What is your company size?
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {sizes.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSize(s.id)}
                    className={`p-3 rounded-xl text-center text-sm font-semibold transition-all ${
                      size === s.id
                        ? "bg-brand-red text-white shadow-sm"
                        : "bg-zinc-800/50 text-zinc-300 hover:text-white hover:bg-zinc-800"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Technology Stack */}
            <div>
              <label className="text-sm font-semibold text-white block mb-3">
                3. What is your primary cloud or platform?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {technologies.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTech(t.id)}
                    className={`p-3 rounded-xl text-left text-sm font-semibold transition-all flex items-center justify-between ${
                      tech === t.id
                        ? "bg-brand-red text-white shadow-sm"
                        : "bg-zinc-800/50 text-zinc-300 hover:text-white hover:bg-zinc-800"
                    }`}
                  >
                    <span>{t.label}</span>
                    {tech === t.id && <Check className="w-4 h-4 text-white" />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Real-time Recommendations Box (5 Cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-zinc-900/60 shadow-2xl relative">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-zinc-800">
              <div>
                <h3 className="text-xl font-semibold text-white">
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
                className="text-xs sm:text-sm text-zinc-300 hover:text-white flex items-center gap-1 transition-colors font-semibold"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>

            <div className="space-y-4 mb-6">
              {recommendations.map((rec, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-zinc-800/40 hover:bg-zinc-800/70 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-base sm:text-lg font-bold text-white">{rec.title}</h4>
                    <span className="text-xs px-2.5 py-0.5 rounded font-semibold bg-brand-red/15 text-brand-red">
                      {rec.tag}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-3 font-semibold">
                    {rec.desc}
                  </p>
                  <Link
                    href={rec.href}
                    className="text-sm font-semibold text-brand-red hover:text-brand-red-hover flex items-center gap-1"
                  >
                    View Details <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-zinc-800/30 space-y-3">
              <div className="flex items-center justify-between text-sm sm:text-base text-white font-semibold">
                <span className="text-zinc-300 font-semibold">Guaranteed SLA:</span>
                <strong className="text-brand-red font-bold">Critical P1 &lt; 15 Minutes</strong>
              </div>
              <div className="flex items-center justify-between text-sm sm:text-base text-white font-semibold">
                <span className="text-zinc-300 font-semibold">Onboarding Timeline:</span>
                <strong className="text-white font-bold">7 to 14 Days</strong>
              </div>
              <Link
                href="/request-consultation"
                className="w-full py-3.5 px-4 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-sm font-semibold text-center block shadow-red-glow transition-all"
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
