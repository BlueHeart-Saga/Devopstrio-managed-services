import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ClipboardCheck, LayoutGrid, MessagesSquare } from "lucide-react";
import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { industriesData } from "@/data/industriesData";
import { IndustriesHero } from "@/components/industries/IndustriesHero";
import { AccordionFaqSection, FaqItemWithTags } from "@/components/ui/AccordionFaqSection";
import { ServiceCta } from "@/components/services/detail/ServiceCta";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = buildMetadata({
  title: "Industry Managed Services & Cloud Operations | Devopstrio",
  description:
    "Tailored managed IT, cloud architecture, and 24/7 cybersecurity operations for UK financial services, healthcare, retail, manufacturing, and tech firms.",
  path: "/industries",
  section: "Industries",
  keywords: ["industry IT services", "IT for financial services", "healthcare IT support", "regulated industry MSP", "sector managed services"],
});

const INDUSTRIES_FAQS: FaqItemWithTags[] = [
  {
    question: "What makes Devopstrio different from other industry consultancies?",
    answer: (
      <>
        We don&apos;t deliver generic templates or hand your architecture over to junior offshore desks. Every industry practice at Devopstrio is led by senior domain architects who understand sector-specific regulatory mandates—from FCA/PRA in banking to NHS DSPT in healthcare and PCI-DSS 4.0 in retail. What we can tell you: our <Link href="/locations" className="contextual-internal-link">global delivery model</Link> typically saves clients 15–50% compared to in-house hiring or traditional consultancy rates.
      </>
    ),
    tags: ["15–50% Direct Savings", "Senior Sector Leads", "Zero Offshore Handoffs"],
  },
  {
    question: "How do you tailor your managed services to specific industry compliance requirements?",
    answer: (
      <>
        We build compliance directly into infrastructure-as-code blueprints. Whether implementing sovereign data boundaries for UK public sector workloads, immutable audit logging for financial trading desks, or NHS DSPT/UK GDPR-aligned patient encryption protocols, your infrastructure is pre-hardened against regulatory scrutiny from day one.
      </>
    ),
    tags: ["FCA / PRA Compliant", "NHS DSPT Aligned", "PCI-DSS 4.0 Ready"],
  },
  {
    question: "Do you provide audit-ready evidence and compliance documentation?",
    answer: (
      <>
        Yes. We furnish continuous compliance telemetry, automated audit trails, change management logs, and third-party attestation reports. During formal internal or external audits, our lead compliance engineers sit directly alongside your team to defend technical controls.
      </>
    ),
    tags: ["Audit Defense Support", "Automated Evidence Logs", "SOC 2 & ISO 27001"],
  },
  {
    question: "How quickly can your specialized industry pods be deployed?",
    answer: (
      <>
        Standard onboarding takes <Link href="/how-we-work" className="contextual-internal-link">7 to 14 business days</Link>. We begin under a mutual non-disclosure agreement (NDA) with an architecture and security gap assessment, integrate non-disruptively into your CI/CD pipelines, and assume monitoring duties without system downtime.
      </>
    ),
    tags: ["7–14 Day Fast Track", "Non-Disruptive Intake", "Mutual NDA First"],
  },
  {
    question: "What contractual SLAs do you commit to for regulated sector workloads?",
    answer: (
      <>
        We contractually guarantee an <Link href="/service-level-agreements" className="contextual-internal-link">under 15-minute response time</Link> for Priority 1 critical incidents, backed by 99.99% availability targets and legally binding service credits in our Master Services Agreement.
      </>
    ),
    tags: ["< 15-Min Critical SLA", "99.99% Availability", "Service Credits"],
  },
  {
    question: "Can you manage hybrid deployments connecting on-premises data centers to cloud?",
    answer: (
      <>
        Yes. Many enterprises in financial services, manufacturing, and legal maintain legacy on-prem or colocation databases. We design and maintain secure hybrid connectivity (AWS Direct Connect, Azure ExpressRoute) with zero-downtime migration pathways.
      </>
    ),
    tags: ["Hybrid Cloud Architecture", "ExpressRoute / Direct Connect", "Legacy Modernization"],
  },
  {
    question: "How do you guarantee sovereign data residency and jurisdiction compliance?",
    answer: (
      <>
        We configure strict regional boundaries ensuring customer data never traverses outside designated national or economic zones (e.g., UK-only, EU-only, or US-only sovereign regions) using customer-managed encryption keys (CMEK) and strict IAM boundary policies.
      </>
    ),
    tags: ["UK & EU Data Sovereignty", "Customer-Managed Keys", "GDPR / UK DPA 2018"],
  },
  {
    question: "How do you manage peak traffic events like Black Friday or high-frequency trading volumes?",
    answer: (
      <>
        We engineer predictive auto-scaling, decoupled event queues, multi-region failover, and CDN edge caching capable of handling 10x traffic surges with sub-second response times, validated via proactive synthetic load testing.
      </>
    ),
    tags: ["10x Traffic Surges", "Elastic Auto-Scaling", "Synthetic Load Testing"],
  },
  {
    question: "Can our internal IT and engineering teams collaborate with your team?",
    answer: (
      <>
        Absolutely. Over 65% of our clients operate in a co-managed model. We plug seamlessly into your existing Slack, Teams, and Jira boards, handling round-the-clock SRE operations and infrastructure maintenance while your engineers focus on core product delivery.
      </>
    ),
    tags: ["Co-Managed Operations", "Shared Slack & Jira", "Team Augmentation"],
  },
  {
    question: "Do we retain 100% root ownership of our cloud environments and code?",
    answer: (
      <>
        Yes, unconditionally. You retain full root administrative control over all cloud tenancies, code repositories, and encryption keys. We believe in earning your business every month, never locking you into proprietary wrappers.
      </>
    ),
    tags: ["100% Client Sovereignty", "Zero Lock-In", "Open-Standard IaC"],
  },
];

