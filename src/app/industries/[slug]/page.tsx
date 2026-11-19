import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { industriesData } from "@/data/industriesData";
import { IndustryDetailHero } from "@/components/industries/IndustryDetailHero";
import {
  ChevronRight,
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Clock,
  Layers,
  Lock,
  Zap,
} from "lucide-react";

interface IndustryPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamic = "force-dynamic";
export const revalidate = 0;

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

  return {
    title: `${industry.name} Managed IT & Cloud Operations | Devopstrio`,
    description: industry.tagline,
    alternates: {
      canonical: `/industries/${industry.slug}`,
    },
    openGraph: {
      title: `${industry.name} Managed Services | Devopstrio`,
      description: industry.tagline,
      url: `https://msp.devopstrio.co.uk/industries/${industry.slug}`,
    },
  };
}

export default async function IndustryDetailPage({ params }: IndustryPageProps) {
  const { slug } = await params;
  const industry = industriesData.find((i) => i.slug === slug);

  if (!industry) {
    notFound();
  }

  const otherIndustries = industriesData.filter((i) => i.slug !== industry.slug).slice(0, 3);

  return (
    <div className="bg-black min-h-screen text-white font-sans">
      {/* 1. Breadcrumbs */}
      <div className="bg-black py-4 text-xs text-zinc-400 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
          <Link href="/industries" className="hover:text-white transition-colors">
            Industries
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
          <span className="text-zinc-200 font-medium truncate">{industry.name}</span>
        </div>
      </div>

      {/* 2. Hero Section with React Bits <PixelSnow /> */}
      <IndustryDetailHero industry={industry} />

      {/* 3. Industry Challenges vs Our Solution Grid */}
      <section className="py-20 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Challenges */}
          <div className="p-8 sm:p-10 rounded-2xl bg-zinc-950/70 border border-white/[0.08] space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center">
                <ShieldAlert className="w-5 h-5 text-rose-500" />
              </div>
              <div>
                <h2 className="text-2xl font-light text-white">Sector Challenges</h2>
                <p className="text-xs text-zinc-400">Critical operational hurdles in {industry.name}</p>
              </div>
            </div>

            <ul className="space-y-4">
              {industry.challenges.map((c, i) => (
                <li key={i} className="flex items-start gap-3.5 text-sm text-zinc-300 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-2" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div className="p-8 sm:p-10 rounded-2xl bg-zinc-950/70 border border-rose-500/20 space-y-6 shadow-[0_0_30px_rgba(244,63,94,0.06)]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-rose-500" />
              </div>
              <div>
                <h2 className="text-2xl font-light text-white">Devopstrio Solution</h2>
                <p className="text-xs text-zinc-400">Hardened architecture & proactive managed care</p>
              </div>
            </div>

            <ul className="space-y-4">
              {industry.solutions.map((s, i) => (
                <li key={i} className="flex items-start gap-3.5 text-sm text-zinc-300 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0 mt-2" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Key Capabilities & Regulatory Compliance */}
      <section className="py-16 md:py-20 bg-zinc-950/60 border-t border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="text-3xl font-light text-white">
              Specialized Capabilities & Frameworks
            </h3>
            <p className="text-sm text-zinc-400">
              Technical deliverables engineered specifically for {industry.name}.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Capabilities */}
            <div className="p-8 rounded-xl bg-zinc-900/40 border border-white/[0.06] space-y-4">
              <h4 className="text-lg font-medium text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-rose-500" />
                Key Operational Deliverables
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {industry.keyCapabilities.map((cap, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Compliance */}
            <div className="p-8 rounded-xl bg-zinc-900/40 border border-white/[0.06] space-y-4">
              <h4 className="text-lg font-medium text-white flex items-center gap-2">
                <Lock className="w-5 h-5 text-rose-500" />
                Supported Compliance Standards
              </h4>
              <div className="flex flex-wrap gap-2.5 pt-2">
                {industry.compliance.map((comp, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-lg bg-zinc-800/80 border border-white/10 text-xs font-normal text-zinc-200 flex items-center gap-2"
                  >
                    <ShieldCheck className="w-4 h-4 text-rose-500" />
                    {comp}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Metrics & Impact Stats */}
      <section className="py-16 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-2xl bg-zinc-950/80 border border-white/[0.08] text-center">
          <h3 className="text-2xl sm:text-3xl font-light text-white mb-8">
            Measurable Outcomes for {industry.name}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
            {industry.metrics.map((metric, idx) => (
              <div key={idx} className="pt-4 md:pt-0">
                <p className="text-4xl sm:text-5xl font-light text-rose-500 tracking-tight">
                  {metric.value}
                </p>
                <p className="text-xs sm:text-sm text-zinc-400 mt-2 font-normal">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Explore Other Industries Strip */}
      <section className="py-16 bg-black border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-xl sm:text-2xl font-light text-white">Explore Other Industries</h3>
            <Link href="/industries" className="text-xs sm:text-sm text-rose-400 hover:text-rose-300 flex items-center gap-1">
              View All Industries <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherIndustries.map((other) => (
              <Link
                key={other.slug}
                href={`/industries/${other.slug}`}
                className="group p-5 rounded-xl bg-zinc-950/70 border border-white/[0.08] hover:border-rose-500/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] uppercase text-rose-400 font-medium">{other.category}</span>
                  <h4 className="text-lg font-light text-white group-hover:text-rose-400 transition-colors mt-1">
                    {other.name}
                  </h4>
                  <p className="text-xs text-zinc-400 mt-1 line-clamp-2">{other.tagline}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-white/[0.06] flex items-center justify-between text-xs text-rose-500 font-medium">
                  <span>Explore Sector</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
