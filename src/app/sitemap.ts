import { MetadataRoute } from "next";
import { servicesData } from "@/data/servicesData";
import { industriesData } from "@/data/industriesData";
import { locationsData } from "@/data/locationsData";
import { allLocalPages } from "@/data/localPages";
import { LOCAL_COUNTRIES, countryHubSlug } from "@/data/localCountries";
import { getAllCloudServices, supportedCloudProviders } from "@/data/cloud";
import { REDIRECTING_SERVICE_SLUGS } from "@/data/redirectingServiceSlugs";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://msp.devopstrio.co.uk";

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
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : route === "/pricing" ? 0.95 : 0.8,
  }));

  const cloudProviderPages = supportedCloudProviders.map((provider) => ({
    url: `${baseUrl}/${provider}`,
    changeFrequency: "weekly" as const,
    priority: 0.95,
  }));

  const cloudServicePages = getAllCloudServices().map((service) => ({
    url: `${baseUrl}/${service.providerSlug}/${service.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const servicePages = servicesData
    .filter((service) => !REDIRECTING_SERVICE_SLUGS.has(service.slug))
    .map((service) => ({
      url: `${baseUrl}/managed-services/${service.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    }));

  const industryPages = industriesData.map((ind) => ({
    url: `${baseUrl}/industries/${ind.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const locationPages = locationsData.map((loc) => ({
    url: `${baseUrl}/locations/${loc.slug}`,
    changeFrequency: "weekly" as const,
    priority: loc.slug === "it-support-london" ? 0.95 : 0.85,
  }));

  // City hubs and office service pages (local SEO)
  const localPages = allLocalPages().map((p) => ({
    url: `${baseUrl}/locations/${p.slug}`,
    changeFrequency: "monthly" as const,
    priority: p.kind === "office" ? 0.8 : 0.7,
  }));

  // Country hubs (UK, India, USA)
  const countryPages = LOCAL_COUNTRIES.map((c) => ({
    url: `${baseUrl}/locations/${countryHubSlug(c.key)}`,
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
  ];
}