/** Staggered stat tiles (same style as the cloud pages). */
const HUB_STATS = [
  { value: String(industriesData.length), label: "Industries served", tile: "h-40 md:h-56 bg-zinc-900" },
  { value: "< 15 min", label: "P1 incident response", tile: "h-40 md:h-44 bg-zinc-800/70" },
  { value: "99.99%", label: "Target availability", tile: "h-40 md:h-56 bg-zinc-900" },
  { value: "24/7/365", label: "Operations coverage", tile: "h-40 md:h-48 bg-zinc-800/70" },
];

/** Extra tiles so the industry grid fills every row (13 + 3 = 16 = 4 × 4). */
const ACTION_TILES = [
  { title: "Not listed?", text: "Tell us about your sector and we will map our service to it.", href: "/request-consultation", cta: "Talk to an expert", icon: MessagesSquare },
  { title: "Free IT assessment", text: "A review of your IT, cloud and security against your sector's rules.", href: "/request-it-assessment", cta: "Request assessment", icon: ClipboardCheck },
  { title: "All managed services", text: "Browse every service we run, from IT support to cloud and security.", href: "/managed-services", cta: "View services", icon: LayoutGrid },
];

const SECTOR_CHALLENGES = [
  { title: "Regulation keeps changing", text: "FCA, NHS DSPT, PCI-DSS and UK GDPR each set their own rules for data, access and evidence. Keeping up is a job in itself." },
  { title: "Downtime costs more than IT", text: "A trading desk, clinic or checkout that stops loses revenue and trust in minutes, not days." },
  { title: "Attacks target your sector", text: "Ransomware and phishing campaigns are tuned to each industry's systems, suppliers and busy periods." },
  { title: "Legacy systems hold you back", text: "Older line-of-business apps and on-premises kit make cloud moves, security and audits harder." },
];

const COMPLIANCE_FRAMEWORKS = ["FCA", "NHS DSPT", "PCI-DSS", "Cyber Essentials Plus", "ISO 27001", "UK GDPR"];

const TAILOR_STEPS = [
  { step: "01", title: "Assess your sector's rules", text: "We map the regulations, contracts and uptime targets that apply to your business." },
  { step: "02", title: "Set a secure baseline", text: "Identity, devices, cloud and networks are configured to those rules from day one." },
  { step: "03", title: "Run it 24/7", text: "Monitoring, patching, backups and incident response under one SLA and one team." },
  { step: "04", title: "Stay audit-ready", text: "Monthly reports and evidence packs your auditors and board can use as they are." },
];

const GLASS = "glass-card glass-card-hover border border-white/[0.08] hover:border-white/[0.16] transition-colors";

