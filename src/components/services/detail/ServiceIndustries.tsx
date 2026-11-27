import React from "react";
import { industriesData } from "@/data/industriesData";
import { industryLinks } from "@/data/navigation";
import { IndustriesCarousel, type IndustryCard } from "./IndustriesCarousel";

/** Map a free-text industry name from service data to a navbar industry slug. */
const NAME_KEYWORDS: [RegExp, string][] = [
  [/bank|financ|fintech|insur/i, "financial-services"],
  [/health|life science|clinic|nhs|pharma/i, "healthcare"],
  [/legal|law|professional/i, "professional-services"],
  [/public sector|government|council/i, "public-sector"],
  [/non-profit|nonprofit|charit|third sector/i, "non-profit-charities"],
  [/educat|academ|school|universit/i, "education"],
  [/tech|saas|software|scaleup/i, "technology-software"],
  [/retail|e-commerce|ecommerce/i, "retail-ecommerce"],
  [/media|entertain|creative/i, "media-entertainment"],
  [/manufactur|industrial/i, "manufacturing"],
  [/logistic|supply chain|transport/i, "logistics-transportation"],
  [/energy|utilit|cleantech/i, "energy-utilities"],
  [/construct|real estate|property/i, "construction-engineering"],
];
const slugForIndustryName = (name: string) => NAME_KEYWORDS.find(([re]) => re.test(name))?.[1];

/** "NHS Data Security and Protection Toolkit (DSPT)" -> "DSPT"; keeps short tags as-is. */
const shortTag = (tag: string) => {
  const abbr = tag.match(/\(([^)]+)\)/)?.[1];
  return tag.length > 18 && abbr ? abbr : tag;
};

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

export const INDUSTRY_ASSET_IMAGES: Record<string, string> = {
  "financial-services": "/webp/assets/Industries/Banking & Finance.webp",
  "professional-services": "/webp/assets/Industries/Legal & Professional.webp",
  "public-sector": "/webp/assets/Industries/Public Sector & Government.webp",
  "non-profit-charities": "/webp/assets/Industries/Non-Profit & Third Sector.webp",
  "education": "/webp/assets/Industries/Education & Academia.webp",
  "healthcare": "/webp/assets/Industries/Healthcare & Life Sciences.webp",
  "technology-software": "/webp/assets/Industries/Technology & SaaS.webp",
  "retail-ecommerce": "/webp/assets/Industries/Retail & E-Commerce.webp",
  "media-entertainment": "/webp/assets/Industries/Media & Entertainment.webp",
  "manufacturing": "/webp/assets/Industries/Manufacturing & Industrial.webp",
  "logistics-transportation": "/webp/assets/Industries/Logistics & Supply Chain.webp",
  "energy-utilities": "/webp/assets/Industries/Energy, Utilities & Cleantech.webp",
  "construction-engineering": "/webp/assets/Industries/Construction & Real Estate.webp",
};

const FALLBACK_IMAGE = "/webp/assets/Industries/Public Sector & Government.webp";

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
  // Every service page shows all 13 navbar industries. The page's own
  // industries come first (with their page-specific compliance tags); the rest
  // follow in navbar order.
  const pageTags = new Map<string, string[]>();
  for (const ind of industries) {
    const slug = ind.slug || slugForIndustryName(ind.name);
    if (slug && !pageTags.has(slug) && ind.complianceTags?.length) pageTags.set(slug, ind.complianceTags);
    else if (slug && !pageTags.has(slug)) pageTags.set(slug, []);
  }
  const navOrder = industryLinks.map((l) => l.href.split("/").pop() as string);
  const ordered = [...navOrder.filter((s) => pageTags.has(s)), ...navOrder.filter((s) => !pageTags.has(s))];

  const cards: IndustryCard[] = ordered.map((slug) => {
    const data = industriesData.find((i) => i.slug === slug);
    const nav = industryLinks.find((l) => l.href.endsWith(`/${slug}`));
    const tags = pageTags.get(slug)?.length ? pageTags.get(slug)! : (data?.compliance ?? []).map(shortTag);
    return {
      key: slug,
      name: nav?.name || data?.name || slug,
      href: `/industries/${slug}`,
      image: INDUSTRY_ASSET_IMAGES[slug] || data?.image || FALLBACK_IMAGE,
      label: tags.length > 0 ? tags.slice(0, 2).join(" · ") : "Industry",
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
