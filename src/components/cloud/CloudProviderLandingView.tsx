import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProvider, getProviderServices } from "@/data/cloud";
import { ServiceCta } from "@/components/services/detail/ServiceCta";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

const ENGAGEMENT_STEPS = [
  {
    title: "Discovery Audit",
    description: "A non-intrusive review of your estate under mutual NDA: architecture, security posture, spend and operational gaps.",
  },
  {
    title: "Baseline & Landing Zone",
    description: "We codify guardrails, identity, networking and monitoring as Infrastructure as Code, so the estate is reproducible.",
  },
  {
    title: "Onboard to 24/7 Operations",
    description: "Runbooks, alert routing and escalation paths go live, typically within 7–14 business days.",
  },
  {
    title: "Continuous Optimisation",
    description: "Monthly service reviews covering reliability, FinOps savings, patch compliance and roadmap.",
  },
];

/** Shared glass surface for every card on the page. */
const GLASS_CARD =
  "glass-card glass-card-hover border border-white/[0.08] hover:border-white/[0.16] transition-colors";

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
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24 text-center space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight leading-[1.1] text-balance">
            {provider.heroHeadline}
          </h1>

          <p className="text-lg sm:text-xl text-zinc-300 font-light leading-relaxed max-w-3xl mx-auto">
            {provider.heroSubheadline}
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
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {provider.stats.map((stat, idx) => (
            <div key={idx} className={`${GLASS_CARD} p-5 sm:p-7 text-center space-y-2`}>
              <p className="text-3xl sm:text-4xl font-light text-white tracking-tight">{stat.value}</p>
              <p className="text-base sm:text-lg text-zinc-200">{stat.label}</p>
              {stat.disclaimer && (
                <p className="text-sm text-zinc-400 font-light leading-relaxed">{stat.disclaimer}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ─── 2. PRACTICE OVERVIEW & PILLARS ─── */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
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
                <div className="flex items-center gap-2">
                  {pillar.logos.map((src) => (
                    <div
                      key={src}
                      className="h-11 w-11 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center"
                    >
                      <Image src={src} alt="" width={26} height={26} className="h-6 w-6 object-contain" />
                    </div>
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
      <section className="py-20 border-t border-zinc-900 bg-zinc-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-sm font-light uppercase tracking-widest text-rose-500">
              Complete Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight">
              {provider.name} <span className="font-normal text-rose-500">Services Directory</span>
            </h2>
            <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
              Explore our comprehensive range of specialized managed services, consulting, security, and platform engineering for {provider.name}.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Link
                key={service.id}
                href={`/${service.providerSlug}/${service.slug}`}
                className={`${GLASS_CARD} p-7 flex flex-col justify-between group`}
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="text-sm px-3 py-1 rounded-full font-light border"
                      style={{
                        backgroundColor: `${provider.accentColor}1A`,
                        borderColor: `${provider.accentColor}55`,
                        color: "#ffffff",
                      }}
                    >
                      {service.badge || provider.name}
                    </span>
                    <span className="text-sm font-mono text-zinc-300 font-light">
                      {service.slaTier ? service.slaTier.split(" - ")[0] : "SLA 99.99%"}
                    </span>
                  </div>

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
      <section className="py-20 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-sm font-light uppercase tracking-widest text-rose-500">
              Getting Started
            </span>
            <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight">
              From First Call to <span className="font-normal text-white">Fully Managed</span>
            </h2>
            <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
              How we onboard your {provider.name} environment without disrupting your teams.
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
      <section className="py-20 border-t border-zinc-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-4">
            <span className="text-sm font-light uppercase tracking-widest text-rose-500">
              Common Inquiries
            </span>
            <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight">
              Frequently Asked <span className="font-normal text-white">Questions</span>
            </h2>
            <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
              Clear answers regarding our {provider.name} onboarding, access protocols, billing sovereignty, and SLAs.
            </p>
          </div>

          <div className="space-y-4">
            {provider.faqs.map((faq, idx) => (
              <div key={idx} className={`${GLASS_CARD} p-6 sm:p-7 space-y-3`}>
                <h3 className="text-lg sm:text-xl font-normal text-white tracking-wide leading-snug">
                  {faq.question}
                </h3>
                <p className="text-base font-light text-zinc-300 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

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