export default function IndustriesIndexPage() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 relative z-10">
        <Breadcrumbs currentPath="/industries" items={[{ name: "Industries" }]} />
      </div>
    <div className="bg-black min-h-screen text-white font-sans">
      {/* 1. HERO */}
      <IndustriesHero />

      {/* 2. STATS STRIP */}
      <section className="pt-12 sm:pt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 items-end">
          {HUB_STATS.map((s) => (
            <div key={s.label} className={`flex flex-col justify-between rounded-lg p-5 sm:p-6 ${s.tile}`}>
              <p className="text-3xl sm:text-5xl lg:text-6xl font-light text-zinc-100 tracking-tight whitespace-nowrap">{s.value}</p>
              <p className="flex items-center gap-2.5 text-sm sm:text-base text-zinc-300 font-light">
                <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-zinc-400" />
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. INDUSTRY CARDS (13 industries + 3 action tiles = full rows) */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight">
            Choose Your <span className="font-normal text-rose-500">Industry</span>
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
            Each sector has its own rules, risks and uptime needs. Pick yours to see how we run IT for it.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {industriesData.map((ind) => (
            <Link key={ind.slug} href={`/industries/${ind.slug}`} className={`${GLASS} group flex flex-col overflow-hidden`}>
              <div className="relative h-44 w-full overflow-hidden">
                <Image
                  src={ind.image}
                  alt={ind.name}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6 gap-2">
                <h3 className="text-lg sm:text-xl font-normal text-white leading-snug group-hover:text-rose-400 transition-colors">
                  {ind.name}
                </h3>
                <p className="text-sm sm:text-base font-light text-zinc-400 leading-relaxed line-clamp-2">{ind.tagline}</p>
                <span className="mt-auto pt-3 text-sm font-light text-zinc-300 group-hover:text-white transition-colors">
                  View industry
                </span>
              </div>
            </Link>
          ))}
          {ACTION_TILES.map((t) => (
            <Link
              key={t.title}
              href={t.href}
              className={`${GLASS} group flex flex-col overflow-hidden`}
            >
              {/* Same height as the industry photos, so no card in the grid looks empty */}
              <div aria-hidden className="flex h-44 w-full items-center justify-center bg-gradient-to-br from-rose-600/40 via-rose-900/30 to-zinc-900">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
                  <t.icon className="h-8 w-8 text-white" />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6 gap-2">
                <h3 className="text-lg sm:text-xl font-normal text-white leading-snug">{t.title}</h3>
                <p className="text-sm sm:text-base font-light text-zinc-400 leading-relaxed">{t.text}</p>
                <span className="mt-auto pt-3 text-sm font-normal text-rose-400 group-hover:text-rose-300 transition-colors">{t.cta}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. COMMON CHALLENGES */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-sm font-light uppercase tracking-widest text-rose-500">Why Sector Expertise</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight">
            Challenges Every Industry Shares
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SECTOR_CHALLENGES.map((c) => (
            <div key={c.title} className={`${GLASS} p-6 sm:p-7 space-y-3`}>
              <h3 className="text-lg sm:text-xl font-normal text-white leading-snug">{c.title}</h3>
              <p className="text-base font-light text-zinc-300 leading-relaxed">{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. COMPLIANCE WE WORK TO */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-sm font-light uppercase tracking-widest text-rose-500">Compliance</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight">
            Frameworks We Work To
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
            We align your IT, cloud and security operations with the standards your sector is measured against.
          </p>
        </div>
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px rounded-2xl overflow-hidden bg-white/[0.08]">
          {COMPLIANCE_FRAMEWORKS.map((f) => (
            <li key={f} className="bg-black flex items-center justify-center text-center px-4 py-7 text-base sm:text-lg font-light text-zinc-200">
              {f}
            </li>
          ))}
        </ul>
      </section>

      {/* 6. HOW WE TAILOR BY INDUSTRY */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-sm font-light uppercase tracking-widest text-rose-500">How We Work</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight">
            Tailored to Your Sector in 4 Steps
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TAILOR_STEPS.map((s) => (
            <div key={s.step} className={`${GLASS} p-6 sm:p-7 space-y-3`}>
              <span className="block text-sm font-mono text-rose-400">{s.step}</span>
              <h3 className="text-lg sm:text-xl font-normal text-white leading-snug">{s.title}</h3>
              <p className="text-base font-light text-zinc-300 leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. FAQ */}
      <AccordionFaqSection
        topic="industry-specific managed IT"
        items={INDUSTRIES_FAQS}
      />

      {/* 8. FINAL CTA */}
      <ServiceCta
        serviceTitle="Industry IT"
        finalCta={{
          heading: "Not Sure Where to Start?",
          description: "Book a 30-minute call with an engineer who knows your sector, or request a free assessment of your IT, cloud and security.",
          primaryLabel: "Book a 30-Minute Call",
          primaryHref: "/request-consultation",
          secondaryLabel: "Get a Free IT Assessment",
          secondaryHref: "/request-it-assessment",
        }}
      />
    </div>
    </>
  );
}
