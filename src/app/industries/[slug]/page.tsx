import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { industriesData } from "@/data/industriesData";
import { IndustryDetailHero } from "@/components/industries/IndustryDetailHero";
import { AccordionFaqSection, FaqItemWithTags } from "@/components/ui/AccordionFaqSection";
import Image from "next/image";
import { ServiceCta } from "@/components/services/detail/ServiceCta";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { IndustryTechLogos } from "@/components/industries/IndustryTechLogos";
import { IndustryCompliance } from "@/components/industries/IndustryCompliance";
import { CaseStudiesSection } from "@/components/home/CaseStudiesSection";

/** Short, reassuring lines under each "What We Deliver" card (by position). */
const DELIVER_NOTES = [
  "Handled end to end, so your team can focus on the work that matters.",
  "Checked continuously and explained clearly in your monthly report.",
  "Built in from day one, not bolted on later.",
  "Backed by one SLA and a team that knows your sector.",
];

const GLASS ="glass-card glass-card-hover border border-white/[0.08] hover:border-white/[0.16] transition-colors";

interface IndustryPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return industriesData.map((ind) => ({
    slug: ind.slug,
  }));
}

export async function generateMetadata({ params }: IndustryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = industriesData.find((i) => i.slug === slug);

  if (!industry) {
    return {
      title: "Industry Managed Services | Devopstrio",
    };
  }

  const pageTitle = industry.seoTitle || `${industry.name} IT & Cloud | Devopstrio`;
  const pageDescription = industry.seoDescription || industry.heroSubheadline;

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: {
      canonical: `/industries/${industry.slug}`,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: `https://msp.devopstrio.co.uk/industries/${industry.slug}`,
    },
  };
}

