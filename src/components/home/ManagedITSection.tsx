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
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Description (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide leading-[1.25] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
              Enterprise Managed IT Services Without Complexity
            </h2>

            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed font-normal">
              Eliminate daily technical headaches and empower your team. We standardize your hardware fleet, secure every endpoint, and provide an always-on helpdesk.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-sm sm:text-base text-zinc-300 font-normal">
                <CheckCircle2 className="w-4 h-4 text-brand-red shrink-0" />
                <span>Dedicated London-based Account Manager & vCIO Roadmap</span>
              </div>
              <div className="flex items-center gap-3 text-sm sm:text-base text-zinc-300 font-normal">
                <CheckCircle2 className="w-4 h-4 text-brand-red shrink-0" />
                <span>Direct Escalation to Tier 2 & Tier 3 Certified Engineers</span>
              </div>
              <div className="flex items-center gap-3 text-sm sm:text-base text-zinc-300 font-normal">
                <CheckCircle2 className="w-4 h-4 text-brand-red shrink-0" />
                <span>Transparent Live Service Dashboard & SLA Metrics</span>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                href="/managed-services/managed-it-services"
                className="px-6 py-3.5 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-sm sm:text-base font-semibold transition-all flex items-center gap-2 shadow-red-glow"
              >
                Explore Managed IT Services
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/managed-services/it-support-services"
                className="px-6 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-sm sm:text-base font-semibold transition-all"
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
                className={`p-6 rounded-2xl bg-zinc-900/40 hover:bg-zinc-900/70 transition-all ${
                  idx === 0 ? "sm:col-span-2 bg-zinc-900/60" : ""
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-brand-red/10 flex items-center justify-center mb-4">
                  {cap.icon}
                </div>
                <h3 className="text-lg font-medium text-white mb-2">{cap.title}</h3>
                <p className="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
