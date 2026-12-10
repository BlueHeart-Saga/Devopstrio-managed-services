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
      title: <>{"24/7 "}<Link href="/detection-response-managed-services" className="contextual-internal-link">{"Managed Detection & Response (MDR)"}</Link></>,
      desc: <>{"Human-led "}<Link href="/security-managed-services" className="contextual-internal-link">{"SOC monitoring"}</Link>{" correlated with machine learning behavioral telemetry to isolate compromised devices in seconds."}</>,
      icon: <Eye className="w-5 h-5 text-brand-red" />,
    },
    {
      title: <><Link href="/cyber-essentials-certification-managed-services" className="contextual-internal-link">{"Cyber Essentials & Plus Accreditation"}</Link></>,
      desc: <>{"Full technical gap analysis, "}<Link href="/network-managed-services" className="contextual-internal-link">{"firewall configuration"}</Link>{", multi-factor enforcement, and certified submission assistance."}</>,
      icon: <FileCheck2 className="w-5 h-5 text-brand-red" />,
    },
    {
      title: <><Link href="/vulnerability-managed-services" className="contextual-internal-link">{"Continuous Vulnerability Management"}</Link></>,
      desc: <>{"Daily automated external perimeter and "}<Link href="/server-managed-services" className="contextual-internal-link">{"internal server scans"}</Link>{" with prioritized, automated patch remediation."}</>,
      icon: <Lock className="w-5 h-5 text-brand-red" />,
    },
    {
      title: <><Link href="/zero-trust-security-managed-services" className="contextual-internal-link">{"Zero-Trust Architecture"}</Link>{" & "}<Link href="/zero-trust-security-managed-services" className="contextual-internal-link">{"IAM Governance"}</Link></>,
      desc: "Strict conditional access policies, phishing-resistant MFA, and least-privilege role boundaries across all cloud tenants.",
      icon: <ShieldCheck className="w-5 h-5 text-brand-red" />,
    },
  ];

  return (
    <section className="py-20 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Cards Grid (7 Cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 order-2 lg:order-1">
            {securityFeatures.map((sec, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-zinc-900/40 hover:bg-zinc-900/70 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-red/10 flex items-center justify-center mb-4">
                  {sec.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{sec.title}</h3>
                <p className="text-sm sm:text-base text-zinc-300 font-semibold leading-relaxed">{sec.desc}</p>
              </div>
            ))}
          </div>

          {/* Right Description (5 Cols) */}
          <div className="lg:col-span-5 space-y-6 order-1 lg:order-2">
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
              24/7 Managed Cybersecurity & SOC Operations
            </h2>

            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed font-semibold">
              Layered Zero-Trust defenses, round-the-clock threat hunting, and rapid incident containment.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-sm sm:text-base text-zinc-200 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-brand-red shrink-0" />
                <span>UK Cyber Essentials & ISO 27001 Compliance Alignment</span>
              </div>
              <div className="flex items-center gap-3 text-sm sm:text-base text-zinc-200 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-brand-red shrink-0" />
                <span>Sub-15 Minute Emergency Threat Containment Guarantee</span>
              </div>
              <div className="flex items-center gap-3 text-sm sm:text-base text-zinc-200 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-brand-red shrink-0" />
                <span>Certified CrowdStrike, SentinelOne & Microsoft Defender Analysts</span>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                href="/cybersecurity-managed-services"
                className="px-6 py-3.5 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-sm sm:text-base font-semibold transition-all flex items-center gap-2 shadow-red-glow"
              >
                Explore Managed Security
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/cyber-essentials-certification-managed-services"
                className="px-6 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-sm sm:text-base font-semibold transition-all"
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
