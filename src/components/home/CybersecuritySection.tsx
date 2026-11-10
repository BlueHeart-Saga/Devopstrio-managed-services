import React from "react";
import Link from "next/link";
import { 
  ShieldAlert, 
  ShieldCheck, 
  Lock, 
  Eye, 
  FileCheck2, 
  ArrowRight, 
  CheckCircle2 
} from "lucide-react";

export const CybersecuritySection: React.FC = () => {
  const securityFeatures = [
    {
      title: "24/7 Managed Detection & Response (MDR)",
      desc: "Human-led SOC monitoring correlated with machine learning behavioral telemetry to isolate compromised devices in seconds.",
      icon: <Eye className="w-5 h-5 text-brand-red" />,
    },
    {
      title: "Cyber Essentials & Plus Accreditation",
      desc: "Full technical gap analysis, firewall configuration, multi-factor enforcement, and certified submission assistance.",
      icon: <FileCheck2 className="w-5 h-5 text-brand-red" />,
    },
    {
      title: "Continuous Vulnerability Management",
      desc: "Daily automated external perimeter and internal server scans with prioritized, automated patch remediation.",
      icon: <Lock className="w-5 h-5 text-brand-red" />,
    },
    {
      title: "Zero-Trust Architecture & IAM Governance",
      desc: "Strict conditional access policies, phishing-resistant MFA, and least-privilege role boundaries across all cloud tenants.",
      icon: <ShieldCheck className="w-5 h-5 text-brand-red" />,
    },
  ];

  return (
    <section className="py-20 bg-[#0c0c10] border-t border-border-subtle relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Cards Grid (7 Cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 order-2 lg:order-1">
            {securityFeatures.map((sec, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-card border border-border-subtle hover:border-brand-red/40 transition-all glow-hover"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center mb-4">
                  {sec.icon}
                </div>
                <h3 className="text-sm font-bold text-white mb-2">{sec.title}</h3>
                <p className="text-xs text-text-secondary leading-relaxed">{sec.desc}</p>
              </div>
            ))}
          </div>

          {/* Right Description (5 Cols) */}
          <div className="lg:col-span-5 space-y-6 order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-red/10 border border-brand-red/30 text-brand-red text-xs font-semibold">
              <ShieldAlert className="w-3.5 h-3.5" />
              Proactive Enterprise Defense
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              24/7 Managed Cybersecurity & SOC Operations
            </h2>

            <p className="text-sm text-text-secondary leading-relaxed">
              Cyber threats do not observe business hours. Devopstrio shields your data, users, and cloud environments with layered Zero-Trust defenses, round-the-clock threat hunting, and rapid incident containment.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2 text-xs text-text-primary">
                <CheckCircle2 className="w-4 h-4 text-brand-red shrink-0" />
                <span>UK Cyber Essentials & ISO 27001 Compliance Alignment</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-text-primary">
                <CheckCircle2 className="w-4 h-4 text-brand-red shrink-0" />
                <span>Sub-15 Minute Emergency Threat Containment Guarantee</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-text-primary">
                <CheckCircle2 className="w-4 h-4 text-brand-red shrink-0" />
                <span>Certified CrowdStrike, SentinelOne & Microsoft Defender Analysts</span>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                href="/managed-services/managed-cybersecurity"
                className="px-6 py-3 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold transition-all flex items-center gap-2 shadow-red-glow"
              >
                Explore Managed Security
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/managed-services/cyber-essentials-certification"
                className="px-6 py-3 rounded-xl bg-card hover:bg-card-surface border border-border-subtle text-white text-xs font-semibold transition-all"
              >
                Cyber Essentials Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
