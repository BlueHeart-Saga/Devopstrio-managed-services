import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { servicesData } from "@/data/servicesData";
import { ServiceHeroBackground } from "@/components/services/ServiceHeroBackground";
import { 
  ArrowRight, 
  CheckCircle2, 
  ShieldAlert, 
  ChevronRight, 
  HelpCircle, 
  Clock, 
  Briefcase 
} from "lucide-react";

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found | Devopstrio Managed Services",
    };
  }

  return {
    title: `${service.title} | Devopstrio Managed Services`,
    description: service.shortDescription,
    alternates: {
      canonical: `/managed-services/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | Devopstrio Managed Services`,
      description: service.shortDescription,
      url: `https://msp.devopstrio.co.uk/managed-services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  // Related services
  const relatedServices = servicesData
    .filter((s) => s.slug !== service.slug && (s.category === service.category || Math.random() > 0.5))
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.title,
    "description": service.shortDescription,
    "provider": {
      "@type": "Organization",
      "name": "Devopstrio",
      "url": "https://msp.devopstrio.co.uk",
    },
    "serviceType": service.category,
    "areaServed": "Global",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Devopstrio Managed Services",
      "itemListElement": service.scopeOfServices.map((scope) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": scope.title,
          "description": scope.description,
        },
      })),
    },
  };

  return (
    <div className="bg-black min-h-screen text-white font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Breadcrumbs */}
      <div className="bg-black py-4 text-xs text-zinc-400 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
          <Link href="/managed-services" className="hover:text-white transition-colors">Managed Services</Link>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
          <span className="text-zinc-200 font-medium truncate">{service.title}</span>
        </div>
      </div>

      {/* 2. Hero Section */}
      <section className="relative py-16 md:py-24 bg-black overflow-hidden border-b border-white/[0.06]">
        {/* Dynamic Background: LightTunnel for Services Main Pages, Lightfall for Services Sub Pages */}
        <ServiceHeroBackground slug={service.slug} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl space-y-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-light text-white tracking-wide leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
              {service.heroHeadline}
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-zinc-400 leading-relaxed font-normal">
              {service.heroSubheadline}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/request-consultation"
                className="px-7 py-3.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-semibold shadow-[0_0_20px_rgba(225,29,72,0.35)] transition-all flex items-center gap-2 group"
              >
                Schedule Consultation
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/request-it-assessment"
                className="px-6 py-3.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-white text-xs sm:text-sm font-medium border border-white/10 transition-all"
              >
                Request Free Assessment
              </Link>
            </div>

            {/* SLA Badge Strip */}
            <div className="pt-4 flex flex-wrap items-center gap-3 text-xs sm:text-sm text-zinc-400">
              <span className="px-3.5 py-1.5 rounded-full bg-zinc-950/80 border border-white/[0.08] font-normal flex items-center gap-2">
                <Clock className="w-4 h-4 text-rose-500" />
                Guaranteed Response: &lt; 15 min P1
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-zinc-950/80 border border-white/[0.08] font-normal flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-rose-500" />
                Uptime Target: 99.99%
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-zinc-950/80 border border-white/[0.08] font-normal flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-rose-500" />
                Assigned Technical Account Manager
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Business Challenges & Our Solution */}
      <section className="py-20 bg-black border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Challenges */}
            <div className="p-8 rounded-2xl bg-zinc-950/70 border border-white/[0.08] space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center">
                  <ShieldAlert className="w-5 h-5 text-rose-500" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-light text-white tracking-wide">Common Business Challenges</h2>
                </div>
              </div>

              <div className="space-y-4">
                {service.businessChallenges.map((challenge, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm text-zinc-400 font-normal">
                    <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0 mt-1.5" />
                    <span>{challenge}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Solution */}
            <div className="p-8 rounded-2xl bg-zinc-950/70 border border-white/[0.08] space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-rose-500" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-light text-white tracking-wide">The Devopstrio Solution</h2>
                </div>
              </div>

              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-normal">
                {service.devopstrioSolution}
              </p>

              <div className="p-5 rounded-xl bg-zinc-900/60 border border-white/[0.06] space-y-2">
                <p className="text-xs sm:text-sm font-semibold text-rose-400 uppercase tracking-wider">Why This Outperforms Break-Fix Providers:</p>
                <p className="text-sm text-zinc-400 font-normal leading-relaxed">
                  Rather than reacting after downtime damages your business, we configure automated self-healing, continuous monitoring telemetry, and proactive patch engineering.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Scope of Managed Services */}
      <section className="py-20 bg-black border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-5xl font-light text-white tracking-wide leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
              Scope of <span className="font-normal text-rose-500">Managed Services</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 mt-3 font-normal">
              Clear, transparent operational responsibilities handled continuously under your service level agreement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.scopeOfServices.map((scope, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-zinc-950/70 border border-white/[0.08] hover:border-zinc-700/80 hover:bg-zinc-900/60 transition-all"
              >
                <div className="w-8 h-8 rounded-lg bg-rose-500/10 flex items-center justify-center mb-4 text-xs font-semibold text-rose-500">
                  0{idx + 1}
                </div>
                <h3 className="text-lg font-light text-white tracking-wide mb-2">{scope.title}</h3>
                <p className="text-sm text-zinc-400 font-normal leading-relaxed">{scope.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Business Benefits & Verified Impact */}
      <section className="py-20 bg-black border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-5xl font-light text-white tracking-wide leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
              Key Business <span className="font-normal text-rose-500">Benefits</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {service.businessBenefits.map((benefit, idx) => (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-zinc-950/70 border border-white/[0.08] hover:border-zinc-700/80 hover:bg-zinc-900/60 transition-all text-center"
              >
                <p className="text-4xl sm:text-5xl font-light text-rose-500 tracking-tight leading-none mb-3">
                  {benefit.metric}
                </p>
                <h3 className="text-base font-light text-white tracking-wide mb-2">{benefit.label}</h3>
                <p className="text-sm text-zinc-400 font-normal leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Technologies & Platforms */}
      <section className="py-16 bg-black border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-rose-500 mb-6">
            Technologies & Platforms Integrated
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 max-w-4xl mx-auto">
            {service.technologies.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-full bg-zinc-950/80 border border-white/[0.08] text-xs font-medium text-zinc-300 hover:text-white transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQs */}
      <section className="py-20 bg-black border-b border-white/[0.06]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-4xl font-light text-white tracking-wide">
              Questions About <span className="font-normal text-rose-500">{service.title}</span>
            </h2>
          </div>

          <div className="space-y-4">
            {service.faqs.map((faq, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-zinc-950/70 border border-white/[0.08] space-y-2">
                <h3 className="text-base sm:text-lg font-light text-white tracking-wide flex items-center gap-3">
                  <HelpCircle className="w-5 h-5 text-rose-500 shrink-0" />
                  {faq.question}
                </h3>
                <p className="text-sm text-zinc-400 font-normal leading-relaxed pl-8">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Related Services */}
      <section className="py-20 bg-black border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-light text-white tracking-wide">Related Managed Services</h2>
            </div>
            <Link href="/managed-services" className="text-xs sm:text-sm font-semibold text-rose-500 hover:text-rose-400 flex items-center gap-1.5 transition-colors">
              All Services <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                href={`/managed-services/${rel.slug}`}
                className="p-6 rounded-2xl bg-zinc-950/70 border border-white/[0.08] hover:border-zinc-700/80 hover:bg-zinc-900/60 transition-all group flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-base sm:text-lg font-light text-white tracking-wide group-hover:text-rose-400 transition-colors mb-2">
                    {rel.title}
                  </h3>
                  <p className="text-sm text-zinc-400 font-normal line-clamp-3 leading-relaxed">
                    {rel.shortDescription}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/[0.06] text-xs sm:text-sm font-semibold text-rose-500 group-hover:text-rose-400 flex items-center gap-1.5 transition-colors">
                  View Service <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Final Service CTA */}
      <section className="py-24 bg-black text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-3xl sm:text-5xl font-light text-white tracking-wide leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            Ready to Implement <span className="font-normal text-rose-500">{service.title}?</span>
          </h2>
          <p className="text-base text-zinc-400 max-w-xl mx-auto leading-relaxed font-normal">
            Book a 30-minute discovery consultation with our senior technical architects to review your requirements, design an onboarding plan, and review pricing options.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/request-consultation"
              className="px-8 py-3.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-semibold shadow-[0_0_20px_rgba(225,29,72,0.35)] transition-all"
            >
              Schedule Consultation
            </Link>
            <Link
              href="/request-it-assessment"
              className="px-6 py-3.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-white text-xs sm:text-sm font-medium border border-white/10 transition-all"
            >
              Request Free IT Assessment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
