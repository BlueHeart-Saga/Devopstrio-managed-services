import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { companyData } from "@/data/companyData";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutAchievements } from "@/components/about/AboutAchievements";
import { SpecializedPortfolio } from "@/components/about/SpecializedPortfolio";
import { GlobalOperationsSection } from "@/components/about/GlobalOperationsSection";
import StarBorder from "@/components/ui/StarBorder";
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
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = buildMetadata({
  title: "About Devopstrio | UK IT Support & Cloud MSP",
  description:
    "Learn about Devopstrio, a UK-headquartered Managed Services Provider delivering 24/7 IT management, cloud operations, and SOC security under rigorous SLAs.",
  path: "/about",
  section: "About Us",
  keywords: ["about Devopstrio", "UK managed services provider", "IT support company London", "cloud MSP UK", "follow-the-sun IT operations"],
});

export default function AboutPage() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 relative z-10">
        <Breadcrumbs currentPath="/about" items={[{ name: "About Us" }]} />
      </div>
    <div className="bg-black min-h-screen text-white font-sans space-y-24 sm:space-y-32 pb-24">
      
      {/* ─────────────────────────────────────────────────────────────
          SECTION 01: Company Hero (Simple, Heading Only, MagicRings Background)
      ───────────────────────────────────────────────────────────── */}
      <AboutHero />

      {/* ─────────────────────────────────────────────────────────────
          SECTION 02: Stats Showcase & Brand Vision (Premium Reference UI)
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        {/* Top: 4 Stats Columns (3 Line-Framed + 1 Highlighted Red Gradient Card) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 items-stretch">
          {/* Stat 1 */}
          <div className="flex flex-col justify-between border-t border-b border-rose-500/30 py-5 sm:py-6">
            <p className="text-4xl sm:text-5xl lg:text-6xl font-light text-rose-500 tracking-tight">
              99.99%
            </p>
            <p className="text-sm sm:text-base text-zinc-300 font-light mt-4 leading-relaxed">
              Uptime SLA backed by self-healing systems
            </p>
          </div>

          {/* Stat 2 */}
          <div className="flex flex-col justify-between border-t border-b border-rose-500/30 py-5 sm:py-6">
            <p className="text-4xl sm:text-5xl lg:text-6xl font-light text-rose-500 tracking-tight">
              &lt; 15 min
            </p>
            <p className="text-sm sm:text-base text-zinc-300 font-light mt-4 leading-relaxed">
              Rapid incident triage by senior engineers
            </p>
          </div>

          {/* Stat 3 */}
          <div className="flex flex-col justify-between border-t border-b border-rose-500/30 py-5 sm:py-6">
            <p className="text-4xl sm:text-5xl lg:text-6xl font-light text-rose-500 tracking-tight">
              40%+
            </p>
            <p className="text-sm sm:text-base text-zinc-300 font-light mt-4 leading-relaxed">
              OPEX and multi-cloud cost reduction
            </p>
          </div>

          {/* Stat 4: Featured Red Gradient Card */}
          <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-rose-600 via-red-600 to-rose-950 text-white shadow-[0_20px_50px_rgba(225,29,72,0.35)] flex flex-col justify-between relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
            <div className="absolute top-0 right-0 w-36 h-36 bg-white/10 rounded-full blur-2xl pointer-events-none" />
            <p className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight relative z-10">
              24/7/365
            </p>
            <p className="text-sm sm:text-base text-white/95 font-medium mt-4 leading-relaxed relative z-10">
              Global follow-the-sun operations worldwide
            </p>
          </div>
        </div>

        {/* Bottom: Feel-Good Heading (Centered, Clean, No Wordy Paragraph) */}
        <div className="text-center max-w-4xl mx-auto pt-4 sm:pt-6">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
            &ldquo;Shaping the future of managed cloud and enterprise <span className="font-light text-rose-500">IT&rdquo;</span>
          </h2>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 03: Our Story, Mission & Guiding Values
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Origin Story */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 text-rose-500 text-sm sm:text-base font-semibold uppercase tracking-wider">
              <span>Our Story</span>
            </div>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
              &ldquo;Bridging traditional IT support with elite cloud <span className="font-light text-rose-500">engineering&rdquo;</span>
            </h2>
            <div className="text-zinc-200 font-normal leading-relaxed text-base sm:text-lg lg:text-xl">
              <p>
                Devopstrio was founded with a simple purpose: to bring true peace of mind to growing businesses by uniting reliable everyday IT care with world-class cloud and DevOps engineering. Instead of ticketing queues and rigid scripts, we stand beside you as a dedicated technology partner—keeping your systems secure, resilient, and effortless 24/7 so your team can focus on what you love and build the future with complete confidence.
              </p>
            </div>
          </div>

          {/* Right: Mission & Vision with StarBorder UI (No Icons) */}
          <div className="space-y-6 lg:pl-6">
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
              hover="brighten"
              sparkle={true}
              clickPulse
              theme="dark"
              backgroundColor="rgba(12, 12, 15, 0.85)"
              borderColor="rgba(244, 63, 94, 0.3)"
              className="w-full p-8 sm:p-10 rounded-3xl space-y-3 cursor-default shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            >
              <h3 className="text-2xl font-light text-white tracking-wide">
                Our Mission
              </h3>
              <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
                To liberate ambitious businesses from operational technology friction by delivering uncompromising reliability, sovereign cloud governance, and 24/7 security protection.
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
              hover="brighten"
              sparkle={true}
              clickPulse
              theme="dark"
              backgroundColor="rgba(12, 12, 15, 0.85)"
              borderColor="rgba(244, 63, 94, 0.3)"
              className="w-full p-8 sm:p-10 rounded-3xl space-y-3 cursor-default shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            >
              <h3 className="text-2xl font-light text-white tracking-wide">
                Our Vision
              </h3>
              <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
                To be the global benchmark for modern managed services—where engineering excellence, zero lock-in, and contractual accountability define every client partnership.
              </p>
            </StarBorder>
          </div>
        </div>

        {/* 4 Foundational Values */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-light text-white tracking-wide">
              The Principles That <span className="font-normal text-rose-500">Guide Us</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-7 sm:p-8 rounded-2xl bg-zinc-950/60 space-y-4 group hover:bg-zinc-900/40 transition-colors">
              <div className="w-14 h-14 sm:w-16 sm:h-16 relative">
                <Image
                  src="/assets/icon/icons8-technology-100.png"
                  alt="Engineering Excellence"
                  width={64}
                  height={64}
                  className="w-full h-full object-contain filter drop-shadow-[0_4px_16px_rgba(244,63,94,0.3)] transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h4 className="text-xl font-normal text-white tracking-wide">Engineering Excellence</h4>
              <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
                Senior practitioners only. We don&apos;t employ ticket-closing scripts or delegate your production infrastructure to junior triagers.
              </p>
            </div>

            <div className="p-7 sm:p-8 rounded-2xl bg-zinc-950/60 space-y-4 group hover:bg-zinc-900/40 transition-colors">
              <div className="w-14 h-14 sm:w-16 sm:h-16 relative">
                <Image
                  src="/assets/icon/icons8-nas-100.png"
                  alt="Complete Sovereignty"
                  width={64}
                  height={64}
                  className="w-full h-full object-contain filter drop-shadow-[0_4px_16px_rgba(244,63,94,0.3)] transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h4 className="text-xl font-normal text-white tracking-wide">Complete Sovereignty</h4>
              <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
                You retain 100% root ownership of your cloud accounts, code repositories, and credentials. Zero proprietary lock-in.
              </p>
            </div>

            <div className="p-7 sm:p-8 rounded-2xl bg-zinc-950/60 space-y-4 group hover:bg-zinc-900/40 transition-colors">
              <div className="w-14 h-14 sm:w-16 sm:h-16 relative">
                <Image
                  src="/assets/icon/icons8-comments-100.png"
                  alt="Total Transparency"
                  width={64}
                  height={64}
                  className="w-full h-full object-contain filter drop-shadow-[0_4px_16px_rgba(244,63,94,0.3)] transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h4 className="text-xl font-normal text-white tracking-wide">Total Transparency</h4>
              <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
                Direct Slack and Microsoft Teams integration, shared telemetry dashboards, and clear, contractually backed financial SLAs.
              </p>
            </div>

            <div className="p-7 sm:p-8 rounded-2xl bg-zinc-950/60 space-y-4 group hover:bg-zinc-900/40 transition-colors">
              <div className="w-14 h-14 sm:w-16 sm:h-16 relative">
                <Image
                  src="/assets/icon/icons8-sleep-mode-100.png"
                  alt="Relentless Reliability"
                  width={64}
                  height={64}
                  className="w-full h-full object-contain filter drop-shadow-[0_4px_16px_rgba(244,63,94,0.3)] transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h4 className="text-xl font-normal text-white tracking-wide">Relentless Reliability</h4>
              <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
                Round-the-clock follow-the-sun operations ensuring under 15-minute response times for critical incidents worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 04: Specialized Portfolio – Tech Capabilities
      ───────────────────────────────────────────────────────────── */}
      <SpecializedPortfolio />

      {/* ─────────────────────────────────────────────────────────────
          SECTION 05: Why Choose Devopstrio (Six Differentiators)
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-4xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
            &ldquo;Why leading enterprises choose <span className="font-light text-rose-500">Devopstrio&rdquo;</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* 1 */}
          <div className="p-8 rounded-3xl bg-zinc-950/60 space-y-4 group hover:bg-zinc-900/40 transition-colors">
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
            <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
              Every client engagement is steered by senior cloud architects and seasoned DevOps engineers. Zero reliance on inexperienced triage scripts.
            </p>
          </div>

          {/* 2 */}
          <div className="p-8 rounded-3xl bg-zinc-950/60 space-y-4 group hover:bg-zinc-900/40 transition-colors">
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
            <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
              Zero proprietary lock-in. You retain 100% root ownership of your cloud subscriptions, code repositories, and systems. We operate via open, standard tools.
            </p>
          </div>

          {/* 3 */}
          <div className="p-8 rounded-3xl bg-zinc-950/60 space-y-4 group hover:bg-zinc-900/40 transition-colors">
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
            <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
              We stand behind our word with contractual credits: under 15-minute response times for critical production outages and 99.99% availability targets.
            </p>
          </div>

          {/* 4 */}
          <div className="p-8 rounded-3xl bg-zinc-950/60 space-y-4 group hover:bg-zinc-900/40 transition-colors">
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
            <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
              Global operational centers in London, Tennessee, and India guarantee continuous, active shifts with structured handovers and no nighttime coverage drops.
            </p>
          </div>

          {/* 5 */}
          <div className="p-8 rounded-3xl bg-zinc-950/60 space-y-4 group hover:bg-zinc-900/40 transition-colors">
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
            <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
              We proactively eliminate cloud waste, rightsize underutilized instances, and negotiate commitment savings—delivering 30% to 40% cloud cost reductions.
            </p>
          </div>

          {/* 6 */}
          <div className="p-8 rounded-3xl bg-zinc-950/60 space-y-4 group hover:bg-zinc-900/40 transition-colors">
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
            <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
              Cyber Essentials accredited and ISO 27001 aligned. Every configuration, endpoint, and CI/CD deployment is hardened against modern attack vectors.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 06: Global Operations & Follow-the-Sun Centers
      ───────────────────────────────────────────────────────────── */}
      <GlobalOperationsSection />

      {/* ─────────────────────────────────────────────────────────────
          SECTION 07: Trust, Certifications & Final Partnership CTA
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <AboutAchievements />
      </section>

    </div>
    </>
  );
}
