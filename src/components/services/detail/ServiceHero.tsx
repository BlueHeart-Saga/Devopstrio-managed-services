"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ServiceHeroBackground } from "../ServiceHeroBackground";

export interface ServiceHeroProps {
  slug: string;
  categoryName: string;
  categoryHref: string;
  title: string;
  headline?: string;
  subheadline?: string;
  badge?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  heroCtas?: {
    primary: { label: string; href: string };
    secondary: { label: string; href: string };
  };
  claims?: any[];
}

export const ServiceHero: React.FC<ServiceHeroProps> = ({
  slug,
  categoryName,
  categoryHref,
  title,
  headline,
}) => {
  const displayHeading = headline || title;

  return (
    <section className="relative min-h-[380px] sm:min-h-[440px] md:min-h-[480px] flex items-center bg-black overflow-hidden border-b border-white/[0.08] pt-16 pb-20 sm:pt-20 sm:pb-28">
      {/* Dynamic Background with LightTunnel WebGL */}
      <ServiceHeroBackground slug={slug} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full space-y-8 sm:space-y-10">
        {/* Breadcrumb Navigation with Structured Sub-Page Hierarchy */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs sm:text-sm text-zinc-400 font-mono flex-wrap"
        >
          <Link
            href="/"
            className="hover:text-white transition-colors flex items-center gap-1.5"
          >
            <span>Home</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
          <Link
            href="/managed-services"
            className="hover:text-white transition-colors"
          >
            <span>Managed Services</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
          <Link
            href={categoryHref}
            className="hover:text-white transition-colors"
          >
            <span>{categoryName}</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
          <span
            className="text-rose-400 font-medium truncate"
            aria-current="page"
          >
            {title}
          </span>
        </nav>

        {/* Hero Title Only – Ultra-Premium, Clean & Minimalist */}
        <div className="max-w-5xl">
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-white tracking-tight leading-[1.08]">
            {displayHeading}
          </h1>
        </div>
      </div>
    </section>
  );
};

export default ServiceHero;
