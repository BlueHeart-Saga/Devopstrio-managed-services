import React from "react";
import Link from "next/link";
import { 
  Laptop, 
  Headphones, 
  UserCheck, 
  ShieldAlert, 
  Network, 
  ArrowRight, 
  CheckCircle2 
} from "lucide-react";

export const ManagedITSection: React.FC = () => {
  const capabilities = [
    {
      title: "24/7 IT Helpdesk & Fast Remote Resolution",
      desc: "Instant telephone, email, and portal support for all your employees with average wait times under 2 minutes.",
      icon: <Headphones className="w-5 h-5 text-brand-red" />,
    },
    {
      title: "Device Lifecycle Management & Intune MDM",
      desc: "Zero-touch laptop provisioning, automated disk encryption (BitLocker/FileVault), and secure remote wiping.",
      icon: <Laptop className="w-5 h-5 text-brand-red" />,
    },
    {
      title: "Automated User Onboarding & Offboarding",
      desc: "One-click identity provisioning across Microsoft 365, Google Workspace, Slack, and internal enterprise SaaS.",
      icon: <UserCheck className="w-5 h-5 text-brand-red" />,
    },
    {
      title: "Silent Out-of-Hours Patch Management",
      desc: "Automated OS and third-party updates applied overnight to prevent zero-day exploits without disrupting workday flow.",
      icon: <ShieldAlert className="w-5 h-5 text-brand-red" />,
    },
    {
      title: "Office Network & Wi-Fi Management",
      desc: "Proactive monitoring and failover tuning for Cisco Meraki, Ubiquiti, Fortinet firewalls, and business fiber.",
      icon: <Network className="w-5 h-5 text-brand-red" />,
    },
  ];

  return (
    <section className="py-20 bg-[#09090b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Description (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-red/10 border border-brand-red/30 text-brand-red text-xs font-semibold">
              Workplace Technology Operations
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Enterprise Managed IT Services Without the Complexity
            </h2>

            <p className="text-sm text-text-secondary leading-relaxed">
              Eliminate daily technical headaches and empower your team to perform at their best. Devopstrio standardizes your hardware fleet, secures every endpoint, and provides an always-on helpdesk that treats your staff like priority partners.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2.5 text-xs text-text-primary">
                <CheckCircle2 className="w-4 h-4 text-brand-red" />
                <span>Dedicated London-based Account Manager & vCIO Roadmap</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-text-primary">
                <CheckCircle2 className="w-4 h-4 text-brand-red" />
                <span>Direct Escalation to Tier 2 & Tier 3 Certified Engineers</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-text-primary">
                <CheckCircle2 className="w-4 h-4 text-brand-red" />
                <span>Transparent Live Service Dashboard & SLA Metrics</span>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                href="/managed-services/managed-it-services"
                className="px-6 py-3 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold transition-all flex items-center gap-2 shadow-red-glow"
              >
                Explore Managed IT Services
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/managed-services/it-support-services"
                className="px-6 py-3 rounded-xl bg-card hover:bg-card-surface border border-border-subtle text-white text-xs font-semibold transition-all"
              >
                View IT Support Tiers
              </Link>
            </div>
          </div>

          {/* Right Cards Grid (7 Cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {capabilities.map((cap, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-2xl bg-card border border-border-subtle hover:border-brand-red/40 transition-all glow-hover ${
                  idx === 0 ? "sm:col-span-2 bg-gradient-to-br from-card to-card-surface" : ""
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center mb-4">
                  {cap.icon}
                </div>
                <h3 className="text-sm font-bold text-white mb-2">{cap.title}</h3>
                <p className="text-xs text-text-secondary leading-relaxed">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
