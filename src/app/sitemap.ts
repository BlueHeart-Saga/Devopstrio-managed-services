import { MetadataRoute } from "next";
import { servicesData } from "@/data/servicesData";
import { industriesData } from "@/data/industriesData";
import { locationsData } from "@/data/locationsData";
import { allLocalPages } from "@/data/localPages";
import { LOCAL_COUNTRIES, countryHubSlug } from "@/data/localCountries";
import { getAllCloudServices, supportedCloudProviders } from "@/data/cloud";
import { REDIRECTING_SERVICE_SLUGS } from "@/data/redirectingServiceSlugs";
import { cloudServiceHref, serviceHref } from "@/lib/serviceUrls";
import { insightsApi } from "@/lib/insightsApi";
import { buildInsightsNav } from "@/lib/insightsNav";
import { SITE_URL } from "@/lib/seo";
// Written by scripts/generate-lastmod.mjs (npm prebuild/predev) from git history
import lastmodDates from "@/data/generated/lastmod.json";

const LASTMOD = lastmodDates as Record<string, string>;

/** Last real content change for a page group, or nothing (Google then treats it as unknown). */
function lastmod(key: string): { lastModified?: Date } {
  const iso = LASTMOD[key];
  const d = iso ? new Date(iso) : null;
  return d && !Number.isNaN(d.getTime()) ? { lastModified: d } : {};
}

// Rebuilt hourly so new Insights posts appear without a redeploy.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL;

  const staticPages = [
    "",
    "/pricing",
    "/pricing/it-support-london-pricing",
    "/managed-services",
    "/industries",
    "/locations",
    "/service-finder",
    "/request-consultation",
    "/request-it-assessment",
    "/service-level-agreements",
    "/how-we-work",
    "/case-studies",
    "/insights",
    "/about",
    "/contact",
    "/sitemap",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    ...lastmod(`page:${route || "/"}`),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : route === "/pricing" ? 0.95 : 0.8,
  }));

  const legalPages = [
    "/privacy-policy",
    "/cookie-policy",
    "/terms-of-service",
    "/disclaimer",
    "/gdpr",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    ...lastmod(`page:${route}`),
    changeFrequency: "yearly" as const,
    priority: 0.3,
  }));

  // Insights: category pages + every published post (skipped if the CMS is unreachable)
  let insightPages: MetadataRoute.Sitemap = [];
  let insightIndexDate: Date | null = null;
  try {
    const posts = await insightsApi.getAllPosts();
    const categories = buildInsightsNav(posts).flatMap((s) => s.categories);
    const postDate = (p: (typeof posts)[number]) => {
      const d = new Date(p.date);
      return Number.isNaN(d.getTime()) ? null : d;
    };
    // A listing page last changed when its newest post was published
    const newest = (list: typeof posts) =>
      list.reduce<Date | null>((max, p) => {
        const d = postDate(p);
        return d && (!max || d > max) ? d : max;
      }, null);
    const withDate = (d: Date | null) => (d ? { lastModified: d } : {});
    insightIndexDate = newest(posts);
    insightPages = [
      ...categories.map((c) => ({
        url: `${baseUrl}/insights/${c.slug}`,
        ...withDate(newest(posts.filter((p) => p.category?.slug === c.slug))),
        changeFrequency: "weekly" as const,
        priority: 0.6,
      })),
      ...posts
        .filter((p) => p.slug && p.category?.slug)
        .map((p) => {
          return {
            url: `${baseUrl}/insights/${p.category.slug}/${p.slug}`,
            ...withDate(postDate(p)),
            changeFrequency: "monthly" as const,
            priority: 0.6,
            ...(p.image ? { images: [p.image] } : {}),
          };
        }),
    ];
  } catch {
    insightPages = [];
  }

  const cloudProviderPages = supportedCloudProviders.map((provider) => ({
    url: `${baseUrl}/${provider}`,
    ...lastmod(`provider:${provider}`),
    changeFrequency: "weekly" as const,
    priority: 0.95,
  }));

  const cloudServicePages = getAllCloudServices().map((service) => ({
    url: `${baseUrl}${cloudServiceHref(service.providerSlug, service.slug)}`,
    ...lastmod(`cloud:${service.providerSlug}`),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const servicePages = servicesData
    .filter((service) => !REDIRECTING_SERVICE_SLUGS.has(service.slug))
    .map((service) => ({
      url: `${baseUrl}${serviceHref(service.slug)}`,
      ...lastmod("services"),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    }));

  const industryPages = industriesData.map((ind) => ({
    url: `${baseUrl}/industries/${ind.slug}`,
    ...lastmod("industry"),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const locationPages = locationsData.map((loc) => ({
    url: `${baseUrl}/locations/${loc.slug}`,
    ...lastmod("location"),
    changeFrequency: "weekly" as const,
    priority: loc.slug === "it-support-london" ? 0.95 : 0.85,
  }));

  // City hubs and office service pages (local SEO)
  const localPages = allLocalPages().map((p) => ({
    url: `${baseUrl}/locations/${p.slug}`,
    ...lastmod("local"),
    changeFrequency: "monthly" as const,
    priority: p.kind === "office" ? 0.8 : 0.7,
  }));

  // Country hubs (UK, India, USA)
  const countryPages = LOCAL_COUNTRIES.map((c) => ({
    url: `${baseUrl}/locations/${countryHubSlug(c.key)}`,
    ...lastmod("country"),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  // The Insights hub lists the latest posts, so it changes when a post is published
  if (insightIndexDate) {
    const hub = staticPages.find((p) => p.url === `${baseUrl}/insights`);
    if (hub) Object.assign(hub, { lastModified: insightIndexDate });
  }

  return [
    ...staticPages,
    ...cloudProviderPages,
    ...cloudServicePages,
    ...servicePages,
    ...industryPages,
    ...locationPages,
    ...countryPages,
    ...localPages,
    ...insightPages,
    ...legalPages,
  ];
}