function getIndustryFaqs(industryName: string, compliance: string[]): FaqItemWithTags[] {
  const complianceStr = compliance.slice(0, 3).join(", ") || "ISO 27001 & Cyber Essentials";
  return [
    {
      question: `What makes Devopstrio different from other consultancies for ${industryName}?`,
      answer: (
        <>
          We don&apos;t assign junior support queues or generic playbooks. Every {industryName} environment is governed directly by senior sector architects with proven expertise in regulated environments. What we can tell you: our <span className="font-light text-rose-500">global delivery model</span> typically saves clients 15–50% compared to in-house hiring or traditional consultancy rates. Every proposal includes a transparent cost-benefit analysis.
        </>
      ),
      tags: ["15–50% Direct Savings", "Senior Sector Leads", "Zero Junior Scripts"],
    },
    {
      question: `How do you ensure strict regulatory compliance with ${complianceStr}?`,
      answer: (
        <>
          We codify compliance frameworks directly into our infrastructure blueprints. We enforce continuous posture assessment, immutable audit trails, role-based access controls, and automated drift detection aligned with {complianceStr} requirements, ensuring your environment is permanently audit-ready.
        </>
      ),
      tags: [compliance[0] || "Audit-Ready", compliance[1] || "ISO 27001", "Automated Guardrails"],
    },
    {
      question: `How do you price your managed services for ${industryName}?`,
      answer: (
        <>
          We offer transparent, predictable monthly subscription pricing with no hidden charges or punitive overage fees. We structure agreements with fixed-scope discovery and transparent SLAs so you have complete visibility over operational expenditure.
        </>
      ),
      tags: ["Predictable Monthly OPEX", "Fixed-Scope Available", "Transparent Billing"],
    },
    {
      question: `What contractual SLAs do you commit to for mission-critical ${industryName} systems?`,
      answer: (
        <>
          We contractually guarantee an <span className="font-light text-rose-500">under 15-minute response time</span> for Priority 1 critical incidents, supported by 99.99% availability commitments and legally backed financial credits under our Master Services Agreement.
        </>
      ),
      tags: ["< 15-Min Critical SLA", "99.99% Availability", "Financial Credits"],
    },
    {
      question: `How quickly can Devopstrio onboard our ${industryName} environment?`,
      answer: (
        <>
          Standard onboarding takes <span className="font-light text-rose-500">7 to 14 business days</span>. We begin under mutual NDA with a comprehensive architectural and security audit, establish zero-trust monitoring agents, and complete knowledge transfer without any interruption to active business operations.
        </>
      ),
      tags: ["7–14 Day Fast Track", "Zero Downtime Intake", "Mutual NDA First"],
    },
    {
      question: `How do you guarantee sovereign data residency and confidential data protection?`,
      answer: (
        <>
          We maintain strict regional data isolation in certified UK/EU sovereign cloud zones. We enforce customer-managed encryption keys (CMEK), end-to-end TLS 1.3 encryption, and granular least-privilege IAM policies to ensure data never leaves approved jurisdictional boundaries.
        </>
      ),
      tags: ["Sovereign Data Zones", "Customer-Managed Keys", "Zero-Trust Access"],
    },
    {
      question: `Can you support hybrid legacy systems alongside modern cloud platforms?`,
      answer: (
        <>
          Yes. Many {industryName} enterprises rely on legacy on-premises databases or specialized proprietary applications. We design high-speed, encrypted hybrid connectivity (AWS Direct Connect, Azure ExpressRoute) and modernize workloads incrementally without disruptive rip-and-replace risks.
        </>
      ),
      tags: ["Hybrid Cloud Architecture", "ExpressRoute / Direct Connect", "Legacy Modernization"],
    },
    {
      question: `How does Devopstrio protect ${industryName} against ransomware and cyber threats?`,
      answer: (
        <>
          Our 24/7 Security Operations Center (SOC) provides continuous MDR threat containment, heuristic anomaly detection, air-gapped immutable backups, and real-time incident remediation to stop threats before they impact operational continuity.
        </>
      ),
      tags: ["24/7 Human SOC", "Immutable Air-Gapped Vaults", "MDR Containment"],
    },
    {
      question: `Can our internal engineering and IT teams collaborate with your team?`,
      answer: (
        <>
          Yes. Over 65% of our clients operate in a co-managed model. We integrate directly into your internal communication channels (Slack, Microsoft Teams) and ticketing workflows (Jira, ServiceNow), acting as a natural, highly skilled extension of your team.
        </>
      ),
      tags: ["Co-Managed Model", "Shared Slack & Jira", "Team Augmentation"],
    },
    {
      question: `Do we retain 100% root ownership of all infrastructure, code, and configurations?`,
      answer: (
        <>
          Yes, unconditionally. All cloud subscriptions, Git repositories, pipeline scripts, and infrastructure-as-code assets remain 100% under your organization&apos;s direct root ownership with zero vendor lock-in.
        </>
      ),
      tags: ["100% Client Sovereignty", "Zero Vendor Lock-In", "Open Terraform / IaC"],
    },
  ];
}

