"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Server, 
  ShieldCheck, 
  TrendingUp, 
  Workflow, 
  Clock, 
  Headphones, 
  MonitorCheck,
  ArrowRight,
  Sparkles
} from "lucide-react";

interface LifecycleStage {
  id: number;
  title: string;
  category: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  glowColor: string;
  href: string;
  coords: { x: number; y: number }; // Relative to center in px on desktop
}

export function ManagedLifecycleWheel() {
  const [activeStage, setActiveStage] = useState<number>(0);

  const stages: LifecycleStage[] = [
    {
      id: 0,
      title: "IT Infrastructure Assessment",
      category: "Assessment & Audit",
      desc: "360° discovery of servers, cloud subscriptions, network topologies, and single points of failure.",
      icon: Server,
      color: "text-cyan-400",
      glowColor: "rgba(6, 182, 212, 0.4)",
      href: "/request-it-assessment",
      coords: { x: 0, y: -240 },
    },
    {
      id: 1,
      title: "Cybersecurity Risk Assessment",
      category: "Threat Defense",
      desc: "Vulnerability scanning, Zero-Trust posture gap analysis, and Cyber Essentials readiness review.",
      icon: ShieldCheck,
      color: "text-sky-400",
      glowColor: "rgba(14, 165, 233, 0.4)",
      href: "/cybersecurity-managed-services",
      coords: { x: 200, y: -140 },
    },
    {
      id: 2,
      title: "Performance & SRE Optimization",
      category: "High Availability",
      desc: "Latency reduction, load testing, error budgeting, and 99.99% uptime architecture engineering.",
      icon: TrendingUp,
      color: "text-indigo-400",
      glowColor: "rgba(99, 102, 241, 0.4)",
      href: "/sre-observability-managed-services",
      coords: { x: 235, y: 70 },
    },
    {
      id: 3,
      title: "DevOps Maturity & Automation",
      category: "Platform Engineering",
      desc: "GitOps CI/CD release pipelines, Kubernetes container orchestration, and Infrastructure as Code.",
      icon: Workflow,
      color: "text-purple-400",
      glowColor: "rgba(168, 85, 247, 0.4)",
      href: "/devops-managed-services",
      coords: { x: 105, y: 230 },
    },
    {
      id: 4,
      title: "Day-to-Day Operations Management",
      category: "Operational Governance",
      desc: "Patch management, user provisioning, active directory hygiene, and SLA governance under 15 mins.",
      icon: Clock,
      color: "text-rose-500",
      glowColor: "rgba(244, 63, 94, 0.4)",
      href: "/service-level-agreements",
      coords: { x: -105, y: 230 },
    },
    {
      id: 5,
      title: "24/7 Maintenance & Support",
      category: "Follow-The-Sun Helpdesk",
      desc: "Tier 1 to Tier 4 remote user helpdesk, emergency on-call engineers, and rapid incident escalation.",
      icon: Headphones,
      color: "text-amber-400",
      glowColor: "rgba(245, 158, 11, 0.4)",
      href: "/it-support-managed-services",
      coords: { x: -235, y: 70 },
    },
    {
      id: 6,
      title: "Continuous Fleet & Telemetry Monitoring",
      category: "24/7 Proactive Monitoring",
      desc: "Real-time metrics, synthetic user checks, and automated alerting across servers, clouds, and networks.",
      icon: MonitorCheck,
      color: "text-emerald-400",
      glowColor: "rgba(16, 185, 129, 0.4)",
      href: "/server-managed-services",
      coords: { x: -200, y: -140 },
    },
  ];

  const current = stages[activeStage];

  return (
    <section className="py-24 bg-[#030303] text-white relative overflow-hidden border-t border-white/[0.06]">
      {/* Ambient background light halos */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-[1200px] h-[600px] bg-gradient-to-r from-red-600/10 via-rose-500/15 to-red-600/10 rounded-[100%] blur-[140px] pointer-events-none opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold border border-rose-500/30 bg-rose-500/10 text-rose-400 mb-4 shadow-[0_0_15px_rgba(244,63,94,0.2)]">
            <Sparkles className="w-3.5 h-3.5 text-rose-500" />
            <span>Complete 360° Managed Services Lifecycle</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            Comprehensive Operations Lifecycle
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 mt-4 font-medium leading-relaxed">
            Seven continuous phases engineered to govern, protect, and scale your technology ecosystem 24/7/365.
          </p>
        </div>

        {/* ========================================================= */}
        {/* DESKTOP INTERACTIVE CIRCULAR WHEEL (Visible on lg+ screens) */}
        {/* ========================================================= */}
        <div className="hidden lg:block relative w-[880px] h-[720px] mx-auto my-6">
          {/* Top Left Partner Badge */}
          <div className="absolute top-2 left-0 p-3.5 rounded-2xl bg-zinc-900/70 border border-white/10 backdrop-blur-md flex items-center gap-3 shadow-xl">
            <Image
              src="/assets/tech-logos/AWS-dark.svg"
              alt="AWS Partner"
              width={54}
              height={32}
              className="object-contain"
            />
            <div className="text-left border-l border-zinc-800 pl-3">
              <span className="text-[10px] uppercase font-bold text-zinc-400 block tracking-wider">
                Advanced Partner
              </span>
              <span className="text-xs font-bold text-white block">
                AWS & Azure Certified
              </span>
            </div>
          </div>

          {/* Top Right Enterprise Verification Badge */}
          <div className="absolute top-2 right-0 p-3.5 rounded-2xl bg-zinc-900/70 border border-white/10 backdrop-blur-md flex items-center gap-3 shadow-xl">
            <div className="relative">
              <Image
                src="/logo/logo.webp"
                alt="Devopstrio"
                width={36}
                height={36}
                className="object-contain filter drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]"
              />
              <Image
                src="/logo/registered-trademark-white.png"
                alt="TM"
                width={10}
                height={10}
                className="absolute -top-1 -right-1"
              />
            </div>
            <div className="text-left border-l border-zinc-800 pl-3">
              <span className="text-[10px] uppercase font-bold text-rose-500 block tracking-wider">
                UK SOC Active
              </span>
              <span className="text-xs font-bold text-white block">
                <Link href="/compliance-and-audits-managed-services" className="contextual-internal-link">ISO & Cyber Essentials</Link>
              </span>
            </div>
          </div>

          {/* Center Multi-Color Segmented Ring & Hub */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] rounded-full flex items-center justify-center p-3">
            {/* Outer Segmented Arc Ring SVG */}
            <svg
              className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
              viewBox="0 0 340 340"
            >
              {stages.map((stg, i) => {
                const total = stages.length;
                const strokeDasharray = `${(2 * Math.PI * 155) / total - 8} 8`;
                const strokeDashoffset = -i * ((2 * Math.PI * 155) / total);
                const strokeColor = [
                  "#06b6d4",
                  "#0284c7",
                  "#6366f1",
                  "#a855f7",
                  "#f43f5e",
                  "#f59e0b",
                  "#10b981",
                ][i];

                return (
                  <circle
                    key={stg.id}
                    cx="170"
                    cy="170"
                    r="155"
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth={activeStage === i ? "10" : "5"}
                    strokeDasharray={strokeDasharray}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-all duration-500"
                    style={{
                      filter:
                        activeStage === i
                          ? `drop-shadow(0 0 12px ${strokeColor})`
                          : "none",
                    }}
                  />
                );
              })}
            </svg>

            {/* Central Core Disk */}
            <div className="w-[300px] h-[300px] rounded-full bg-zinc-950 border border-zinc-800/80 shadow-[0_0_60px_rgba(0,0,0,0.95)] flex flex-col items-center justify-center text-center p-6 relative z-10">
              <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-1">
                Managed Services
              </span>
              <h3 className="text-xl font-bold text-white tracking-tight leading-tight mb-1">
                provided by
              </h3>
              <div className="flex items-center gap-1.5 mb-3">
                <span className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-rose-400">
                  Devopstrio
                </span>
                <span className="text-xs font-bold text-zinc-400 -mt-2">®</span>
              </div>

              {/* Dynamic Active Stage Details */}
              <div className="w-full pt-2 border-t border-zinc-800/70 min-h-[75px] flex flex-col justify-center">
                <p className="text-xs font-semibold text-zinc-300 line-clamp-2 leading-relaxed">
                  {current.desc}
                </p>
                <Link
                  href={current.href}
                  className="mt-2 text-[11px] font-bold text-rose-400 hover:text-rose-300 inline-flex items-center justify-center gap-1 transition-colors"
                >
                  <span>Explore {current.category}</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>

          {/* 7 Curved Radial Petal Cards */}
          {stages.map((stg) => {
            const IconComponent = stg.icon;
            const isHovered = activeStage === stg.id;

            return (
              <div
                key={stg.id}
                onMouseEnter={() => setActiveStage(stg.id)}
                onClick={() => setActiveStage(stg.id)}
                style={{
                  transform: `translate(calc(-50% + ${stg.coords.x}px), calc(-50% + ${stg.coords.y}px))`,
                }}
                className={`absolute top-1/2 left-1/2 w-[220px] p-4 rounded-2xl cursor-pointer transition-all duration-300 select-none ${
                  isHovered
                    ? "bg-zinc-900 border-2 border-white/40 shadow-2xl scale-110 z-30"
                    : "bg-zinc-950/80 hover:bg-zinc-900/90 border border-white/10 hover:border-white/20 shadow-lg z-20"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-all duration-300 ${
                      isHovered
                        ? `bg-white/10 border-white/30 ${stg.color}`
                        : "bg-zinc-900 border-zinc-800 text-zinc-400"
                    }`}
                    style={{
                      boxShadow: isHovered
                        ? `0 0 20px ${stg.glowColor}`
                        : "none",
                    }}
                  >
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div className="text-left min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 block mb-0.5 truncate">
                      Stage 0{stg.id + 1}
                    </span>
                    <h4
                      className={`text-xs font-bold leading-snug transition-colors line-clamp-2 ${
                        isHovered ? "text-white" : "text-zinc-200"
                      }`}
                    >
                      {stg.title}
                    </h4>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ========================================================= */}
        {/* MOBILE & TABLET RESPONSIVE CARDS (Visible on < lg screens) */}
        {/* ========================================================= */}
        <div className="block lg:hidden space-y-4">
          {/* Mobile Center Hub Banner */}
          <div className="p-6 rounded-3xl bg-zinc-950 border border-zinc-800 text-center mb-6 shadow-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-400 block mb-1">
              Managed Services Lifecycle
            </span>
            <h3 className="text-xl font-bold text-white mb-1">
              provided by Devopstrio®
            </h3>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto">
              Follow-the-sun UK NOC, <Link href="/cloud-architecture-review-managed-services" className="contextual-internal-link">accredited cloud architecture</Link>, and <Link href="/service-level-agreements" className="contextual-internal-link">guaranteed 15-minute response times</Link>.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stages.map((stg) => {
              const IconComponent = stg.icon;
              return (
                <Link
                  key={stg.id}
                  href={stg.href}
                  className="p-5 rounded-2xl bg-zinc-900/60 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all flex items-start gap-4 group"
                >
                  <div
                    className={`w-11 h-11 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center shrink-0 ${stg.color} group-hover:scale-105 transition-transform`}
                  >
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 block mb-0.5">
                      Stage 0{stg.id + 1} • {stg.category}
                    </span>
                    <h4 className="text-sm font-bold text-white group-hover:text-rose-400 transition-colors leading-snug mb-1">
                      {stg.title}
                    </h4>
                    <p className="text-xs text-zinc-300 leading-relaxed line-clamp-2">
                      {stg.desc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Bottom Callout */}
        <div className="mt-12 text-center">
          <Link
            href="/service-finder"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-zinc-900 hover:bg-brand-red text-white text-xs sm:text-sm font-semibold transition-all border border-zinc-800 hover:border-brand-red shadow-md"
          >
            <span>Qualify Your Required Managed Service Stages</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ManagedLifecycleWheel;
