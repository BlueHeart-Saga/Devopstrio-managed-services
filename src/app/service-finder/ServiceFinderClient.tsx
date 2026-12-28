"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  ArrowRight, 
  ArrowLeft, 
  ShieldCheck, 
  Cloud, 
  Monitor, 
  GitBranch, 
  RotateCcw, 
  Sparkles 
} from "lucide-react";

export default function ServiceFinderClient() {
  const [step, setStep] = useState<number>(1);
  const [challenge, setChallenge] = useState<string>("");
  const [size, setSize] = useState<string>("");
  const [tech, setTech] = useState<string>("");
  const [engagement, setEngagement] = useState<string>("");
  // True when the visitor arrived from a size card (?size=…): the size question is already answered.
  const [sizePreset, setSizePreset] = useState(false);
  const router = useRouter();

  const challenges = [
    { 
      id: "it-outages", 
      title: "IT Downtime & User Helpdesk", 
      desc: "Frequent employee laptop crashes, unmanaged updates, slow ticket responses, and remote workplace issues.",
      icon: <Monitor className="w-5 h-5 text-rose-500" />
    },
    { 
      id: "cloud-cost", 
      title: "Cloud Overspend & Governance", 
      desc: "Runaway monthly AWS/Azure/GCP bills, oversized virtual machines, idle storage, and lack of FinOps governance.",
      icon: <Cloud className="w-5 h-5 text-rose-500" />
    },
    { 
      id: "security", 
      title: "Cybersecurity & Compliance", 
      desc: "Ransomware concerns, lack of 24/7 SOC surveillance, needing UK Cyber Essentials or ISO 27001 accreditation.",
      icon: <ShieldCheck className="w-5 h-5 text-rose-500" />
    },
    { 
      id: "devops", 
      title: "DevOps & Release Velocity", 
      desc: "Manual deployment failures, container orchestration complexity (Kubernetes), and developer bottlenecks.",
      icon: <GitBranch className="w-5 h-5 text-rose-500" />
    },
  ];

  const sizes = [
    { id: "startup", title: "Startup / Seed", desc: "1 - 19 team members. Need agile, low-overhead cloud foundations." },
    { id: "sme", title: "SME / Growing Business", desc: "20 - 99 team members. Need all-inclusive outsourced IT & cybersecurity." },
    { id: "mid-market", title: "Mid-Market", desc: "100 - 499 team members. Need co-managed IT augmenting internal staff." },
    { id: "enterprise", title: "Enterprise", desc: "500+ global workforce. Need dedicated multi-cloud SRE pods & 24/7 SOC." },
  ];

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("size");
    if (wanted && ["startup", "sme", "mid-market", "enterprise"].includes(wanted)) {
      setSize(wanted);
      setSizePreset(true);
    }
  }, []);

  const leave = () => {
    if (window.history.length > 1) router.back();
    else router.push("/");
  };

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
        href: "/finops-managed-services",
        badge: "Highest Savings Impact",
        desc: "Slash your cloud invoice by 30% to 45% with continuous architectural rightsizing and reservation governance.",
      });
      list.push({
        title: tech === "aws" ? "AWS Managed Services" : "Azure Managed Services",
        href: tech === "aws" ? "/aws-managed-services" : "/azure-managed-services",
        badge: "Primary Platform",
        desc: "24/7 proactive cloud administration, security policy enforcement, and infrastructure as code automation.",
      });
    } else if (challenge === "it-outages") {
      list.push({
        title: "Managed IT Services",
        href: "/it-managed-services",
        badge: "Core Solution",
        desc: "All-inclusive endpoint management, zero-touch Intune provisioning, silent out-of-hours patching, and 10-minute helpdesk SLAs.",
      });
      list.push({
        title: "Backup & Disaster Recovery (DRaaS)",
        href: "/backup-disaster-recovery-managed-services",
        badge: "Business Continuity",
        desc: "Immutable air-gapped backups protecting your emails, workstations, and servers with sub-1 hour RTO.",
      });
    } else if (challenge === "security") {
      list.push({
        title: "Cyber Essentials & Plus Certification Support",
        href: "/cyber-essentials-certification-managed-services",
        badge: "UK Compliance",
        desc: "Full technical gap analysis, firewall configuration, multi-factor enforcement, and certified submission guidance.",
      });
      list.push({
        title: "Managed Cybersecurity (24/7 SOC & MDR)",
        href: "/cybersecurity-managed-services",
        badge: "Always-On Defense",
        desc: "Round-the-clock behavioral surveillance across endpoints and cloud identities with sub-15 minute threat isolation.",
      });
    } else {
      list.push({
        title: "Managed DevOps & Platform Engineering",
        href: "/devops-managed-services",
        badge: "Velocity & Scale",
        desc: "Automated GitOps pipelines, blue/green deployment workflows, and container infrastructure management.",
      });
      list.push({
        title: "SRE & Observability Services",
        href: "/sre-observability-managed-services",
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
    setSizePreset(false);
    setTech("");
    setEngagement("");
  };

  return (
    <div className="py-16 md:py-24 bg-black min-h-screen text-white font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-3xl sm:text-5xl font-light text-white tracking-wide leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            Managed Services <span className="font-normal text-rose-500">Finder</span>
          </h1>
          <p className="text-base text-zinc-400 max-w-xl mx-auto leading-relaxed font-normal">
            Discover the ideal managed technology operations architecture and service package for your specific business requirements.
          </p>

          {/* Progress Indicator */}
          <div className="flex items-center justify-center gap-2 pt-4">
            {[1, 2, 3, 4, 5].map((s) => (
              <div
                key={s}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  step === s 
                    ? "w-10 bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]" 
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
          <div className="p-8 rounded-2xl bg-zinc-950/70 border border-white/[0.08] space-y-6 animate-in fade-in">
            <h2 className="text-xl sm:text-2xl font-light text-white tracking-wide">
              What is your primary operational challenge?
            </h2>

            {sizePreset && (
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-300">
                <span>
                  Company size: <span className="text-white font-medium">{sizes.find((s) => s.id === size)?.title}</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSizePreset(false);
                    setStep(2);
                  }}
                  className="text-rose-400 hover:text-rose-300 underline underline-offset-4"
                >
                  Change
                </button>
              </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {challenges.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setChallenge(c.id)}
                  className={`p-5 rounded-2xl text-left transition-all border ${
                    challenge === c.id
                      ? "bg-zinc-900 border-rose-500/80 shadow-[0_0_20px_rgba(225,29,72,0.2)] text-white"
                      : "bg-zinc-900/60 border-white/[0.06] text-zinc-400 hover:bg-zinc-850 hover:text-white"
                  }`}
                >
                  <div className="mb-3">{c.icon}</div>
                  <h3 className="text-base font-light text-white tracking-wide mb-1">{c.title}</h3>
                  <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">{c.desc}</p>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap justify-between gap-3 pt-4">
              <button
                type="button"
                onClick={leave}
                className="px-5 py-2.5 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-zinc-300 text-xs sm:text-sm font-medium flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button
                type="button"
                disabled={!challenge}
                onClick={() => setStep(sizePreset ? 3 : 2)}
                className="px-6 py-3 rounded-full bg-rose-600 hover:bg-rose-500 disabled:opacity-40 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 shadow-[0_0_20px_rgba(225,29,72,0.35)] transition-all"
              >
                {sizePreset ? "Continue to Technology" : "Continue to Company Size"} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Size */}
        {step === 2 && (
          <div className="p-8 rounded-2xl bg-zinc-950/70 border border-white/[0.08] space-y-6 animate-in fade-in">
            <h2 className="text-xl sm:text-2xl font-light text-white tracking-wide">
              What is your company or user workforce scale?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sizes.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSize(s.id)}
                  className={`p-5 rounded-2xl text-left transition-all border ${
                    size === s.id
                      ? "bg-zinc-900 border-rose-500/80 shadow-[0_0_20px_rgba(225,29,72,0.2)] text-white"
                      : "bg-zinc-900/60 border-white/[0.06] text-zinc-400 hover:bg-zinc-850 hover:text-white"
                  }`}
                >
                  <h3 className="text-base font-light text-white tracking-wide mb-1">{s.title}</h3>
                  <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">{s.desc}</p>
                </button>
              ))}
            </div>

            <div className="flex justify-between pt-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-5 py-2.5 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-zinc-300 text-xs sm:text-sm font-medium flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button
                type="button"
                disabled={!size}
                onClick={() => setStep(3)}
                className="px-6 py-3 rounded-full bg-rose-600 hover:bg-rose-500 disabled:opacity-40 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 shadow-[0_0_20px_rgba(225,29,72,0.35)] transition-all"
              >
                Continue to Platform Stack <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Tech */}
        {step === 3 && (
          <div className="p-8 rounded-2xl bg-zinc-950/70 border border-white/[0.08] space-y-6 animate-in fade-in">
            <h2 className="text-xl sm:text-2xl font-light text-white tracking-wide">
              What is your primary platform or cloud estate?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {technologies.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTech(t.id)}
                  className={`p-5 rounded-2xl text-left transition-all border ${
                    tech === t.id
                      ? "bg-zinc-900 border-rose-500/80 shadow-[0_0_20px_rgba(225,29,72,0.2)] text-white"
                      : "bg-zinc-900/60 border-white/[0.06] text-zinc-400 hover:bg-zinc-850 hover:text-white"
                  }`}
                >
                  <h3 className="text-base font-light text-white tracking-wide mb-1">{t.title}</h3>
                  <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">{t.desc}</p>
                </button>
              ))}
            </div>

            <div className="flex justify-between pt-4">
              <button
                type="button"
                onClick={() => setStep(sizePreset ? 1 : 2)}
                className="px-5 py-2.5 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-zinc-300 text-xs sm:text-sm font-medium flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button
                type="button"
                disabled={!tech}
                onClick={() => setStep(4)}
                className="px-6 py-3 rounded-full bg-rose-600 hover:bg-rose-500 disabled:opacity-40 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 shadow-[0_0_20px_rgba(225,29,72,0.35)] transition-all"
              >
                Continue to Engagement Model <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Engagement Model */}
        {step === 4 && (
          <div className="p-8 rounded-2xl bg-zinc-950/70 border border-white/[0.08] space-y-6 animate-in fade-in">
            <h2 className="text-xl sm:text-2xl font-light text-white tracking-wide">
              What support structure do you prefer?
            </h2>

            <div className="space-y-3">
              {engagements.map((e) => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => setEngagement(e.id)}
                  className={`w-full p-5 rounded-2xl text-left transition-all border ${
                    engagement === e.id
                      ? "bg-zinc-900 border-rose-500/80 shadow-[0_0_20px_rgba(225,29,72,0.2)] text-white"
                      : "bg-zinc-900/60 border-white/[0.06] text-zinc-400 hover:bg-zinc-850 hover:text-white"
                  }`}
                >
                  <h3 className="text-base font-light text-white tracking-wide mb-1">{e.title}</h3>
                  <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">{e.desc}</p>
                </button>
              ))}
            </div>

            <div className="flex justify-between pt-4">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="px-5 py-2.5 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-zinc-300 text-xs sm:text-sm font-medium flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button
                type="button"
                disabled={!engagement}
                onClick={() => setStep(5)}
                className="px-8 py-3 rounded-full bg-rose-600 hover:bg-rose-500 disabled:opacity-40 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 shadow-[0_0_20px_rgba(225,29,72,0.35)] transition-all"
              >
                View Recommendations <Sparkles className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 5: Results */}
        {step === 5 && (
          <div className="p-8 rounded-2xl bg-zinc-950/70 border border-white/[0.08] space-y-8 animate-in fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.06]">
              <div>
                <h2 className="text-2xl sm:text-3xl font-light text-white tracking-wide">
                  Your Recommended <span className="font-normal text-rose-500">Managed Services Package</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={reset}
                className="text-xs sm:text-sm font-semibold text-zinc-400 hover:text-white flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-4 h-4" /> Start Over
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {results.map((r, i) => (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-zinc-950/80 border border-white/[0.08] hover:border-zinc-700/80 transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-400 border border-rose-500/30 mb-3 inline-block uppercase tracking-wider">
                      {r.badge}
                    </span>
                    <h3 className="text-lg font-light text-white tracking-wide mb-2">{r.title}</h3>
                    <p className="text-sm text-zinc-400 font-normal leading-relaxed mb-6">{r.desc}</p>
                  </div>

                  <Link
                    href={r.href}
                    className="text-xs sm:text-sm font-semibold text-rose-500 hover:text-rose-400 flex items-center gap-1.5 transition-colors"
                  >
                    Explore Service Details <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>

            {/* SLA & Engagement Summary */}
            <div className="p-6 rounded-2xl bg-zinc-900/60 border border-white/[0.06] space-y-4">
              <h4 className="text-base font-light text-white tracking-wide">Your Service Level Architecture</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-xs text-zinc-400 font-normal">Target Response SLA:</p>
                  <p className="text-sm font-light text-rose-500 tracking-wide mt-1">P1 &lt; 15 Minutes (24/7)</p>
                </div>
                <div>
                  <p className="text-xs text-zinc-400 font-normal">Uptime Availability:</p>
                  <p className="text-sm font-light text-white tracking-wide mt-1">99.99% Contractual SLA</p>
                </div>
                <div>
                  <p className="text-xs text-zinc-400 font-normal">Onboarding Window:</p>
                  <p className="text-sm font-light text-white tracking-wide mt-1">1 to 2 Weeks Zero-Disruption</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
              <Link
                href="/request-consultation"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-semibold text-center shadow-[0_0_20px_rgba(225,29,72,0.35)] transition-all"
              >
                Schedule Consultation on This Solution
              </Link>

              <Link
                href="/request-it-assessment"
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-white text-xs sm:text-sm font-medium text-center transition-all"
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
