"use client";

import React from "react";
import { ServiceHeroBackground } from "../ServiceHeroBackground";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export interface ServiceHeroProps {
  slug: string;
  /** Full path of this page, e.g. /managed-services/server-management. */
  currentPath: string;
  /** Optional real parent page between "Managed Services" and this page (e.g. the Azure hub). */
  parent?: { name: string; href: string };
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
  currentPath,
  parent,
  title,
  headline,
}) => {
  const displayHeading = headline || title;

  return (
    <section className="relative flex flex-col bg-black overflow-hidden min-h-[360px] sm:min-h-[420px] md:min-h-[460px]">
      {/* Dynamic Background with LightTunnel WebGL */}
      <ServiceHeroBackground slug={slug} />

      {/* Breadcrumb: top-left, just under the navbar */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        <Breadcrumbs
          currentPath={currentPath}
          items={[
            { name: "Managed Services", href: "/managed-services" },
            ...(parent ? [parent] : []),
            { name: title },
          ]}
        />
      </div>

      {/* Heading: centred in the remaining hero space */}
      <div className="relative z-10 flex-1 flex items-center justify-center w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-12 sm:pb-20">
        <h1 className="max-w-5xl text-center text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white tracking-tight leading-[1.1] text-balance drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
          {displayHeading}
        </h1>
      </div>
    </section>
  );
};

export default ServiceHero;
