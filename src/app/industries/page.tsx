import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { industriesData } from "@/data/industriesData";
import { IndustriesHero } from "@/components/industries/IndustriesHero";
import { ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Industry Managed Services & Cloud Operations | Devopstrio",
  description:
    "Tailored enterprise managed IT, cloud architecture, and cybersecurity services for Financial Services, Healthcare, Retail, Legal, Manufacturing, and Tech Scaleups.",
  alternates: {
    canonical: "/industries",
  },
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function IndustriesIndexPage() {
  return (
    <div className="bg-black min-h-screen text-white font-sans">
      {/* 1. Main Industries Page Hero with React Bits <GridMotion /> */}
      <IndustriesHero />

      {/* 2. Industries Portfolio Grid */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">
            Enterprise Solutions by <span className="font-normal text-rose-500">Industry Sector</span>
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 font-normal">
            Every sector operates under distinct compliance mandates, uptime tolerances, and data governance frameworks. Select your industry to review our dedicated engineering capabilities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industriesData.map((ind) => (
            <Link
              key={ind.slug}
              href={`/industries/${ind.slug}`}
              className="group relative flex flex-col justify-between rounded-2xl bg-zinc-950/70 border border-white/[0.08] hover:border-rose-500/40 p-6 sm:p-7 transition-all duration-300 hover:shadow-[0_0_30px_rgba(244,63,94,0.12)] overflow-hidden"
            >
              {/* Subtle Ambient Hover Glow */}
              <div className="absolute top-0 right-0 -mr-16 -mt-16 w-36 h-36 bg-rose-600/10 rounded-full blur-3xl group-hover:bg-rose-600/20 transition-all pointer-events-none" />

              <div className="space-y-5">
                {/* Image preview */}
                <div className="relative w-full h-48 rounded-xl overflow-hidden border border-white/[0.06] bg-zinc-900">
                  <Image
                    src={ind.image}
                    alt={ind.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* SLA Badge in Corner */}
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/80 border border-white/10 text-[11px] font-medium text-rose-400 backdrop-blur-md">
                    {ind.slaTag}
                  </span>
                </div>

                <div>
                  <span className="text-[11px] uppercase tracking-wider text-rose-400 font-medium">
                    {ind.category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-light text-white group-hover:text-rose-400 transition-colors mt-1">
                    {ind.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-2 font-normal line-clamp-3 leading-relaxed">
                    {ind.tagline}
                  </p>
                </div>

                {/* Highlights tags */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {ind.highlights.slice(0, 3).map((h, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.06] text-[11px] text-zinc-300"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom CTA Action */}
              <div className="pt-6 mt-6 border-t border-white/[0.06] flex items-center justify-between text-xs sm:text-sm font-medium text-rose-500 group-hover:text-rose-400">
                <span>{ind.btnText}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Universal Regulatory Standards Banner */}
      <section className="py-16 bg-zinc-950/60 border-t border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-2xl sm:text-3xl font-light text-white">
              Enterprise Compliance & Accreditation Guarantee
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-2">
              Every managed deployment is hardened against industry-specific audits and regulatory oversight frameworks.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
            {["FCA Regulated", "NHS DSPT", "PCI-DSS Level 1", "Cyber Essentials Plus", "ISO 27001", "SOC 2 Type II"].map((item, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-zinc-900/60 border border-white/[0.06] flex flex-col items-center justify-center gap-2">
                <ShieldCheck className="w-5 h-5 text-rose-500" />
                <span className="text-xs font-medium text-zinc-300">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
