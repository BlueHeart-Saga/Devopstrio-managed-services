"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ConsultationHero } from "@/components/consultation/ConsultationHero";
import EnterpriseConsultationForm from "@/components/consultation/EnterpriseConsultationForm";
import StarBorder from "@/components/ui/StarBorder";
import { 
  ShieldCheck, 
  Clock, 
  Phone, 
  Mail, 
  Server, 
  Cloud, 
  Terminal, 
  Cpu, 
  MessageSquare, 
  Layers,
  ArrowRight,
  Copy,
  Check
} from "lucide-react";
import { companyData } from "@/data/companyData";

export default function RequestConsultationPage() {
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  useEffect(() => {
    // Automatically smooth scroll down so the consultation form moves cleanly into the top side of the viewport
    if (typeof window !== "undefined") {
      const hash = window.location.hash;
      if (!hash || hash === "#consultation-form") {
        const timer = setTimeout(() => {
          if (window.scrollY < 200) {
            const formElement = document.getElementById("consultation-form");
            if (formElement) {
              const rect = formElement.getBoundingClientRect();
              const targetY = window.scrollY + rect.top - 70;
              window.scrollTo({
                top: Math.max(0, targetY),
                behavior: "smooth",
              });
            }
          }
        }, 500);
        return () => clearTimeout(timer);
      }
    }
  }, []);

  const handleCopy = (text: string, id: string) => {
    if (typeof window !== "undefined" && navigator?.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedItem(id);
      setTimeout(() => setCopiedItem(null), 2000);
    }
  };
  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-rose-500 selection:text-white pb-24">
      {/* ─────────────────────────────────────────────────────────────
          SECTION 01 & 02: Hero Short Quote & Enterprise Form (Unified WebGL Background)
      ───────────────────────────────────────────────────────────── */}
      <ConsultationHero>
        <section id="consultation-form" className="scroll-mt-20">
          <EnterpriseConsultationForm />
        </section>
      </ConsultationHero>

      <div className="space-y-16 sm:space-y-24 mt-16 sm:mt-24">
        {/* ─────────────────────────────────────────────────────────────
            SECTION 03: High-Trust Indicators (StarBorder Card UI - No Icons)
        ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <StarBorder
            as="div"
            color="#ff2d55"
            trailColor="#fb7185"
            duration={4}
            direction="clockwise"
            stars={1}
            trailLength={0.3}
            thickness={2}
            radius={24}
            glow={0.9}
            hover="none"
            sparkle={true}
            clickPulse
            theme="dark"
            backgroundColor="rgba(12, 12, 15, 0.85)"
            borderColor="rgba(244, 63, 94, 0.3)"
            className="w-full p-8 sm:p-9 rounded-3xl space-y-3 cursor-default shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex flex-col justify-center"
          >
            <h3 className="text-xl sm:text-2xl font-light text-white tracking-wide">
              Direct Technical Access
            </h3>
            <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
              Meet senior cloud architects, not junior sales reps.
            </p>
          </StarBorder>

          <StarBorder
            as="div"
            color="#ff2d55"
            trailColor="#fb7185"
            duration={4}
            direction="clockwise"
            stars={1}
            trailLength={0.3}
            thickness={2}
            radius={24}
            glow={0.9}
            hover="none"
            sparkle={true}
            clickPulse
            theme="dark"
            backgroundColor="rgba(12, 12, 15, 0.85)"
            borderColor="rgba(244, 63, 94, 0.3)"
            className="w-full p-8 sm:p-9 rounded-3xl space-y-3 cursor-default shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex flex-col justify-center"
          >
            <h3 className="text-xl sm:text-2xl font-light text-white tracking-wide">
              Confidential &amp; Mutual NDA
            </h3>
            <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
              Your architecture and data remain 100% private.
            </p>
          </StarBorder>

          <StarBorder
            as="div"
            color="#ff2d55"
            trailColor="#fb7185"
            duration={4}
            direction="clockwise"
            stars={1}
            trailLength={0.3}
            thickness={2}
            radius={24}
            glow={0.9}
            hover="none"
            sparkle={true}
            clickPulse
            theme="dark"
            backgroundColor="rgba(12, 12, 15, 0.85)"
            borderColor="rgba(244, 63, 94, 0.3)"
            className="w-full p-8 sm:p-9 rounded-3xl space-y-3 cursor-default shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex flex-col justify-center"
          >
            <h3 className="text-xl sm:text-2xl font-light text-white tracking-wide">
              No-Obligation Consultation
            </h3>
            <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
              Honest scoping, transparent pricing, zero pressure.
            </p>
          </StarBorder>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 04: Why Businesses Choose Devopstrio (Ref: About Page)
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
            &ldquo;Why leading enterprises choose <span className="font-light text-rose-500">Devopstrio&rdquo;</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* 1 */}
          <div className="p-8 rounded-3xl bg-zinc-950/60 space-y-4 group transition-all">
            <div className="w-14 h-14 sm:w-16 sm:h-16 relative">
              <Image
                src="/assets/icon/icons8-computer-support-100.png"
                alt="Principal-Led Engineering"
                width={64}
                height={64}
                className="w-full h-full object-contain filter drop-shadow-[0_4px_16px_rgba(244,63,94,0.3)] transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <h3 className="text-xl sm:text-2xl font-light text-white tracking-wide">1. Principal-Led Engineering</h3>
            <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
              Every discovery call is led directly by certified cloud architects and seasoned SRE directors. Zero reliance on inexperienced triage scripts.
            </p>
          </div>

          {/* 2 */}
          <div className="p-8 rounded-3xl bg-zinc-950/60 space-y-4 group transition-all">
            <div className="w-14 h-14 sm:w-16 sm:h-16 relative">
              <Image
                src="/assets/icon/icons8-json-100.png"
                alt="Complete Client Sovereignty"
                width={64}
                height={64}
                className="w-full h-full object-contain filter drop-shadow-[0_4px_16px_rgba(244,63,94,0.3)] transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <h3 className="text-xl sm:text-2xl font-light text-white tracking-wide">2. Complete Client Sovereignty</h3>
            <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
              Zero proprietary vendor lock-in. You retain 100% root ownership of your cloud accounts, repositories, and configurations across AWS, Azure, and GCP.
            </p>
          </div>

          {/* 3 */}
          <div className="p-8 rounded-3xl bg-zinc-950/60 space-y-4 group transition-all">
            <div className="w-14 h-14 sm:w-16 sm:h-16 relative">
              <Image
                src="/assets/icon/icons8-calendar-50.png"
                alt="Contractually Backed SLAs"
                width={64}
                height={64}
                className="w-full h-full object-contain filter drop-shadow-[0_4px_16px_rgba(244,63,94,0.3)] transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <h3 className="text-xl sm:text-2xl font-light text-white tracking-wide">3. Contractually Backed SLAs</h3>
            <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
              We stand behind our commitments with contractual credits: under 15-minute response times for critical production outages and 99.99% availability targets.
            </p>
          </div>

          {/* 4 */}
          <div className="p-8 rounded-3xl bg-zinc-950/60 space-y-4 group transition-all">
            <div className="w-14 h-14 sm:w-16 sm:h-16 relative">
              <Image
                src="/assets/icon/icons8-sleep-mode-100.png"
                alt="24/7 Follow-the-Sun SRE"
                width={64}
                height={64}
                className="w-full h-full object-contain filter drop-shadow-[0_4px_16px_rgba(244,63,94,0.3)] transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <h3 className="text-xl sm:text-2xl font-light text-white tracking-wide">4. 24/7 Follow-the-Sun SRE</h3>
            <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
              Global operations centers across London, Tennessee, and India guarantee continuous, active shifts with structured handovers and zero coverage drops.
            </p>
          </div>

          {/* 5 */}
          <div className="p-8 rounded-3xl bg-zinc-950/60 space-y-4 group transition-all">
            <div className="w-14 h-14 sm:w-16 sm:h-16 relative">
              <Image
                src="/assets/icon/icons8-automation-100.png"
                alt="Continuous FinOps Governance"
                width={64}
                height={64}
                className="w-full h-full object-contain filter drop-shadow-[0_4px_16px_rgba(244,63,94,0.3)] transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <h3 className="text-xl sm:text-2xl font-light text-white tracking-wide">5. Continuous FinOps Governance</h3>
            <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
              We proactively eliminate cloud waste, rightsize underutilized instances, and structure commitment models—delivering 30% to 40% OPEX reduction.
            </p>
          </div>

          {/* 6 */}
          <div className="p-8 rounded-3xl bg-zinc-950/60 space-y-4 group transition-all">
            <div className="w-14 h-14 sm:w-16 sm:h-16 relative">
              <Image
                src="/assets/icon/icons8-nas-100.png"
                alt="Security-First Foundations"
                width={64}
                height={64}
                className="w-full h-full object-contain filter drop-shadow-[0_4px_16px_rgba(244,63,94,0.3)] transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <h3 className="text-xl sm:text-2xl font-light text-white tracking-wide">6. Security-First Foundations</h3>
            <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
              Cyber Essentials accredited and ISO 27001 aligned. Every architecture review, access credential, and transition milestone is hardened under mutual NDA.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 05: What We'll Discuss (Clean, Icon-Free, Uniform Cards)
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
            &ldquo;What we explore together in your <span className="font-light text-rose-500">consultation&rdquo;</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {[
            {
              title: "Managed IT Support",
              desc: "24/7 helpdesk response, workstation management, user provisioning, and proactive health monitoring.",
            },
            {
              title: "Cloud Infrastructure",
              desc: "AWS, Azure, and GCP management, zero-downtime migrations, high availability, and FinOps cost reduction.",
            },
            {
              title: "DevOps & Automation",
              desc: "Automated CI/CD release pipelines, Kubernetes cluster operations, and Infrastructure as Code with Terraform.",
            },
            {
              title: "Security & Backups",
              desc: "Continuous 24/7 threat monitoring, automated disaster recovery backups, endpoint defense, and compliance.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="p-7 sm:p-8 rounded-3xl bg-zinc-950/60 transition-all flex flex-col justify-between group h-full space-y-4"
            >
              <div className="space-y-3">
                <h3 className="text-xl sm:text-2xl font-light text-white tracking-wide group-hover:text-rose-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 06: Our Consultation Process (Single Image Banner with 4 Steps Inside)
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
            &ldquo;A clear, transparent path from discovery to <span className="font-light text-rose-500">delivery&rdquo;</span>
          </h2>
        </div>

        {/* Single Banner Container with Background Image */}
        <div className="relative rounded-3xl overflow-hidden border border-white/[0.08] group">
          {/* Background Image (User's Consultation Photo - Full Blurred Atmospheric Backdrop) */}
          <Image
            src="/assets/consultation/step-02-consultation.jpg"
            alt="Devopstrio Consultation Process"
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-center filter blur-2xl scale-110 pointer-events-none"
          />

          {/* Dark Gradient Overlay for Atmospheric Contrast & 100% Legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/85 to-black/70 pointer-events-none" />

          {/* 4 Steps Laid Out Inside the Banner */}
          <div className="relative z-10 p-8 sm:p-12 lg:p-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8 items-stretch">
            {[
              {
                step: "STEP 01",
                title: "Discovery",
                desc: "We gather your core infrastructure needs, existing pain points, and target objectives.",
              },
              {
                step: "STEP 02",
                title: "Consultation",
                desc: "A collaborative session exploring your architecture, uptime requirements, and concerns.",
              },
              {
                step: "STEP 03",
                title: "Architecture Review",
                desc: "Our principal architects audit your cloud setup for security, scalability, and savings.",
              },
              {
                step: "STEP 04",
                title: "Tailored Roadmap",
                desc: "Receive a concrete technical recommendation, tailored SLA framework, and project scope.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between space-y-4 group/step lg:border-r border-white/10 lg:pr-8 last:border-0 last:pr-0"
              >
                <div className="space-y-3">
                  {/* Step Subtitle */}
                  <p className="text-xs sm:text-sm font-light tracking-[0.25em] text-zinc-300 uppercase">
                    {item.step}
                  </p>

                  {/* Hairline Divider (from user reference image) */}
                  <div className="w-full h-[1px] bg-white/20 group-hover/step:bg-rose-500/40 transition-colors" />

                  {/* Editorial Title */}
                  <h3 className="text-2xl sm:text-3xl font-light text-white tracking-wide">
                    {item.title}
                  </h3>

                  {/* Hairline Divider (from user reference image) */}
                  <div className="w-full h-[1px] bg-white/20 group-hover/step:bg-rose-500/40 transition-colors" />

                  {/* Description (Exact same length across all 4 steps: 89-90 chars) */}
                  <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* Minimal Arrow on Bottom Right (from user reference image) */}
                <div className="flex justify-end pt-3">
                  <ArrowRight className="w-5 h-5 text-white/70 group-hover/step:text-rose-400 group-hover/step:translate-x-1.5 transition-all duration-300" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 07: Platforms & Technologies (Borderless, Real Brand Logos)
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
            &ldquo;Platforms and technologies engineered for <span className="font-light text-rose-500">scale&rdquo;</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 sm:gap-10 text-center">
          {[
            {
              name: "AWS",
              role: "Certified Partner",
              logo: "/assets/tech-logos/AWS.svg",
            },
            {
              name: "Microsoft Azure",
              role: "Solutions Partner",
              logo: "/assets/tech-logos/Microsoft-Azure.svg",
            },
            {
              name: "Google Cloud",
              role: "Cloud Platform",
              logo: "/assets/tech-logos/Google_Cloud.svg",
            },
            {
              name: "Kubernetes",
              role: "Container Orchestration",
              logo: "/assets/tech-logos/Kubernetes.svg",
            },
            {
              name: "Docker",
              role: "Containerization",
              logo: "/assets/tech-logos/Docker.svg",
            },
            {
              name: "HashiCorp",
              role: "IaC & Terraform",
              logo: "/assets/tech-logos/HashiCorp.svg",
            },
          ].map((tech) => (
            <div key={tech.name} className="flex flex-col items-center justify-center space-y-3 group py-2">
              <div className="w-14 h-14 sm:w-16 sm:h-16 relative flex items-center justify-center">
                <Image
                  src={tech.logo}
                  alt={tech.name}
                  width={56}
                  height={56}
                  className="w-full h-full object-contain filter drop-shadow-[0_2px_12px_rgba(255,255,255,0.06)] transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="space-y-0.5">
                <h3 className="text-base sm:text-lg font-light text-white tracking-wide group-hover:text-rose-400 transition-colors">
                  {tech.name}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-500 font-light tracking-wide">
                  {tech.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 08: Trust & Confidentiality Commitments
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border border-white/[0.08] flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-light text-white tracking-tight leading-tight">
              &ldquo;Your infrastructure details and data remain strictly <span className="font-light text-rose-500">protected&rdquo;</span>
            </h3>
            <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
              We understand the critical sensitivity of production systems. Devopstrio signs formal Mutual Non-Disclosure Agreements prior to reviewing architecture diagrams, access credentials, or compliance profiles. Your data remains strictly confidential.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Link
              href="/service-level-agreements"
              className="px-8 py-3.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-white text-xs sm:text-sm font-mono border border-white/10 transition-colors text-center"
            >
              Review SLA Commitments &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 09: Direct Access to Our Specialized Teams
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-12 sm:space-y-16">
        {/* Section Heading matching user reference image */}
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
            Direct Access to Our <span className="font-light text-rose-500">Specialized Teams.</span>
          </h2>
        </div>

        {/* 2-Column Direct Contact Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-14 lg:gap-20">
          {/* Column 1: DIRECT PHONE LINES */}
          <div className="space-y-6 sm:space-y-8">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-white pb-3 sm:pb-4 border-b border-white/10">
              <Phone className="w-4 h-4 text-rose-500 shrink-0" />
              <span>DIRECT PHONE LINES</span>
            </div>

            <div className="space-y-6 sm:space-y-8">
              {/* UK Office */}
              <div className="space-y-1.5">
                <p className="text-xs font-mono tracking-[0.15em] text-zinc-400 uppercase">
                  UNITED KINGDOM OFFICE
                </p>
                <a
                  href="tel:+441784640216"
                  className="text-xl sm:text-2xl font-mono text-white font-medium hover:text-rose-400 transition-colors block"
                >
                  +44 1784 640216
                </a>
              </div>

              {/* India Delivery Center */}
              <div className="space-y-1.5">
                <p className="text-xs font-mono tracking-[0.15em] text-zinc-400 uppercase">
                  INDIA DELIVERY CENTER
                </p>
                <a
                  href="tel:04612940062"
                  className="text-xl sm:text-2xl font-mono text-white font-medium hover:text-rose-400 transition-colors block"
                >
                  0461 2940062
                </a>
              </div>

              {/* WhatsApp Direct */}
              <div className="space-y-1.5">
                <p className="text-xs font-mono tracking-[0.15em] text-emerald-400 uppercase font-medium">
                  WHATSAPP DIRECT
                </p>
                <a
                  href="https://wa.me/447471482903"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl sm:text-2xl font-mono text-white font-medium hover:text-emerald-400 transition-colors block"
                >
                  +44 7471 482903
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: OFFICIAL EMAIL DESKS */}
          <div className="space-y-6 sm:space-y-8">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-white pb-3 sm:pb-4 border-b border-white/10">
              <Mail className="w-4 h-4 text-rose-500 shrink-0" />
              <span>OFFICIAL EMAIL DESKS</span>
            </div>

            <div className="space-y-6 sm:space-y-8">
              {/* General Inquiries */}
              <div className="space-y-1.5">
                <p className="text-xs font-mono tracking-[0.15em] text-zinc-400 uppercase">
                  GENERAL INQUIRIES
                </p>
                <div className="flex items-center justify-between group">
                  <a
                    href="mailto:info@devopstrioglobal.com"
                    className="text-lg sm:text-xl font-mono text-white font-medium hover:text-rose-400 transition-colors truncate pr-3"
                  >
                    info@devopstrioglobal.com
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy("info@devopstrioglobal.com", "general-email")}
                    className="p-1.5 rounded-md text-zinc-400 hover:text-white transition-colors shrink-0"
                    title="Copy email"
                    aria-label="Copy General Inquiries email"
                  >
                    {copiedItem === "general-email" ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* HR Operations */}
              <div className="space-y-1.5">
                <p className="text-xs font-mono tracking-[0.15em] text-zinc-400 uppercase">
                  HR OPERATIONS
                </p>
                <div className="flex items-center justify-between group">
                  <a
                    href="mailto:hr@devopstrioglobal.com"
                    className="text-lg sm:text-xl font-mono text-white font-medium hover:text-rose-400 transition-colors truncate pr-3"
                  >
                    hr@devopstrioglobal.com
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy("hr@devopstrioglobal.com", "hr-email")}
                    className="p-1.5 rounded-md text-zinc-400 hover:text-white transition-colors shrink-0"
                    title="Copy email"
                    aria-label="Copy HR Operations email"
                  >
                    {copiedItem === "hr-email" ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Careers & Jobs */}
              <div className="space-y-1.5">
                <p className="text-xs font-mono tracking-[0.15em] text-zinc-400 uppercase">
                  CAREERS &amp; JOBS
                </p>
                <div className="flex items-center justify-between group">
                  <a
                    href="mailto:career@devopstrioglobal.com"
                    className="text-lg sm:text-xl font-mono text-white font-medium hover:text-rose-400 transition-colors truncate pr-3"
                  >
                    career@devopstrioglobal.com
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy("career@devopstrioglobal.com", "career-email")}
                    className="p-1.5 rounded-md text-zinc-400 hover:text-white transition-colors shrink-0"
                    title="Copy email"
                    aria-label="Copy Careers & Jobs email"
                  >
                    {copiedItem === "career-email" ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}
