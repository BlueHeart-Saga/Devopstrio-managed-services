import { MetadataRoute } from "next";
import { servicesData } from "@/data/servicesData";
import { industriesData } from "@/data/industriesData";
import { locationsData } from "@/data/locationsData";
import { getAllCloudServices, supportedCloudProviders } from "@/data/cloud";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://msp.devopstrio.co.uk";

  const staticPages = [
    "",
    "/pricing",
    "/pricing/it-support-london-pricing",
    "/managed-services",
    "/industries",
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
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : route === "/pricing" ? 0.95 : 0.8,
  }));

  const cloudProviderPages = supportedCloudProviders.map((provider) => ({
    url: `${baseUrl}/${provider}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.95,
  }));

  const cloudServicePages = getAllCloudServices().map((service) => ({
    url: `${baseUrl}/${service.providerSlug}/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const servicePages = servicesData.map((service) => ({
    url: `${baseUrl}/managed-services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const industryPages = industriesData.map((ind) => ({
    url: `${baseUrl}/industries/${ind.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const locationPages = locationsData.map((loc) => ({
    url: `${baseUrl}/locations/${loc.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: loc.slug === "it-support-london" ? 0.95 : 0.85,
  }));

  return [
    ...staticPages,
    ...cloudProviderPages,
    ...cloudServicePages,
    ...servicePages,
    ...industryPages,
    ...locationPages,
  ];
}
