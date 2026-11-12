"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  SlidersHorizontal, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  ShieldCheck, 
  Cloud, 
  Monitor, 
  GitBranch, 
  Database,
  Building,
  RotateCcw,
  Sparkles
} from "lucide-react";

export default function ServiceFinderPage() {
  const [step, setStep] = useState<number>(1);
  const [challenge, setChallenge] = useState<string>("");
  const [size, setSize] = useState<string>("");
  const [tech, setTech] = useState<string>("");
  const [engagement, setEngagement] = useState<string>("");

  const challenges = [
    { 
      id: "it-outages", 
      title: "IT Downtime & User Helpdesk", 
      desc: "Frequent employee laptop crashes, unmanaged updates, slow ticket responses, and remote workplace issues.",
      icon: <Monitor className="w-5 h-5 text-brand-red" />
    },
    { 
      id: "cloud-cost", 
      title: "Cloud Overspend & Governance", 
      desc: "Runaway monthly AWS/Azure/GCP bills, oversized virtual machines, idle storage, and lack of FinOps governance.",
      icon: <Cloud className="w-5 h-5 text-brand-red" />
    },
    { 
      id: "security", 
      title: "Cybersecurity & Compliance", 
      desc: "Ransomware concerns, lack of 24/7 SOC surveillance, needing UK Cyber Essentials or ISO 27001 accreditation.",
      icon: <ShieldCheck className="w-5 h-5 text-brand-red" />
    },
    { 
      id: "devops", 
      title: "DevOps & Release Velocity", 
      desc: "Manual deployment failures, container orchestration complexity (Kubernetes), and developer bottlenecks.",
      icon: <GitBranch className="w-5 h-5 text-brand-red" />
    },
  ];

  const sizes = [
    { id: "startup", title: "Startup / Seed", desc: "1 - 19 team members. Need agile, low-overhead cloud foundations." },
    { id: "sme", title: "SME / Growing Business", desc: "20 - 99 team members. Need all-inclusive outsourced IT & cybersecurity." },
    { id: "mid-market", title: "Mid-Market", desc: "100 - 499 team members. Need co-managed IT augmenting internal staff." },
    { id: "enterprise", title: "Enterprise", desc: "500+ global workforce. Need dedicated multi-cloud SRE pods & 24/7 SOC." },
  ];

  const technologies = [
    { id: "azure", title: "Microsoft Azure & M365", desc: "Enterprise cloud workloads, Intune MDM, Entra ID, and Windows virtual desktops." },
    { id: "aws", title: "Amazon Web Services (AWS)", desc: "EKS container clusters, RDS/Aurora databases, S3, and serverless Lambda." },
    { id: "gcp", title: "Google Cloud Platform", desc: "Google Kubernetes Engine (GKE), BigQuery analytics, and Vertex AI infrastructure." },
    { id: "hybrid", title: "Hybrid / On-Premise", desc: "Co-location data centers, physical Linux/Windows server racks, and local storage arrays." },
  ];

  const engagements = [
    { id: "fully-managed", title: "Fully Managed Operations", desc: "Complete end-to-end responsibility under 24/7 SLAs. Ideal for peace of mind." },
    { id: "co-managed", title: "Co-Managed IT & SRE Pod", desc: "Collaborate with your existing IT staff, providing out-of-hours coverage and senior escalation." },
    { id: "advisory", title: "Project & Strategy Retainer", desc: "Cloud architecture review, Cyber Essentials readiness audit, or FinOps waste reduction." },
  ];

  const getResults = () => {
    const list = [];
    if (challenge === "cloud-cost") {
      list.push({
        title: "Managed FinOps & Cloud Cost Optimization",
        href: "/managed-services/managed-finops",
        badge: "Highest Savings Impact",
        desc: "Slash your cloud invoice by 30% to 45% with continuous architectural rightsizing and reservation governance.",
      });
      list.push({
        title: tech === "aws" ? "AWS Managed Services" : "Azure Managed Services",
        href: tech === "aws" ? "/managed-services/aws-managed-services" : "/managed-services/azure-managed-services",
        badge: "Primary Platform",
        desc: "24/7 proactive cloud administration, security policy enforcement, and infrastructure as code automation.",
      });
    } else if (challenge === "it-outages") {
      list.push({
        title: "Managed IT Services",
        href: "/managed-services/managed-it-services",
        badge: "Core Solution",
        desc: "All-inclusive endpoint management, zero-touch Intune provisioning, silent out-of-hours patching, and 10-minute helpdesk SLAs.",
      });
      list.push({
        title: "Backup & Disaster Recovery (DRaaS)",
        href: "/managed-services/backup-disaster-recovery",
        badge: "Business Continuity",
        desc: "Immutable air-gapped backups protecting your emails, workstations, and servers with sub-1 hour RTO.",
      });
    } else if (challenge === "security") {
      list.push({
        title: "Cyber Essentials & Plus Certification Support",
        href: "/managed-services/cyber-essentials-certification",
        badge: "UK Compliance",
        desc: "Full technical gap analysis, firewall configuration, multi-factor enforcement, and certified submission guidance.",
      });
      list.push({
        title: "Managed Cybersecurity (24/7 SOC & MDR)",
        href: "/managed-services/managed-cybersecurity",
        badge: "Always-On Defense",
        desc: "Round-the-clock behavioral surveillance across endpoints and cloud identities with sub-15 minute threat isolation.",
      });
    } else {
      list.push({
        title: "Managed DevOps & Platform Engineering",
        href: "/managed-services/managed-devops",
        badge: "Velocity & Scale",
        desc: "Automated GitOps pipelines, blue/green deployment workflows, and container infrastructure management.",
      });
      list.push({
        title: "SRE & Observability Services",
        href: "/managed-services/sre-observability",
        badge: "99.99% Uptime",
        desc: "Distributed tracing, error budget alerting, synthetic user monitoring, and follow-the-sun on-call response.",
      });
    }
    return list;
  };

  const results = getResults();

  const reset = () => {
    setStep(1);
    setChallenge("");
    setSize("");
    setTech("");
    setEngagement("");
  };

  return (
    <div className="py-16 md:py-24 bg-black min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Managed Services Finder
          </h1>
          <p className="text-base text-zinc-300 max-w-xl mx-auto leading-relaxed">
            Discover the ideal managed technology operations architecture and service package for your specific business requirements.
          </p>

          {/* Progress Indicator */}
          <div className="flex items-center justify-center gap-2 pt-4">
            {[1, 2, 3, 4, 5].map((s) => (
              <div
                key={s}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  step === s 
                    ? "w-10 bg-brand-red" 
                    : step > s 
                    ? "w-6 bg-emerald-500" 
                    : "w-6 bg-zinc-800"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Step 1: Challenge */}
        {step === 1 && (
          <div className="p-8 rounded-2xl bg-zinc-900/40 space-y-6 animate-in fade-in">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              What is your primary operational challenge?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {challenges.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setChallenge(c.id)}
                  className={`p-5 rounded-2xl text-left transition-all ${
                    challenge === c.id
                      ? "bg-zinc-800 ring-2 ring-brand-red text-white"
                      : "bg-zinc-900/60 text-zinc-300 hover:bg-zinc-800/80 hover:text-white"
                  }`}
                >
                  <div className="mb-3">{c.icon}</div>
                  <h3 className="text-base font-semibold text-white mb-1">{c.title}</h3>
                  <p className="text-sm text-zinc-300 font-semibold leading-relaxed">{c.desc}</p>
                </button>
              ))}
            </div>

            <div className="flex justify-end pt-4">
              <button
                type="button"
                disabled={!challenge}
                onClick={() => setStep(2)}
                className="px-6 py-3 rounded-xl bg-brand-red hover:bg-brand-red-hover disabled:opacity-40 text-white font-semibold text-sm flex items-center gap-2 transition-all"
              >
                Continue to Company Size <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Size */}
        {step === 2 && (
          <div className="p-8 rounded-2xl bg-zinc-900/40 space-y-6 animate-in fade-in">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              What is your company or user workforce scale?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sizes.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSize(s.id)}
                  className={`p-5 rounded-2xl text-left transition-all ${
                    size === s.id
                      ? "bg-zinc-800 ring-2 ring-brand-red text-white"
                      : "bg-zinc-900/60 text-zinc-300 hover:bg-zinc-800/80 hover:text-white"
                  }`}
                >
                  <h3 className="text-base font-semibold text-white mb-1">{s.title}</h3>
                  <p className="text-sm text-zinc-300 font-semibold leading-relaxed">{s.desc}</p>
                </button>
              ))}
            </div>

            <div className="flex justify-between pt-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-sm font-semibold flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button
                type="button"
                disabled={!size}
                onClick={() => setStep(3)}
                className="px-6 py-3 rounded-xl bg-brand-red hover:bg-brand-red-hover disabled:opacity-40 text-white font-semibold text-sm flex items-center gap-2 transition-all"
              >
                Continue to Platform Stack <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Tech */}
        {step === 3 && (
          <div className="p-8 rounded-2xl bg-zinc-900/40 space-y-6 animate-in fade-in">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              What is your primary platform or cloud estate?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {technologies.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTech(t.id)}
                  className={`p-5 rounded-2xl text-left transition-all ${
                    tech === t.id
                      ? "bg-zinc-800 ring-2 ring-brand-red text-white"
                      : "bg-zinc-900/60 text-zinc-300 hover:bg-zinc-800/80 hover:text-white"
                  }`}
                >
                  <h3 className="text-base font-semibold text-white mb-1">{t.title}</h3>
                  <p className="text-sm text-zinc-300 font-semibold leading-relaxed">{t.desc}</p>
                </button>
              ))}
            </div>

            <div className="flex justify-between pt-4">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-sm font-semibold flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button
                type="button"
                disabled={!tech}
                onClick={() => setStep(4)}
                className="px-6 py-3 rounded-xl bg-brand-red hover:bg-brand-red-hover disabled:opacity-40 text-white font-semibold text-sm flex items-center gap-2 transition-all"
              >
                Continue to Engagement Model <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Engagement Model */}
        {step === 4 && (
          <div className="p-8 rounded-2xl bg-zinc-900/40 space-y-6 animate-in fade-in">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              What support structure do you prefer?
            </h2>

            <div className="space-y-3">
              {engagements.map((e) => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => setEngagement(e.id)}
                  className={`w-full p-5 rounded-2xl text-left transition-all ${
                    engagement === e.id
                      ? "bg-zinc-800 ring-2 ring-brand-red text-white"
                      : "bg-zinc-900/60 text-zinc-300 hover:bg-zinc-800/80 hover:text-white"
                  }`}
                >
                  <h3 className="text-base font-semibold text-white mb-1">{e.title}</h3>
                  <p className="text-sm text-zinc-300 font-semibold leading-relaxed">{e.desc}</p>
                </button>
              ))}
            </div>

            <div className="flex justify-between pt-4">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="px-5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-sm font-semibold flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button
                type="button"
                disabled={!engagement}
                onClick={() => setStep(5)}
                className="px-8 py-3 rounded-xl bg-brand-red hover:bg-brand-red-hover disabled:opacity-40 text-white font-semibold text-sm flex items-center gap-2 transition-all"
              >
                View Recommendations <Sparkles className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 5: Results */}
        {step === 5 && (
          <div className="p-8 rounded-2xl bg-zinc-900/40 space-y-8 animate-in fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800/50">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  Your Recommended Managed Services Package
                </h2>
              </div>
              <button
                type="button"
                onClick={reset}
                className="text-sm font-semibold text-zinc-300 hover:text-white flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-4 h-4" /> Start Over
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {results.map((r, i) => (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-zinc-900/60 hover:bg-zinc-900/90 transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-brand-red/15 text-brand-red mb-3 inline-block">
                      {r.badge}
                    </span>
                    <h3 className="text-lg font-semibold text-white mb-2">{r.title}</h3>
                    <p className="text-sm text-zinc-300 font-semibold leading-relaxed mb-6">{r.desc}</p>
                  </div>

                  <Link
                    href={r.href}
                    className="text-sm font-semibold text-brand-red hover:text-brand-red-hover flex items-center gap-1.5"
                  >
                    Explore Service Details <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>

            {/* SLA & Engagement Summary */}
            <div className="p-6 rounded-2xl bg-zinc-900/60 space-y-4">
              <h4 className="text-base font-semibold text-white">Your Service Level Architecture</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-zinc-300">Target Response SLA:</p>
                  <p className="font-semibold text-brand-red mt-1">P1 &lt; 15 Minutes (24/7)</p>
                </div>
                <div>
                  <p className="text-zinc-300">Uptime Availability:</p>
                  <p className="font-semibold text-white mt-1">99.99% Contractual SLA</p>
                </div>
                <div>
                  <p className="text-zinc-300">Onboarding Window:</p>
                  <p className="font-semibold text-white mt-1">1 to 2 Weeks Zero-Disruption</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
              <Link
                href="/request-consultation"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-sm font-semibold text-center transition-all"
              >
                Schedule Consultation on This Solution
              </Link>

              <Link
                href="/request-it-assessment"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-semibold text-center transition-all"
              >
                Request Free Infrastructure Audit
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
