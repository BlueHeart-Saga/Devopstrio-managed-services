import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  Boxes, 
  Lock, 
  TrendingUp, 
  Activity, 
  Workflow, 
  Server, 
  Globe, 
  Layers, 
  Terminal,
  ExternalLink,
  PhoneCall,
  Clock,
  Sparkles
} from "lucide-react";
import { getProvider, getProviderServices } from "@/data/cloud";
import { ServiceFaq } from "@/components/services/detail/ServiceFaq";
import { ServiceCta } from "@/components/services/detail/ServiceCta";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  ShieldCheck,
  Boxes,
  Lock,
  TrendingUp,
  Activity,
  Workflow,
  Server,
  Globe,
  Layers,
  Terminal,
};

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
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-black font-medium hover:bg-zinc-200 transition-colors text-sm"
            >
              <span>Request {provider.name} Audit</span>
              <ArrowRight className="w-4 h-4 text-black" />
            </Link>
            <Link
              href="/request-consultation"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/[0.08] text-white font-medium hover:bg-white/[0.14] transition-colors text-sm"
            >
              <span>Schedule 30-Min Architecture Discovery</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Key metrics (moved out of the hero to keep it simple) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {provider.stats.map((stat, idx) => (
            <div key={idx} className="p-5 sm:p-6 rounded-3xl glass-card text-center space-y-1.5">
              <p className="text-3xl sm:text-4xl font-light text-white tracking-tight">{stat.value}</p>
              <p className="text-sm sm:text-[15px] text-zinc-400">{stat.label}</p>
              {stat.disclaimer && <p className="text-xs text-zinc-500 leading-snug">{stat.disclaimer}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* ─── 2. PRACTICE OVERVIEW & PILLARS ─── */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-light uppercase tracking-widest text-rose-500">
              Practice Leadership
            </span>
            <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight">
              Enterprise Engineering <br />
              <span className="font-normal text-white">Built for High Availability</span>
            </h2>
            <p className="text-base text-zinc-300 font-light leading-relaxed">
              {provider.overviewDescription}
            </p>
            <blockquote className="p-4 rounded-2xl bg-zinc-950 border-l-2 border-rose-500 text-xs sm:text-sm text-zinc-300 font-light italic leading-relaxed">
              &ldquo;{provider.marketLeadershipQuote}&rdquo;
            </blockquote>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {provider.pillars.map((pillar, idx) => {
              const PillarIcon = ICON_MAP[pillar.icon] || ShieldCheck;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-zinc-950 border border-zinc-900 hover:border-zinc-800 transition-all space-y-3 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center text-rose-500 group-hover:scale-110 transition-transform">
                    <PillarIcon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-normal text-white tracking-wide">
                    {pillar.title}
                  </h3>
                  <p className="text-sm font-light text-zinc-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 3. DEDICATED SERVICES PORTFOLIO DIRECTORY ─── */}
      <section className="py-20 border-t border-zinc-900 bg-zinc-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-light uppercase tracking-widest text-rose-500">
              Complete Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight">
              {provider.name} <span className="font-normal text-rose-500">Services Directory</span>
            </h2>
            <p className="text-base text-zinc-400 font-light">
              Explore our comprehensive range of specialized managed services, consulting, security, and platform engineering for {provider.name}.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Link
                key={service.id}
                href={`/${service.providerSlug}/${service.slug}`}
                className="p-7 rounded-3xl bg-zinc-950 border border-zinc-900 hover:border-zinc-700 hover:bg-zinc-900/60 transition-all flex flex-col justify-between group shadow-lg"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span 
                      className="text-xs px-3 py-1 rounded-full font-light border"
                      style={{
                        backgroundColor: `${provider.accentColor}15`,
                        borderColor: `${provider.accentColor}40`,
                        color: "#ffffff"
                      }}
                    >
                      {service.badge || provider.name}
                    </span>
                    <span className="text-xs font-mono text-zinc-300 font-light">
                      {service.slaTier ? service.slaTier.split(" - ")[0] : "SLA 99.99%"}
                    </span>
                  </div>

                  <h3 className="text-xl font-normal text-white group-hover:text-rose-400 transition-colors tracking-wide leading-snug">
                    {service.title}
                  </h3>

                  <p className="text-sm font-light text-zinc-400 leading-relaxed line-clamp-3">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-zinc-900 flex items-center justify-between text-xs font-light text-zinc-300 group-hover:text-white transition-colors">
                  <span className="flex items-center gap-1.5 font-normal">
                    Explore Service Scope
                    <ArrowRight className="w-3.5 h-3.5 text-rose-500 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <span className="text-zinc-300">P1 &lt; 15m SLA</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 4. FREQUENTLY ASKED QUESTIONS ─── */}
      <section className="py-20 border-t border-zinc-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3">
            <span className="text-xs font-light uppercase tracking-widest text-rose-500">
              Common Inquiries
            </span>
            <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight">
              Frequently Asked <span className="font-normal text-white">Questions</span>
            </h2>
            <p className="text-sm text-zinc-400 font-light">
              Clear answers regarding our {provider.name} onboarding, access protocols, billing sovereignty, and SLAs.
            </p>
          </div>

          <div className="space-y-4">
            {provider.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-zinc-950 border border-zinc-900 space-y-2.5"
              >
                <h3 className="text-base font-normal text-white tracking-wide">
                  {faq.question}
                </h3>
                <p className="text-sm font-light text-zinc-400 leading-relaxed">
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
