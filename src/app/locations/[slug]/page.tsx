import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { 
  MapPin, 
  Clock, 
  ShieldCheck, 
  ArrowRight, 
  Headphones, 
  Laptop, 
  Cloud, 
  CheckCircle2, 
  Building2, 
  TrendingUp, 
  Lock, 
  Terminal, 
  Server, 
  Globe, 
  Cpu, 
  HeartPulse, 
  Users, 
  LifeBuoy, 
  Coins, 
  ShieldAlert,
  ChevronRight
} from "lucide-react";
import { locationsData, LocationDetail } from "@/data/locationsData";

interface LocationPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return locationsData.map((loc) => ({
    slug: loc.slug,
  }));
}

export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const location = locationsData.find((l) => l.slug === slug);

  if (!location) {
    return {
      title: "Location Not Found | Devopstrio",
    };
  }

  return {
    title: location.metaTitle,
    description: location.metaDescription,
    alternates: {
      canonical: `/locations/${location.slug}`,
    },
    openGraph: {
      title: location.metaTitle,
      description: location.metaDescription,
      url: `https://msp.devopstrio.co.uk/locations/${location.slug}`,
      siteName: "Devopstrio Managed Services",
      locale: "en_GB",
      type: "website",
    },
  };
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Headphones,
  Laptop,
  ShieldCheck,
  Cloud,
  TrendingUp,
  ShieldAlert,
  Lock,
  Terminal,
  Server,
  Globe,
  Cpu,
  HeartPulse,
  Users,
  Clock,
  LifeBuoy,
  Coins,
};

