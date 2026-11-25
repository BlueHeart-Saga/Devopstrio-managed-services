"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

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

/** "Managed Cybersecurity Services (MSSP)" → "Managed Cybersecurity" */
const shortName = (title: string) =>
  title
    .replace(/\s*\([^)]*\)\s*/g, " ")
    .replace(/\s+Services?$/i, "")
    .replace(/\s{2,}/g, " ")
    .trim();

export const ServiceRelated: React.FC<ServiceRelatedProps> = ({
  heading = "Related Managed Services",
  relatedServices,
}) => {
  return (
    <section className="pt-8 sm:pt-10 pb-12 sm:pb-16 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="space-y-3">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">
              {heading}
            </h2>
          </div>
          <Link
            href="/managed-services"
            className="text-sm sm:text-base font-semibold text-rose-500 hover:text-rose-400 inline-flex items-center gap-2 transition-colors"
          >
            <span>View Full Services Catalogue</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Simple premium cards: short service name + arrow only */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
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
                title={rel.title}
                aria-label={rel.title}
                className="group px-7 py-7 sm:py-8 rounded-3xl glass-card glass-card-hover flex items-center justify-between gap-6"
              >
                <h3 className="text-xl sm:text-2xl font-light text-white tracking-wide leading-snug group-hover:text-rose-300 transition-colors">
                  {shortName(rel.title)}
                </h3>
                <span className="shrink-0 w-11 h-11 rounded-full bg-white/[0.08] text-white flex items-center justify-center transition-all duration-300 group-hover:bg-rose-500 group-hover:translate-x-1">
                  <ArrowRight className="w-5 h-5" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServiceRelated;
