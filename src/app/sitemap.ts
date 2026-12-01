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

// Rebuilt hourly so new Insights posts appear without a redeploy.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL;
  const now = new Date();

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
    lastModified: now,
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
    lastModified: now,
    changeFrequency: "yearly" as const,
    priority: 0.3,
  }));

  // Insights: category pages + every published post (skipped if the CMS is unreachable)
  let insightPages: MetadataRoute.Sitemap = [];
  try {
    const posts = await insightsApi.getAllPosts(1000);
    const categories = buildInsightsNav(posts).flatMap((s) => s.categories);
    insightPages = [
      ...categories.map((c) => ({
        url: `${baseUrl}/insights/${c.slug}`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.6,
      })),
      ...posts
        .filter((p) => p.slug && p.category?.slug)
        .map((p) => {
          const d = new Date(p.date);
          return {
            url: `${baseUrl}/insights/${p.category.slug}/${p.slug}`,
            lastModified: Number.isNaN(d.getTime()) ? now : d,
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
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.95,
  }));

  const cloudServicePages = getAllCloudServices().map((service) => ({
    url: `${baseUrl}${cloudServiceHref(service.providerSlug, service.slug)}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const servicePages = servicesData
    .filter((service) => !REDIRECTING_SERVICE_SLUGS.has(service.slug))
    .map((service) => ({
      url: `${baseUrl}${serviceHref(service.slug)}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    }));

  const industryPages = industriesData.map((ind) => ({
    url: `${baseUrl}/industries/${ind.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const locationPages = locationsData.map((loc) => ({
    url: `${baseUrl}/locations/${loc.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: loc.slug === "it-support-london" ? 0.95 : 0.85,
  }));

  // City hubs and office service pages (local SEO)
  const localPages = allLocalPages().map((p) => ({
    url: `${baseUrl}/locations/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: p.kind === "office" ? 0.8 : 0.7,
  }));

  // Country hubs (UK, India, USA)
  const countryPages = LOCAL_COUNTRIES.map((c) => ({
    url: `${baseUrl}/locations/${countryHubSlug(c.key)}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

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
