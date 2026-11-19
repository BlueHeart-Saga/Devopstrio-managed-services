import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { companyData } from "@/data/companyData";
import { AboutHero } from "@/components/about/AboutHero";
import { 
  MapPin, 
  ShieldCheck, 
  Cpu, 
  Clock, 
  ExternalLink,
  ArrowRight,
  Server,
  Cloud,
  Lock,
  Terminal,
  CheckCircle2,
  TrendingDown,
  Globe,
  Award,
  Zap,
  Users
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Devopstrio | Global Technology Operations & Managed Services",
  description:
    "Learn about Devopstrio, a premier principal-led Managed Services Provider headquartered in London with 24/7 operations centers in the UK, USA, and India.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="bg-black min-h-screen text-white font-sans space-y-24 sm:space-y-32 pb-24">
      
      {/* ─────────────────────────────────────────────────────────────
          SECTION 01: Company Hero (Simple, Heading Only, MagicRings Background)
      ───────────────────────────────────────────────────────────── */}
      <AboutHero />

      {/* ─────────────────────────────────────────────────────────────
          SECTION 02: Company at a Glance (Verified Metrics)
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-zinc-950/70 border border-white/[0.08] backdrop-blur-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
            <div className="pt-4 sm:pt-0 sm:px-4 text-center">
              <p className="text-3xl sm:text-4xl font-light text-white tracking-tight">99.99%</p>
              <p className="text-xs sm:text-sm text-zinc-400 mt-2 font-normal">Platform Uptime SLA</p>
            </div>
            <div className="pt-4 sm:pt-0 sm:px-4 text-center">
              <p className="text-3xl sm:text-4xl font-light text-rose-500 tracking-tight">&lt; 15 min</p>
              <p className="text-xs sm:text-sm text-zinc-400 mt-2 font-normal">P1 Incident Triage</p>
            </div>
            <div className="pt-4 sm:pt-0 sm:px-4 text-center">
              <p className="text-3xl sm:text-4xl font-light text-white tracking-tight">24/7/365</p>
              <p className="text-xs sm:text-sm text-zinc-400 mt-2 font-normal">Follow-the-Sun SRE</p>
            </div>
            <div className="pt-4 sm:pt-0 sm:px-4 text-center">
              <p className="text-3xl sm:text-4xl font-light text-rose-500 tracking-tight">40%+</p>
              <p className="text-xs sm:text-sm text-zinc-400 mt-2 font-normal">Avg. Cloud Cost Saved</p>
            </div>
            <div className="pt-4 sm:pt-0 sm:px-4 text-center">
              <p className="text-3xl sm:text-4xl font-light text-white tracking-tight">6 Hubs</p>
              <p className="text-xs sm:text-sm text-zinc-400 mt-2 font-normal">UK, USA &amp; India</p>
            </div>
            <div className="pt-4 sm:pt-0 sm:px-4 text-center">
              <p className="text-3xl sm:text-4xl font-light text-white tracking-tight">100%</p>
              <p className="text-xs sm:text-sm text-zinc-400 mt-2 font-normal">Client Sovereignty</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 03: Our Story, Mission & Guiding Values
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Origin Story */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 text-rose-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">
              <span>Our Story</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide leading-tight">
              Bridging Traditional IT Support &amp; <span className="font-normal text-rose-500">Elite Cloud Engineering</span>
            </h2>
            <div className="text-zinc-300 font-normal leading-relaxed text-base sm:text-lg">
              <p>
                Devopstrio was founded with a simple purpose: to bring true peace of mind to growing businesses by uniting reliable everyday IT care with world-class cloud and DevOps engineering. Instead of ticketing queues and rigid scripts, we stand beside you as a dedicated technology partner—keeping your systems secure, resilient, and effortless 24/7 so your team can focus on what you love and build the future with complete confidence.
              </p>
            </div>
          </div>

          {/* Right: Mission & Vision */}
          <div className="space-y-6 lg:pl-6">
            <div className="p-8 rounded-3xl bg-zinc-950/70 border border-white/[0.08] space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-light text-white tracking-wide">Our Mission</h3>
              </div>
              <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
                To liberate ambitious businesses from operational technology friction by delivering uncompromising reliability, sovereign cloud governance, and 24/7 security protection.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-zinc-950/70 border border-white/[0.08] space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500">
                  <Globe className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-light text-white tracking-wide">Our Vision</h3>
              </div>
              <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
                To be the global benchmark for modern managed services—where engineering excellence, zero lock-in, and contractual accountability define every client partnership.
              </p>
            </div>
          </div>
        </div>

        {/* 4 Foundational Values */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-light text-white tracking-wide">
              The Principles That <span className="font-normal text-rose-500">Guide Us</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-zinc-950/70 border border-white/[0.08] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-light text-white tracking-wide">Engineering Excellence</h4>
              <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
                Senior practitioners only. We don&apos;t employ ticket-closing scripts or delegate your production infrastructure to junior triagers.
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-zinc-950/70 border border-white/[0.08] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-light text-white tracking-wide">Complete Sovereignty</h4>
              <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
                You retain 100% root ownership of your cloud accounts, code repositories, and credentials. Zero proprietary lock-in.
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-zinc-950/70 border border-white/[0.08] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500">
                <Users className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-light text-white tracking-wide">Total Transparency</h4>
              <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
                Direct Slack and Microsoft Teams integration, shared telemetry dashboards, and clear, contractually backed financial SLAs.
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-zinc-950/70 border border-white/[0.08] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500">
                <Clock className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-light text-white tracking-wide">Relentless Reliability</h4>
              <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
                Round-the-clock follow-the-sun operations ensuring under 15-minute response times for critical incidents worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 04: What We Do – Core Managed Capabilities
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 text-rose-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">
            <span>Specialized Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">
            Four Core <span className="font-normal text-rose-500">Managed Capabilities</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">
            Designed to support growing enterprises across every phase of their technology and cloud maturity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* 1. Workplace IT */}
          <div className="p-8 sm:p-10 rounded-3xl bg-zinc-950/70 border border-white/[0.08] hover:border-zinc-700/80 transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/10 flex items-center justify-center text-rose-500">
                <Server className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-light text-white tracking-wide group-hover:text-rose-400 transition-colors">
                Managed IT &amp; Workplace Support
              </h3>
              <p className="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">
                Comprehensive endpoint fleet monitoring, rapid remote helpdesk, Microsoft 365 / Google Workspace administration, hardware lifecycle procurement, and user onboarding with guaranteed response SLAs.
              </p>
            </div>
            <div className="pt-6">
              <Link
                href="/managed-services/managed-it-services"
                className="text-xs sm:text-sm font-semibold text-rose-500 hover:text-rose-400 flex items-center gap-1.5 transition-colors"
              >
                Learn More About Workplace IT <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* 2. Cloud & Infrastructure */}
          <div className="p-8 sm:p-10 rounded-3xl bg-zinc-950/70 border border-white/[0.08] hover:border-zinc-700/80 transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/10 flex items-center justify-center text-rose-500">
                <Cloud className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-light text-white tracking-wide group-hover:text-rose-400 transition-colors">
                Multi-Cloud &amp; FinOps Governance
              </h3>
              <p className="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">
                Unified multi-cloud architecture and operations across Microsoft Azure, AWS, and Google Cloud. Continuous 24/7 telemetry, Well-Architected governance, automated backups, and 30%+ FinOps cost reduction.
              </p>
            </div>
            <div className="pt-6">
              <Link
                href="/managed-services/managed-cloud"
                className="text-xs sm:text-sm font-semibold text-rose-500 hover:text-rose-400 flex items-center gap-1.5 transition-colors"
              >
                Learn More About Cloud Operations <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* 3. Cybersecurity */}
          <div className="p-8 sm:p-10 rounded-3xl bg-zinc-950/70 border border-white/[0.08] hover:border-zinc-700/80 transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/10 flex items-center justify-center text-rose-500">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-light text-white tracking-wide group-hover:text-rose-400 transition-colors">
                Managed Cybersecurity &amp; 24/7 SOC
              </h3>
              <p className="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">
                Round-the-clock Managed Detection &amp; Response (MDR), SIEM telemetry, vulnerability management, zero-trust network access, and Cyber Essentials / ISO 27001 regulatory compliance hardening.
              </p>
            </div>
            <div className="pt-6">
              <Link
                href="/managed-services/managed-cybersecurity"
                className="text-xs sm:text-sm font-semibold text-rose-500 hover:text-rose-400 flex items-center gap-1.5 transition-colors"
              >
                Learn More About Cybersecurity <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* 4. DevOps & SRE */}
          <div className="p-8 sm:p-10 rounded-3xl bg-zinc-950/70 border border-white/[0.08] hover:border-zinc-700/80 transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/10 flex items-center justify-center text-rose-500">
                <Terminal className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-light text-white tracking-wide group-hover:text-rose-400 transition-colors">
                DevOps Automation &amp; Kubernetes SRE
              </h3>
              <p className="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">
                Automated Infrastructure as Code (Terraform), robust GitHub Actions / GitLab CI/CD pipelines, production Kubernetes orchestration (EKS, AKS, GKE), and dedicated Site Reliability Engineering (SRE) pods.
              </p>
            </div>
            <div className="pt-6">
              <Link
                href="/managed-services/managed-devops"
                className="text-xs sm:text-sm font-semibold text-rose-500 hover:text-rose-400 flex items-center gap-1.5 transition-colors"
              >
                Learn More About DevOps &amp; SRE <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 05: Why Choose Devopstrio (Six Differentiators)
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 text-rose-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">
            <span>Competitive Advantage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">
            Why Businesses Choose <span className="font-normal text-rose-500">Devopstrio</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">
            Six foundational commitments that distinguish our operational delivery from legacy IT service providers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* 1 */}
          <div className="p-8 rounded-3xl bg-zinc-950/70 border border-white/[0.08] space-y-4">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-light text-white tracking-wide">1. Principal-Led Engineering</h3>
            <p className="text-sm text-zinc-400 font-normal leading-relaxed">
              Every client engagement is steered by senior cloud architects and seasoned DevOps engineers. Zero reliance on inexperienced triage scripts.
            </p>
          </div>

          {/* 2 */}
          <div className="p-8 rounded-3xl bg-zinc-950/70 border border-white/[0.08] space-y-4">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-light text-white tracking-wide">2. Complete Client Sovereignty</h3>
            <p className="text-sm text-zinc-400 font-normal leading-relaxed">
              Zero proprietary lock-in. You retain 100% root ownership of your cloud subscriptions, code repositories, and systems. We operate via open, standard tools.
            </p>
          </div>

          {/* 3 */}
          <div className="p-8 rounded-3xl bg-zinc-950/70 border border-white/[0.08] space-y-4">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-light text-white tracking-wide">3. Contractually Backed SLAs</h3>
            <p className="text-sm text-zinc-400 font-normal leading-relaxed">
              We stand behind our word with contractual credits: under 15-minute response times for critical production outages and 99.99% availability targets.
            </p>
          </div>

          {/* 4 */}
          <div className="p-8 rounded-3xl bg-zinc-950/70 border border-white/[0.08] space-y-4">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500">
              <Globe className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-light text-white tracking-wide">4. 24/7 Follow-the-Sun SRE</h3>
            <p className="text-sm text-zinc-400 font-normal leading-relaxed">
              Global operational centers in London, Tennessee, and India guarantee continuous, active shifts with structured handovers and no nighttime coverage drops.
            </p>
          </div>

          {/* 5 */}
          <div className="p-8 rounded-3xl bg-zinc-950/70 border border-white/[0.08] space-y-4">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500">
              <TrendingDown className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-light text-white tracking-wide">5. Continuous FinOps Governance</h3>
            <p className="text-sm text-zinc-400 font-normal leading-relaxed">
              We proactively eliminate cloud waste, rightsize underutilized instances, and negotiate commitment savings—delivering 30% to 40% cloud cost reductions.
            </p>
          </div>

          {/* 6 */}
          <div className="p-8 rounded-3xl bg-zinc-950/70 border border-white/[0.08] space-y-4">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-light text-white tracking-wide">6. Security-First Foundations</h3>
            <p className="text-sm text-zinc-400 font-normal leading-relaxed">
              Cyber Essentials accredited and ISO 27001 aligned. Every configuration, endpoint, and CI/CD deployment is hardened against modern attack vectors.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 06: Global Operations & Follow-the-Sun Centers
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 text-rose-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">
            <span>Global Operational Footprint</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">
            Global Operations <span className="font-normal text-rose-500">Centers</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">
            Our follow-the-sun operational footprint guarantees round-the-clock proactive monitoring, SRE telemetry, and rapid emergency incident triage across all global timezones.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companyData.offices.map((office, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-zinc-950/70 border border-white/[0.08] hover:border-zinc-700/80 hover:bg-zinc-900/60 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-light text-white group-hover:text-rose-400 transition-colors flex items-center gap-2 tracking-wide">
                    <MapPin className="w-4 h-4 text-rose-500" />
                    {office.city}, {office.country}
                  </span>
                  {office.isHeadquarters && (
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full font-medium bg-rose-500/15 text-rose-400 border border-rose-500/30">
                      Global HQ
                    </span>
                  )}
                </div>
                
                <p className="text-xs font-semibold text-rose-500 uppercase tracking-wider">
                  {office.role}
                </p>

                <p className="text-sm text-zinc-400 leading-relaxed font-normal whitespace-pre-line pt-1">
                  {office.address}
                </p>
              </div>

              <div className="pt-6 border-t border-white/[0.06] mt-4 flex items-center justify-between">
                <span className="text-xs text-zinc-500 font-mono">{office.phone}</span>
                <a
                  href={office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-zinc-400 hover:text-white flex items-center gap-1 transition-colors"
                >
                  View on Map <ExternalLink className="w-3.5 h-3.5 text-rose-500" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 07: Trust, Compliance & Final Partnership CTA
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
        {/* Compliance and Partner Badges */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-light text-white tracking-wide">
              Accreditations &amp; <span className="font-normal text-rose-500">Ecosystem Partnerships</span>
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-2 font-normal">
              Independently verified standards and formal technology ecosystem certifications.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {companyData.certifications.map((cert, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-zinc-950/70 border border-white/[0.08] space-y-2 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-rose-500 uppercase tracking-wider">
                      {cert.badge}
                    </span>
                    <ShieldCheck className="w-4 h-4 text-rose-500" />
                  </div>
                  <h4 className="text-base font-light text-white tracking-wide">{cert.name}</h4>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-2 font-normal leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Final Conversion CTA Banner */}
        <div className="p-10 sm:p-14 md:p-16 rounded-3xl bg-gradient-to-b from-zinc-950 via-zinc-900 to-black border border-white/[0.1] text-center space-y-6 relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-5">
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide leading-tight">
              Let&apos;s Build a More <span className="font-normal text-rose-500">Resilient Technology Future</span>.
            </h3>
            <p className="text-base sm:text-lg text-zinc-300 max-w-xl mx-auto font-normal leading-relaxed">
              Talk to our technology architects about how Devopstrio can transform your IT operations, multi-cloud platforms, and cybersecurity posture.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/request-consultation"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-semibold shadow-[0_0_24px_rgba(225,29,72,0.4)] flex items-center justify-center gap-2 transition-all group"
              >
                Schedule a Consultation
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto px-7 py-4 rounded-full bg-zinc-900/90 hover:bg-zinc-800 text-white text-xs sm:text-sm font-medium border border-white/10 transition-all shadow-md backdrop-blur-sm"
              >
                Contact Global Offices
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