export default async function IndustryDetailPage({ params }: IndustryPageProps) {
  const { slug } = await params;
  const industry = industriesData.find((i) => i.slug === slug);

  if (!industry) {
    notFound();
  }

  // Next 4 industries after this one (wrapping), so every page links to a different set.
  const at = industriesData.findIndex((i) => i.slug === industry.slug);
  const otherIndustries = [1, 2, 3, 4].map((n) => industriesData[(at + n) % industriesData.length]);
  const industryFaqs = getIndustryFaqs(industry.name, industry.compliance);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `https://msp.devopstrio.co.uk/industries/${industry.slug}#service`,
        name: `${industry.name} Managed IT & Cloud Operations`,
        description: industry.heroSubheadline,
        provider: {
          "@id": "https://devopstrio.co.uk/#organization",
        },
        areaServed: ["United Kingdom", "United States", "India", "Global"],
      },
      {
        "@type": "FAQPage",
        "@id": `https://msp.devopstrio.co.uk/industries/${industry.slug}#faq`,
        mainEntity: industryFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: typeof faq.answer === "string" ? faq.answer : `${faq.question} answered by Devopstrio engineering.`,
          },
        })),
      },
    ],
  };

  return (
    <div className="bg-black min-h-screen text-white font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. BREADCRUMB */}
      <div className="bg-black pt-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          currentPath={`/industries/${industry.slug}`}
          items={[{ name: "Industries", href: "/industries" }, { name: industry.name }]}
        />
      </div>

      {/* 2. HERO */}
      <IndustryDetailHero industry={industry} />

      {/* 3. OVERVIEW + OUTCOMES: label, intro statement, 3 equal stat cards */}
      <section className="pt-6 sm:pt-10 pb-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10">
          <p className="lg:col-span-3 flex items-center gap-3 text-sm text-zinc-400 font-light h-fit pt-2">
            Overview
            <span aria-hidden className="h-4 w-px bg-white/20" />
          </p>
          <p className="lg:col-span-9 text-2xl sm:text-3xl lg:text-4xl font-light leading-snug tracking-tight text-zinc-500 text-balance">
            <span className="text-white">At Devopstrio, we run IT for {industry.name.toLowerCase()}.</span>{" "}
            {industry.tagline}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          {industry.metrics.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col justify-between gap-10 sm:gap-16 rounded-xl bg-zinc-900/80 border border-white/[0.06] p-6 sm:p-7 min-h-[13rem] sm:min-h-[16rem]"
            >
              <p className="text-5xl sm:text-6xl font-light tracking-tight whitespace-nowrap" aria-label={metric.value}>
                {/* Digits in white, symbols and units in the accent colour */}
                {metric.value.split(/(\d+(?:[.,]\d+)?)/).filter(Boolean).map((part, i) => (
                  <span key={i} className={/^\d/.test(part) ? "text-white" : "text-rose-500"}>
                    {part}
                  </span>
                ))}
              </p>
              <p className="text-lg sm:text-xl font-normal text-white">{metric.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. WHAT WE DELIVER */}
      <section className="relative py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Soft colour glows behind the glass cards so the blur has something to show */}
        <div aria-hidden className="pointer-events-none absolute left-1/4 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-rose-600/20 blur-[110px]" />
        <div aria-hidden className="pointer-events-none absolute right-1/4 top-2/3 h-64 w-64 rounded-full bg-sky-500/10 blur-[110px]" />

        {/* Centred, short header */}
        <div className="relative text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight md:whitespace-nowrap">
            What We <span className="font-normal text-rose-500">Deliver</span>
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
            Outcomes built around the rules and risks of {industry.name.toLowerCase()}.
          </p>
        </div>

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
          {/* Feature card: image inset inside a glass frame */}
          <div className="lg:col-span-5 rounded-3xl border border-white/15 bg-white/[0.06] p-3 sm:p-4 backdrop-blur-xl shadow-[0_8px_40px_rgba(0,0,0,0.45)]">
            <div className="relative h-full min-h-[22rem] overflow-hidden rounded-2xl">
              <Image
                src={industry.image}
                alt={industry.name}
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              {/* Blurred caption panel */}
              <div className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4 rounded-2xl border border-white/15 bg-black/30 p-5 sm:p-6 backdrop-blur-md space-y-2">
                <p className="text-xl sm:text-2xl font-light leading-snug text-white text-balance">
                  Your sector&apos;s rules, built into every system we run.
                </p>
                <p className="text-sm sm:text-base font-light text-zinc-300">
                  Managed IT, cloud and security for {industry.name.toLowerCase()}.
                </p>
              </div>
            </div>
          </div>

          {/* 2 × 2 glass deliverable cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {industry.highlights.map((h, i) => (
              <div
                key={h}
                className="flex flex-col justify-end gap-2 rounded-3xl border border-white/15 bg-white/[0.06] p-6 sm:p-7 min-h-[9rem] sm:min-h-[11rem] backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_8px_32px_rgba(0,0,0,0.35)] hover:bg-white/[0.09] hover:border-white/25 transition-colors"
              >
                <p className="text-lg sm:text-xl font-normal text-white leading-snug">{h}</p>
                <p className="text-sm sm:text-base font-light text-zinc-300 leading-relaxed">{DELIVER_NOTES[i % DELIVER_NOTES.length]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CHALLENGES PAIRED WITH SOLUTIONS */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-sm font-light uppercase tracking-widest text-rose-500">Challenges and Solutions</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight">Your Challenges, Solved</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {[
            { label: "The challenges", items: industry.challenges, dot: "bg-zinc-500", text: "text-zinc-300", box: "bg-zinc-950/80" },
            { label: "How we solve them", items: industry.solutions, dot: "bg-rose-500", text: "text-white", box: "" },
          ].map((col) => (
            <div key={col.label} className={`${GLASS} ${col.box} p-7 sm:p-9 space-y-6`}>
              <h3 className="text-sm font-light uppercase tracking-widest text-zinc-400">{col.label}</h3>
              <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {col.items.map((item) => (
                  <li key={item} className={`py-5 flex items-start gap-3 text-base sm:text-lg font-light leading-relaxed ${col.text}`}>
                    <span aria-hidden className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${col.dot}`} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CAPABILITIES: heading left, numbered columns with thin dividers */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4 flex flex-col justify-between gap-8">
            <h2 className="text-4xl sm:text-5xl font-light text-white tracking-tight leading-[1.1]">
              What Our <br className="hidden lg:inline" />
              Team Runs
            </h2>
            <p className="text-base sm:text-lg font-light text-zinc-300 leading-relaxed max-w-sm">
              The capabilities our engineers deliver for {industry.name.toLowerCase()} every day, under one SLA.
            </p>
          </div>
          <ol className="lg:col-span-8 grid grid-cols-1 lg:grid-cols-4">
            {industry.keyCapabilities.slice(0, 4).map((cap, i) => (
              <li
                key={cap}
                className="flex flex-col justify-between gap-10 border-t lg:border-t-0 lg:border-l border-white/15 py-6 lg:py-2 lg:px-5 lg:min-h-[20rem]"
              >
                <span className="text-sm font-light text-zinc-500">{String(i + 1).padStart(2, "0")}</span>
                <p className="text-lg sm:text-xl font-light text-white leading-snug">{cap}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* COMPLIANCE: scrolling framework strip */}
      <IndustryCompliance frameworks={industry.compliance} />

      {/* 7. TECHNOLOGY WE RUN (12 vendor logos, full rows) */}
      <IndustryTechLogos slug={industry.slug} industryName={industry.name} />

      {/* 8. SECTOR CASE STUDIES & INSIGHTS */}
      <CaseStudiesSection
        titlePrefix="&ldquo;Proven results and client impact in "
        highlightText={industry.name}
        titleSuffix="&rdquo;"
        badge={`${industry.name.toUpperCase()} CASE STUDIES & PUBLICATIONS`}
        subtitle={`Explore real enterprise transformations, regulatory architecture blueprints, and technical publications tailored for ${industry.name.toLowerCase()} operations.`}
        defaultFilter="all"
        industrySlug={industry.slug}
        industryName={industry.name}
      />

      {/* 9. OTHER INDUSTRIES (4 image cards, full row) */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight">Explore Other Industries</h2>
          <Link href="/industries" className="text-base font-light text-rose-400 hover:text-rose-300 transition-colors">
            View all industries
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {otherIndustries.map((other) => (
            <Link key={other.slug} href={`/industries/${other.slug}`} className={`${GLASS} group flex flex-col overflow-hidden`}>
              <div className="relative h-40 w-full overflow-hidden">
                <Image
                  src={other.image}
                  alt={other.name}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6 gap-2">
                <h3 className="text-lg sm:text-xl font-normal text-white leading-snug group-hover:text-rose-400 transition-colors">
                  {other.name}
                </h3>
                <p className="text-sm sm:text-base font-light text-zinc-400 leading-relaxed line-clamp-2">{other.tagline}</p>
                <span className="mt-auto pt-3 text-sm font-light text-zinc-300 group-hover:text-white transition-colors">View industry</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 8. FAQ */}
      <AccordionFaqSection
        title="Questions we get asked every day."
        subtitle={`Everything you need to know about our ${industry.name} managed operations before we start working together. Can't find what you're looking for? Our team responds to every question — usually within the hour.`}
        items={industryFaqs}
      />

      {/* 9. FINAL CTA */}
      <ServiceCta
        serviceTitle={industry.name}
        finalCta={{
          heading: `IT Built for ${industry.name}`,
          description: `Book a 30-minute call with an engineer who knows ${industry.name.toLowerCase()}, or request a free assessment of your IT, cloud and security.`,
          primaryLabel: "Book a 30-Minute Call",
          primaryHref: "/request-consultation",
          secondaryLabel: "Get a Free IT Assessment",
          secondaryHref: "/request-it-assessment",
        }}
      />
    </div>
  );
}