export default async function LocationPage({ params }: LocationPageProps) {
  const { slug } = await params;
  const location = locationsData.find((l) => l.slug === slug);

  if (!location) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20 selection:bg-rose-500 selection:text-white">
      {/* ─────────────────────────────────────────────────────────────
          SECTION 01: Hero with Local Badge, SLAs & CTAs
      ───────────────────────────────────────────────────────────── */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-8 pb-16">
        {/* Ambient background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-400 mb-6">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
          <Link href="/locations/it-support-london" className="hover:text-white transition-colors">Locations</Link>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
          <span className="text-zinc-200 font-medium">{location.name}</span>
        </nav>

        <div className="max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/90 border border-rose-500/30 text-xs sm:text-sm font-medium text-rose-400 shadow-[0_0_15px_rgba(225,29,72,0.15)]">
            <MapPin className="w-4 h-4 text-rose-500 animate-pulse" />
            <span>{location.tagline}</span>
            <span className="text-zinc-500">|</span>
            <span className="text-zinc-400 font-mono text-[11px]">{location.postcode}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight text-white leading-[1.1]">
            {location.heroTitle.split(" & ")[0]}
            {location.heroTitle.includes(" & ") && (
              <>
                {" & "}
                <span className="font-semibold text-rose-500">
                  {location.heroTitle.split(" & ")[1]}
                </span>
              </>
            )}
          </h1>

          <p className="text-base sm:text-xl text-zinc-300 font-normal leading-relaxed max-w-3xl">
            {location.heroSubheadline}
          </p>

          {/* Quick SLA Badges */}
          <div className="flex flex-wrap gap-4 pt-2">
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-zinc-900/80 border border-white/[0.08] text-xs font-medium text-zinc-300">
              <Clock className="w-4 h-4 text-rose-400" />
              <span>Remote Response: <strong className="text-white">{location.responseTime}</strong></span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-zinc-900/80 border border-white/[0.08] text-xs font-medium text-zinc-300">
              <MapPin className="w-4 h-4 text-cyan-400" />
              <span>On-site Dispatch: <strong className="text-white">{location.onsiteEta}</strong></span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-zinc-900/80 border border-white/[0.08] text-xs font-medium text-zinc-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Cyber Essentials Plus Aligned</span>
            </div>
          </div>

          {/* Hero CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
            <Link
              href="/request-it-assessment"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-medium text-sm transition-all shadow-[0_0_20px_rgba(225,29,72,0.4)] hover:shadow-[0_0_30px_rgba(225,29,72,0.6)]"
            >
              <span>Book Free London IT Audit</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/request-consultation"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white border border-white/[0.1] font-medium text-sm transition-colors"
            >
              <span>Speak with a Principal Engineer</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 02: Key Metrics & SLA Commitments
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-10 border-y border-white/[0.06]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {location.whyChooseUs.map((item, idx) => (
            <div key={idx} className="space-y-1">
              <p className="text-2xl sm:text-4xl font-light text-rose-500 tracking-tight">
                {item.metric}
              </p>
              <p className="text-xs sm:text-sm font-semibold text-white tracking-wide">
                {item.label}
              </p>
              <p className="text-xs text-zinc-400 font-normal leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 03: Local Business Challenges in this Area
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-16">
        <div className="max-w-3xl space-y-4 mb-10">
          <span className="text-xs uppercase font-semibold tracking-wider text-rose-500">
            Localized Operational Context
          </span>
          <h2 className="text-2xl sm:text-4xl font-light text-white tracking-tight">
            Common IT Obstacles in <span className="font-normal text-rose-400">{location.name}</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
            Fast-growing businesses in {location.name} ({location.postcode}) require zero friction. Traditional outsourced helpdesks fail to match the velocity and regulatory rigor demanded by modern London operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {location.localChallenges.map((challenge, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-zinc-950/60 border border-white/[0.06] hover:border-zinc-700/80 transition-all flex items-start gap-4"
            >
              <div className="w-8 h-8 rounded-lg bg-rose-500/10 border border-rose-500/30 flex items-center justify-center shrink-0 mt-0.5 text-rose-400 text-xs font-mono font-bold">
                0{idx + 1}
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed font-normal">
                {challenge}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 04: Tailored Managed Services Offered in this District
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-16">
        <div className="max-w-3xl space-y-4 mb-12">
          <span className="text-xs uppercase font-semibold tracking-wider text-rose-500">
            Comprehensive Service Scope
          </span>
          <h2 className="text-2xl sm:text-4xl font-light text-white tracking-tight">
            Enterprise Services Delivered to <span className="font-normal text-rose-400">{location.name}</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
            All services are backed by our London headquarters, senior principal engineers, and contractually committed response times.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {location.servicesOffered.map((svc, idx) => {
            const IconComponent = ICON_MAP[svc.icon] || Headphones;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-zinc-950/80 border border-white/[0.08] hover:border-rose-500/40 hover:bg-zinc-900/40 transition-all space-y-4 group"
              >
                <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 group-hover:bg-rose-600 group-hover:text-white transition-all shadow-[0_0_15px_rgba(225,29,72,0.2)]">
                  <IconComponent className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-medium text-white tracking-wide">
                  {svc.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                  {svc.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 05: Key Industries Supported Locally
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12 border-t border-white/[0.06]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="text-xs uppercase font-semibold tracking-wider text-rose-500 block mb-1">
              Sector Specialisms in {location.area}
            </span>
            <h3 className="text-xl sm:text-2xl font-light text-white">
              Sectors We Support Across <span className="font-normal text-rose-400">{location.name}</span>
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {location.keyIndustries.map((ind, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 rounded-full bg-zinc-900 text-xs text-zinc-300 border border-white/[0.08] font-normal"
              >
                {ind}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 06: Local FAQs with Rich Snippet Context
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-16">
        <div className="max-w-3xl space-y-4 mb-10">
          <span className="text-xs uppercase font-semibold tracking-wider text-rose-500">
            Frequently Asked Questions
          </span>
          <h2 className="text-2xl sm:text-4xl font-light text-white tracking-tight">
            Questions About IT Support in <span className="font-normal text-rose-400">{location.name}</span>
          </h2>
        </div>

        <div className="space-y-4 max-w-4xl">
          {location.faqs.map((faq, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-zinc-950/70 border border-white/[0.06] space-y-2.5"
            >
              <h3 className="text-base sm:text-lg font-medium text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{faq.q}</span>
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed font-normal pl-6">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 06b: Cross-District Local Network Navigation
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12 border-t border-white/[0.06]">
        <div className="space-y-4 mb-6">
          <span className="text-xs uppercase font-semibold tracking-wider text-rose-500">
            London Delivery Footprint
          </span>
          <h3 className="text-xl sm:text-2xl font-light text-white">
            Other London Districts We Support with Rapid Onsite SLAs
          </h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {locationsData
            .filter((l) => l.slug !== location.slug)
            .map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="p-3 rounded-xl bg-zinc-950/80 border border-white/[0.08] hover:border-rose-500/50 hover:bg-zinc-900/60 transition-all text-center group"
              >
                <p className="text-xs font-medium text-white group-hover:text-rose-400 transition-colors">
                  {loc.name.split(" (")[0]}
                </p>
                <p className="text-[10px] text-zinc-500 mt-0.5 font-mono">{loc.postcode.split(",")[0]}</p>
              </Link>
            ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 07: Final Location Conversion Banner
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-zinc-950 via-zinc-900 to-black border border-rose-500/30 text-center space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-4xl font-light text-white tracking-tight">
              Ready to Upgrade Your <span className="font-normal text-rose-500">{location.name}</span> IT Support?
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
              Book a complimentary 360° IT Posture & Security Review. Discover hidden vulnerabilities, licensing waste, and how our 15-minute SLA will protect your team.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/request-it-assessment"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-medium text-sm transition-all shadow-[0_0_20px_rgba(225,29,72,0.4)]"
            >
              Book Free IT Assessment
            </Link>
            <Link
              href="/pricing/it-support-london-pricing"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-white/[0.1] font-medium text-sm transition-colors"
            >
              View London Pricing Guide
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
