import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

/**
 * Single source for page SEO metadata. Every page builds its metadata with
 * `buildMetadata` so each one gets the same complete set of tags:
 * title, description, keywords, canonical, Open Graph, Twitter card and robots.
 */

export const SITE_URL = siteConfig.url; // https://msp.devopstrio.co.uk
export const SITE_NAME = "Devopstrio Managed Services";

/** Brand terms appended to every page's keyword list. */
const BRAND_KEYWORDS = ["Devopstrio", "managed services provider", "MSP UK"];

export interface PageSeo {
  /** Full <title>; keep under ~60 characters including "| Devopstrio". */
  title: string;
  /** Meta description; aim for 120–160 characters. */
  description: string;
  /** Path starting with "/", e.g. "/pricing". Used for canonical and og:url. */
  path: string;
  /** Page-specific keywords (brand terms are added automatically). */
  keywords?: string[];
  /** Short label shown above the title on the generated social image. */
  section?: string;
  /** Override the generated social image (absolute or root-relative URL). */
  image?: string;
  noindex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
}

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path === "/" ? "" : path}`;
}

/** URL of the generated 1200×630 social card for a page. */
export function ogImageUrl(title: string, section?: string): string {
  const params = new URLSearchParams({ title: title.replace(/\s*\|\s*Devopstrio.*$/i, "") });
  if (section) params.set("section", section);
  return `/og?${params.toString()}`;
}

/** Trims a description to ~160 characters on a word boundary. */
export function clampDescription(text: string, max = 160): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:\-–—]$/, "")}…`;
}

/** Keyword list from a topic: the topic itself plus common search modifiers. */
export function topicKeywords(topic: string, extra: string[] = []): string[] {
  const t = topic.replace(/\s*\|.*$/, "").trim();
  return Array.from(new Set([t, `${t} UK`, `${t} services`, `${t} provider`, ...extra].map((k) => k.toLowerCase())));
}

export function buildMetadata(seo: PageSeo): Metadata {
  const url = absoluteUrl(seo.path);
  seo = { ...seo, description: clampDescription(seo.description) };
  const image = seo.image ?? ogImageUrl(seo.title, seo.section);
  const keywords = Array.from(new Set([...(seo.keywords ?? []), ...BRAND_KEYWORDS]));

  return {
    title: seo.title,
    description: seo.description,
    keywords,
    alternates: {
      canonical: seo.path,
      types: { "application/rss+xml": [{ url: "/feed.xml", title: "Devopstrio Insights" }] },
    },
    robots: seo.noindex
      ? { index: false, follow: true, googleBot: { index: false, follow: true } }
      : undefined,
    openGraph: {
      title: seo.title,
      description: seo.description,
      url,
      siteName: SITE_NAME,
      locale: "en_GB",
      type: seo.type ?? "website",
      images: [{ url: image, width: 1200, height: 630, alt: seo.title }],
      ...(seo.type === "article"
        ? {
            publishedTime: seo.publishedTime,
            modifiedTime: seo.modifiedTime,
            authors: seo.authors,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [image],
      site: "@devopstrio",
    },
  };
}
