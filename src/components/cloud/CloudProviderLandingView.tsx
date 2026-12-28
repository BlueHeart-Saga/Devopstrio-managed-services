import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProvider, getProviderServices } from "@/data/cloud";
import { cloudServiceHref } from "@/lib/serviceUrls";
import { ServiceCta } from "@/components/services/detail/ServiceCta";
import { ServiceFaq } from "@/components/services/detail/ServiceFaq";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

const ENGAGEMENT_STEPS = [
  {
    title: "Discovery Audit",
    description: <>{"A non-intrusive review of your estate under mutual NDA: "}<Link href="/cloud-architecture-review-managed-services" className="contextual-internal-link">{"architecture"}</Link>{", "}<Link href="/cloud-security-managed-services" className="contextual-internal-link">{"security posture"}</Link>{", spend and operational gaps."}</>,
  },
  {
    title: "Baseline & Landing Zone",
    description: <>{"We codify "}<Link href="/cloud-governance-managed-services" className="contextual-internal-link">{"guardrails"}</Link>{", identity, networking and monitoring as "}<Link href="/infrastructure-as-code-managed-services" className="contextual-internal-link">{"Infrastructure as Code"}</Link>{", so the estate is reproducible."}</>,
  },
  {
    title: "Onboard to 24/7 Operations",
    description: <>{"Runbooks, "}<Link href="/sre-observability-managed-services" className="contextual-internal-link">{"alert routing"}</Link>{" and escalation paths go live, typically within 7\u201314 business days."}</>,
  },
  {
    title: "Continuous Optimisation",
    description: <>{"Monthly service reviews covering reliability, "}<Link href="/finops-managed-services" className="contextual-internal-link">{"FinOps savings"}</Link>{", patch compliance and roadmap."}</>,
  },
];

/** Shared glass surface for every card on the page. */
const GLASS_CARD =
  "glass-card glass-card-hover border border-white/[0.08] hover:border-white/[0.16] transition-colors";

/** Height + shade per hero stat tile, giving the staggered look. */
const STAT_TILES = [
  "h-44 md:h-64 bg-zinc-900",
  "h-44 md:h-48 bg-zinc-800/70",
  "h-44 md:h-64 bg-zinc-900",
  "h-44 md:h-56 bg-zinc-800/70",
];

/** "/x/Microsoft-Azure.svg" → "Microsoft Azure" */
const logoName = (src: string) => src.split("/").pop()!.replace(/\.\w+$/, "").replace(/[-_]/g, " ");

interface CloudProviderLandingViewProps {
  providerSlug: string;
}

