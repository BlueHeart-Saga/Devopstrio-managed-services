import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "How We Work | 7-Stage Delivery Framework | Devopstrio",
  description:
    "Explore Devopstrio's 7-stage delivery framework: technical discovery, audits, seamless onboarding, 24/7 monitoring, and continuous platform optimization.",
  alternates: {
    canonical: "/how-we-work",
  },
};

export default function HowWeWorkPage() {
  const steps = [
    {
      num: "01",
      name: "Discovery & Goal Alignment",
      subtitle: "Understanding your commercial targets and technical constraints",
      desc: "We begin with structured stakeholder discovery sessions to understand your business objectives, compliance requirements, internal technical capabilities, and primary operational pain points.",
      deliverables: ["Stakeholder Interview Matrix", "Risk & Compliance Profile", "Baseline Service Requirement Brief"],
    },
    {
      num: "02",
      name: "Comprehensive Technical Assessment",
      subtitle: "Deep-scan health audit of your current technology estate",
      desc: "Our senior architects execute non-intrusive discovery scans across your cloud configurations, endpoint patch levels, network boundaries, and monthly vendor invoices to identify hidden risks and waste.",
      deliverables: ["Architecture Health Report", "External Perimeter Vulnerability Scan", "FinOps Cloud Cost Optimization Audit"],
    },
    {
      num: "03",
      name: "Strategic Roadmap & SLA Design",
      subtitle: "Tailoring the operational blueprint and contractual metrics",
      desc: "We present a transparent transition plan with clear milestones, defined RACI responsibility matrix, customized SLA commitments, and prioritized remediation actions.",
      deliverables: ["Target Architecture Blueprint", "Service Level Agreement (SLA) Contract", "Onboarding Schedule & Runbooks"],
    },
    {
      num: "04",
      name: "Frictionless Onboarding",
      subtitle: "Zero-disruption agent deployment and shadow operations",
      desc: "We deploy lightweight monitoring sensors, configure Microsoft Intune and endpoint security, establish delegated cloud IAM roles, and shadow your internal team during ticket escalations.",
      deliverables: ["Telemetry & Log Centralization", "MDM & Endpoint Enrollment", "Emergency Escalation Phone & Portal Activation"],
    },
    {
      num: "05",
      name: "Hardening & Implementation",
      subtitle: "Remediating vulnerabilities and automating pipelines",
      desc: "We resolve identified high-priority security vulnerabilities, automate your CI/CD delivery pipelines, codify infrastructure into Terraform, and configure immutable cloud disaster recovery vaults.",
      deliverables: ["Zero-Day Patch Closure", "GitOps CI/CD Automation", "Air-Gapped Immutable Backups"],
    },
    {
      num: "06",
      name: "24/7 Follow-the-Sun Operations",
      subtitle: "Proactive telemetry surveillance and rapid incident triage",
      desc: "Our synchronized engineering centers in London, the US, and India monitor your systems 24/7/365, guaranteeing initial response under 15 minutes for any critical incident.",
      deliverables: ["24/7 SOC Threat Hunting", "Sub-15 Minute Incident Containment", "Live Customer Dashboard"],
    },
    {
      num: "07",
      name: "Continuous Improvement & vCIO",
      subtitle: "Quarterly strategy reviews and ongoing cost tuning",
      desc: "Technology is not static. Your dedicated Virtual CIO conducts quarterly executive reviews to align IT strategy with company growth, renegotiate cloud capacity, and introduce automation.",
      deliverables: ["Quarterly Business Reviews (QBR)", "Monthly FinOps Waste Audits", "Annual Technology Modernization Roadmaps"],
    },
  ];

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 relative z-10">
        <Breadcrumbs currentPath="/how-we-work" items={[{ name: "How We Work" }]} />
      </div>
    <div className="bg-black min-h-screen py-16 md:py-24 text-white font-sans">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light text-white tracking-wide leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            How We <span className="font-normal text-rose-500">Work</span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed font-normal">
            Transitioning your technology operations should be seamless and stress-free. Our proven 7-stage framework ensures zero disruption to your daily business operations.
          </p>
        </div>

        {/* Steps List */}
        <div className="space-y-6">
          {steps.map((s) => (
            <div
              key={s.num}
              className="p-8 rounded-2xl bg-zinc-950/70 border border-white/[0.08] hover:border-zinc-700/80 hover:bg-zinc-900/60 transition-all flex flex-col md:flex-row gap-6"
            >
              <div className="shrink-0">
                <span className="text-3xl sm:text-4xl font-light text-rose-500 font-mono block">
                  {s.num}
                </span>
              </div>

              <div className="space-y-4 flex-1">
                <div>
                  <h2 className="text-xl sm:text-2xl font-light text-white tracking-wide">{s.name}</h2>
                  <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-rose-400 mt-1">{s.subtitle}</p>
                </div>

                <p className="text-sm text-zinc-400 font-normal leading-relaxed">
                  {s.desc}
                </p>

                <div className="pt-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400 block mb-2">
                    Key Deliverables:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {s.deliverables.map((d, i) => (
                      <span
                        key={i}
                        className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.06] text-xs font-normal text-zinc-300 flex items-center gap-2"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-rose-500" />
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Final CTA */}
        <div className="p-10 rounded-2xl bg-zinc-950/70 border border-white/[0.08] text-center space-y-6">
          <h3 className="text-2xl sm:text-4xl font-light text-white tracking-wide">
            Ready to Start Stage 01: <span className="font-normal text-rose-500">Discovery?</span>
          </h3>
          <p className="text-base text-zinc-400 max-w-xl mx-auto leading-relaxed font-normal">
            Schedule an introductory discovery call with a senior Devopstrio architect to evaluate your technical requirements and timeline.
          </p>
          <Link
            href="/request-consultation"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-semibold shadow-[0_0_20px_rgba(225,29,72,0.35)] transition-all"
          >
            <span>Book Discovery Session</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
    </>
  );
}
