"use client";

import React from "react";
import Link from "next/link";
import FlowingMenu, { FlowingMenuItem } from "@/components/ui/FlowingMenu/FlowingMenu";

export const ManagedITSection: React.FC = () => {
  const items: FlowingMenuItem[] = [
    {
      text: "24/7 IT Helpdesk & Support",
      link: "/it-support-managed-services",
      marquee: "Instant Response • 24/7 Engineers • Phone & Ticket • Tier 3 Escalation",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&h=400&fit=crop&sat=-100&auto=format",
    },
    {
      text: "Device Lifecycle & Intune MDM",
      link: "/device-lifecycle-managed-services",
      marquee: "Zero-Touch Provisioning • Intune & Jamf • Remote Wipe • BitLocker",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=600&h=400&fit=crop&sat=-100&auto=format",
    },
    {
      text: "Automated User Onboarding",
      link: "/microsoft-365-managed-services",
      marquee: "M365 & Google Workspace • Slack & SaaS • 1-Click Access • Fast Offboarding",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=600&h=400&fit=crop&sat=-100&auto=format",
    },
    {
      text: "Silent Patch Management",
      link: "/remote-monitoring-managed-services",
      marquee: "Overnight Updates • Zero-Day Defense • Zero Downtime • Fleet Compliance",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=600&h=400&fit=crop&sat=-100&auto=format",
    },
    {
      text: "Office Network & Wi-Fi Ops",
      link: "/network-managed-services",
      marquee: "Cisco Meraki • Ubiquiti UniFi • Fortinet Firewalls • Failover Tuning",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=600&h=400&fit=crop&sat=-100&auto=format",
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-black text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Description (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
              &ldquo;Enterprise <Link href="/it-managed-services" className="contextual-internal-link">managed IT services</Link> without <span className="font-light text-rose-500">complexity&rdquo;</span>
            </h2>

            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed font-normal">
              Eliminate daily technical headaches and empower your team. We standardize your <Link href="/device-lifecycle-managed-services" className="contextual-internal-link">hardware fleet</Link>, <Link href="/endpoint-security-managed-services" className="contextual-internal-link">secure every endpoint</Link>, and provide an <Link href="/it-support-managed-services" className="contextual-internal-link">always-on helpdesk</Link>.
            </p>
          </div>

          {/* Right Cards: Interactive FlowingMenu from React Bits (7 Cols) */}
          <div className="lg:col-span-7 h-[420px] sm:h-[480px] relative rounded-3xl overflow-hidden border border-white/[0.08] bg-black shadow-2xl">
            <FlowingMenu
              items={items}
              speed={45}
              stretch={0.5}
              magnet={0.2}
              followCursor={0.35}
              align="left"
              showIndex={false}
              showArrow={true}
              textColor="#ffffff"
              bgColor="#000000"
              marqueeBgColor="#E32636"
              marqueeTextColor="#ffffff"
              borderColor="rgba(255, 255, 255, 0.08)"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ManagedITSection;
