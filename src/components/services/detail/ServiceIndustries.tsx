import React from "react";
import { industriesData } from "@/data/industriesData";
import { IndustriesCarousel, type IndustryCard } from "./IndustriesCarousel";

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

const FALLBACK_IMAGE = "/assets/industries/Government-and-Public-Sector.webp";

/**
 * Industries as image cards in a sliding row. Server component: images come from
 * industriesData (same image as each industry's own page) without shipping that data
 * to the browser; only the small carousel controls run client-side.
 * Text kept short on purpose: a small label (top compliance frameworks), the name and
 * "Learn more". The full description stays in the page for search engines.
 */
export const ServiceIndustries: React.FC<ServiceIndustriesProps> = ({
  heading = "Tailored for Regulated & High-Growth Industries",
  subheading = "Every sector requires distinct security baselines, regulatory compliance, and workplace operational workflows.",
  industries,
}) => {
  if (industries.length === 0) return null;

  const cards: IndustryCard[] = industries.map((ind, idx) => {
    const match = ind.slug ? industriesData.find((i) => i.slug === ind.slug) : undefined;
    return {
      key: ind.slug || `${idx}-${ind.name}`,
      name: ind.name,
      href: ind.href || (ind.slug ? `/industries/${ind.slug}` : "/industries"),
      image: match?.image || FALLBACK_IMAGE,
      label: ind.complianceTags && ind.complianceTags.length > 0 ? ind.complianceTags.slice(0, 2).join(" · ") : "Industry",
    };
  });

  return (
    <section className="pt-8 sm:pt-10 pb-12 sm:pb-16 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">{heading}</h2>
          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">{subheading}</p>
        </div>

        <IndustriesCarousel cards={cards} />

        {/* Full industry descriptions for search engines and screen readers */}
        <div className="sr-only">
          {industries.map((ind) => (
            <p key={ind.name}>
              {ind.name}: {ind.description}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceIndustries;