export const CloudProviderLandingView: React.FC<CloudProviderLandingViewProps> = ({
  providerSlug,
}) => {
  const provider = getProvider(providerSlug);
  const services = getProviderServices(providerSlug);

  if (!provider) {
    notFound();
  }

  return (
    <div className="bg-black text-white min-h-screen selection:bg-rose-500 selection:text-white">
      {/* ─── 1. HERO SECTION ─── */}
      <section className="relative overflow-hidden">
        {/* Subtle provider-branded ambient glow */}
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gradient-to-br ${provider.accentGradient} rounded-full blur-[130px] pointer-events-none opacity-40`}
        />

        {/* Breadcrumb: top-left, just under the navbar */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
          <Breadcrumbs
            currentPath={`/${providerSlug}`}
            items={[
              { name: "Managed Services", href: "/managed-services" },
              { name: provider.name },
            ]}
          />
        </div>

        {/* Centred heading, short subheading and actions */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-12 sm:pb-16 text-center space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight leading-[1.1] text-balance">
            {provider.heroTitle}
          </h1>

          <p className="text-lg sm:text-xl text-zinc-300 font-light leading-relaxed max-w-2xl mx-auto">
            {provider.heroSummary}
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2">
            <Link
              href="/request-it-assessment"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white text-black font-medium hover:bg-zinc-200 transition-colors text-base"
            >
              Request {provider.name} Audit
            </Link>
            <Link
              href="/request-consultation"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white/[0.08] text-white font-medium hover:bg-white/[0.14] transition-colors text-base"
            >
              Schedule 30-Min Architecture Discovery
            </Link>
          </div>
        </div>
      </section>

      {/* Key metrics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Staggered tiles: alternating heights and shades, bottom-aligned */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 items-end">
          {provider.stats.map((stat, idx) => (
            <div
              key={stat.label}
              title={stat.disclaimer}
              className={`flex flex-col justify-between rounded-lg p-5 sm:p-6 ${STAT_TILES[idx % STAT_TILES.length]}`}
            >
              <p className="text-4xl sm:text-5xl lg:text-6xl font-light text-zinc-100 tracking-tight">
                {stat.value}
              </p>
              <p className="flex items-center gap-2.5 text-sm sm:text-base text-zinc-300 font-light">
                <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-zinc-400" />
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── 2. PRACTICE OVERVIEW & PILLARS ─── */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight">
              Enterprise Engineering <br />
              <span className="font-normal text-white">Built for High Availability</span>
            </h2>
            <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
              {provider.overviewDescription}
            </p>
            {/* Sharp pull quote: straight accent rule, no rounded card */}
            <blockquote className="border-l-2 border-rose-500 bg-white/[0.03] py-5 pl-6 pr-5 text-base text-zinc-200 font-light italic leading-relaxed">
              &ldquo;{provider.marketLeadershipQuote}&rdquo;
            </blockquote>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {provider.pillars.map((pillar) => (
              <div key={pillar.title} className={`${GLASS_CARD} p-6 sm:p-7 space-y-4`}>
                <div className="flex items-center gap-3">
                  {pillar.logos.map((src) => (
                    <Image key={src} src={src} alt={`${logoName(src)} logo`} width={36} height={36} className="h-9 w-9 object-contain" />
                  ))}
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg sm:text-xl font-normal text-white tracking-wide leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-base font-light text-zinc-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. DEDICATED SERVICES PORTFOLIO DIRECTORY ─── */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-sm font-light uppercase tracking-widest text-rose-500">
              Complete Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight">
              {provider.servicesDirectoryTitle ? (
                provider.servicesDirectoryTitle.endsWith("Services Directory") ? (
                  <>
                    {provider.servicesDirectoryTitle.replace(/Services Directory$/, "").trim()}{" "}
                    <span className="font-normal text-rose-500">Services Directory</span>
                  </>
                ) : (
                  provider.servicesDirectoryTitle
                )
              ) : (
                <>
                  {provider.name} <span className="font-normal text-rose-500">Services Directory</span>
                </>
              )}
            </h2>
            <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
              {provider.servicesDirectoryDescription ||
                <>{"Explore our comprehensive range of specialized "}<Link href="/managed-services" className="contextual-internal-link">{"managed services"}</Link>{", "}<Link href="/cloud-consulting-managed-services" className="contextual-internal-link">{"consulting"}</Link>{", "}<Link href="/cloud-security-managed-services" className="contextual-internal-link">{"security"}</Link>{", and "}<Link href="/platform-engineering-managed-services" className="contextual-internal-link">{"platform engineering"}</Link>{" for "}{provider.name}{"."}</>}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Link
                key={service.id}
                href={cloudServiceHref(service.providerSlug, service.slug)}
                className={`${GLASS_CARD} p-7 flex flex-col justify-between group`}
              >
                <div className="space-y-4">
                  <h3 className="text-xl sm:text-2xl font-normal text-white group-hover:text-rose-400 transition-colors tracking-wide leading-snug">
                    {service.title}
                  </h3>

                  <p className="text-base font-light text-zinc-300 leading-relaxed line-clamp-4">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="pt-5 mt-6 border-t border-white/10 flex items-center justify-between text-sm font-light text-zinc-300 group-hover:text-white transition-colors">
                  <span className="font-normal">Explore Service Scope</span>
                  <span>P1 &lt; 15m SLA</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3b. ENGAGEMENT MODEL ─── */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-sm font-light uppercase tracking-widest text-rose-500">
              Getting Started
            </span>
            <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight">
              From First Call to <span className="font-normal text-white">Fully Managed</span>
            </h2>
            <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
              {provider.engagementSubtitle ||
                `How we onboard your ${provider.name} environment without disrupting your teams.`}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ENGAGEMENT_STEPS.map((step, idx) => (
              <div key={step.title} className={`${GLASS_CARD} p-6 sm:p-7 space-y-3`}>
                <span className="block text-sm font-mono text-rose-400">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg sm:text-xl font-normal text-white tracking-wide leading-snug">
                  {step.title}
                </h3>
                <p className="text-base font-light text-zinc-300 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 4. FREQUENTLY ASKED QUESTIONS ─── */}
      {/* Same accordion as the service sub-pages */}
      <ServiceFaq
        serviceTitle={provider.name}
        faqs={provider.faqs}
        heading={provider.faqTitle}
        subheading={provider.faqSubtitle}
      />

      {/* ─── 5. FINAL CONSULTATION CTA ─── */}
      <ServiceCta
        serviceTitle={provider.name}
        finalCta={{
          heading: `Accelerate Your ${provider.name} Operations`,
          description: `Partner with certified ${provider.name} principal architects and SREs. Schedule a 30-minute discovery session or request a full infrastructure health audit.`,
          primaryLabel: `Request ${provider.name} Assessment`,
          primaryHref: "/request-it-assessment",
          secondaryLabel: "Schedule Architecture Discovery",
          secondaryHref: "/request-consultation",
        }}
      />
    </div>
  );
};
