"use client";

import React from "react";
import { Building2, Stethoscope, Scale, Rocket, ArrowRight } from "lucide-react";
import Link from "next/link";

export interface IndustryApplication {
  name: string;
  slug?: string;
  href?: string;
  description: string;
  complianceTags?: string[];
  iconType?: "finance" | "healthcare" | "legal" | "tech";
}

export interface ServiceIndustriesProps {
  heading?: string;
  subheading?: string;
  industries: IndustryApplication[];
}

export const ServiceIndustries: React.FC<ServiceIndustriesProps> = ({
  heading = "Tailored for Regulated & High-Growth Industries",
  subheading = "Every sector requires distinct security baselines, regulatory compliance, and workplace operational workflows.",
  industries,
}) => {
  const getIcon = (type?: string) => {
    switch (type) {
      case "finance":
        return <Building2 className="w-5 h-5 text-rose-500" />;
      case "healthcare":
        return <Stethoscope className="w-5 h-5 text-rose-500" />;
      case "legal":
        return <Scale className="w-5 h-5 text-rose-500" />;
      case "tech":
        return <Rocket className="w-5 h-5 text-rose-500" />;
      default:
        return <Building2 className="w-5 h-5 text-rose-500" />;
    }
  };

  return (
    <section className="py-20 sm:py-24 bg-black border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 text-rose-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">
            <Building2 className="w-4 h-4" />
            <span>Sector Specialization</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">
            {heading}
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            {subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {industries.map((ind, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-zinc-950/70 border border-white/[0.08] hover:border-zinc-700/80 hover:bg-zinc-900/50 transition-all flex flex-col justify-between group space-y-6"
            >
              <div className="space-y-4">
                <div className="w-11 h-11 rounded-xl bg-rose-500/10 flex items-center justify-center group-hover:bg-rose-500 group-hover:text-white transition-colors">
                  {getIcon(ind.iconType)}
                </div>

                <h3 className="text-xl sm:text-2xl font-light text-white tracking-wide group-hover:text-rose-400 transition-colors">
                  {ind.name}
                </h3>

                <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
                  {ind.description}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/[0.06]">
                {ind.complianceTags && ind.complianceTags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {ind.complianceTags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded bg-white/[0.04] text-[11px] font-mono text-zinc-400 border border-white/[0.06]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <Link
                  href={ind.href || (ind.slug ? `/industries/${ind.slug}` : "/industries")}
                  className="text-xs sm:text-sm font-semibold text-rose-500 hover:text-rose-400 flex items-center gap-1.5 transition-colors pt-2"
                >
                  <span>Industry Solutions</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceIndustries;
