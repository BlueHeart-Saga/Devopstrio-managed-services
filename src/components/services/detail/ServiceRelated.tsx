"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Grid } from "lucide-react";

export interface RelatedServiceItem {
  slug: string;
  title: string;
  description: string;
  badge?: string;
  categoryName: string;
}

export interface ServiceRelatedProps {
  heading?: string;
  relatedServices: RelatedServiceItem[];
}

export const ServiceRelated: React.FC<ServiceRelatedProps> = ({
  heading = "Related Managed Services",
  relatedServices,
}) => {
  return (
    <section className="py-20 sm:py-24 bg-black border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-rose-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">
              <Grid className="w-4 h-4" />
              <span>Complementary Capabilities</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">
              {heading}
            </h2>
          </div>
          <Link
            href="/managed-services"
            className="text-sm sm:text-base font-semibold text-rose-500 hover:text-rose-400 flex items-center gap-2 transition-colors shrink-0"
          >
            <span>View Full Services Catalogue</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {relatedServices.map((rel) => {
            const href = rel.slug.startsWith("/")
              ? rel.slug
              : rel.slug.includes("/")
              ? `/${rel.slug}`
              : `/managed-services/${rel.slug}`;
            return (
              <Link
                key={rel.slug}
                href={href}
                className="p-8 rounded-3xl bg-zinc-950/70 border border-white/[0.08] hover:border-zinc-700/80 hover:bg-zinc-900/50 transition-all group flex flex-col justify-between space-y-6"
              >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                    {rel.categoryName}
                  </span>
                  {rel.badge && (
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20">
                      {rel.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-light text-white tracking-wide group-hover:text-rose-400 transition-colors">
                  {rel.title}
                </h3>

                <p className="text-sm sm:text-base text-zinc-300 font-normal line-clamp-3 leading-relaxed">
                  {rel.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.06] text-xs sm:text-sm font-semibold text-rose-500 group-hover:text-rose-400 flex items-center gap-1.5 transition-colors">
                <span>Explore Capabilities</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          );
        })}
        </div>
      </div>
    </section>
  );
};

export default ServiceRelated;
