import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getPlainText } from "@/components/seo/Schemas";
import { locationsData } from "@/data/locationsData";
import { allLocalPages, getLocalPage } from "@/data/localPages";
import { LocalServicePage } from "@/components/locations/LocalServicePage";
import { LocalCityPage } from "@/components/locations/LocalCityPage";
import { LondonAreaPage } from "@/components/locations/LondonAreaPage";
import { CountryHubPage } from "@/components/locations/CountryHubPage";
import { LOCAL_COUNTRIES, countryHubSlug, getLocalCountry } from "@/data/localCountries";
import { LOCAL_SEO_OVERRIDES } from "@/data/localSeoOverrides";

interface LocationPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return locationsData.map((loc) => ({
    slug: loc.slug,
  }))
    .concat(allLocalPages().map((p) => ({ slug: p.slug })))
    .concat(LOCAL_COUNTRIES.map((c) => ({ slug: countryHubSlug(c.key) })));
}

/** Title and description for the city and office service pages. */
function localMetadata(slug: string): Metadata | null {
  const country = getLocalCountry(slug);
  if (country) {
    return buildMetadata({
      title: country.metaTitle,
      description: country.metaDescription,
      path: `/locations/${slug}`,
      section: country.name,
      keywords: [
        `managed IT services ${country.name}`,
        `IT support ${country.name}`,
        `cloud managed services ${country.name}`,
        `MSP ${country.name}`,
        `cybersecurity services ${country.name}`,
      ],
    });
  }
  const page = getLocalPage(slug);
  if (!page) return null;
  const override = LOCAL_SEO_OVERRIDES[slug];
  if (page.kind === "office") {
    const svc = page.service.name;
    const city = page.office.city;
    return buildMetadata({
      title: override?.title ?? `${svc} ${city} | Devopstrio`,
      description: override?.description ?? getPlainText(page.copy.intro[0]),
      path: `/locations/${slug}`,
      section: city,
      keywords: [`${svc} ${city}`, `${svc} services ${city}`, `${svc} near me`, `managed IT ${city}`, `IT support ${city}`],
    });
  }
  const city = page.city.name;
  return buildMetadata({
    title: override?.title ?? `Managed IT Services ${city} | Devopstrio`,
    description: override?.description ?? getPlainText(page.city.intro),
    path: `/locations/${slug}`,
    section: city,
    keywords: [`managed IT services ${city}`, `IT support ${city}`, `IT company ${city}`, `cloud services ${city}`, `cybersecurity ${city}`],
  });
}

export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const local = localMetadata(slug);
  if (local) return local;
  const location = locationsData.find((l) => l.slug === slug);

  if (!location) {
    return { title: "Location Not Found | Devopstrio", robots: { index: false, follow: true } };
  }

  const area = location.name.replace(/\s*\(.*\)$/, "");
  return buildMetadata({
    title: location.metaTitle,
    description: location.metaDescription,
    path: `/locations/${location.slug}`,
    section: area,
    keywords: [`IT support ${area}`, `managed IT services ${area}`, `IT company ${area}`, `IT support near me`, "IT support London"],
  });
}

export default async function LocationPage({ params }: LocationPageProps) {
  const { slug } = await params;

  // Country hubs, city hubs and office service pages (local SEO)
  const country = getLocalCountry(slug);
  if (country) return <CountryHubPage country={country} />;
  const local = getLocalPage(slug);
  if (local?.kind === "office") return <LocalServicePage office={local.office} service={local.service} copy={local.copy} />;
  if (local?.kind === "city") return <LocalCityPage city={local.city} />;

  const location = locationsData.find((l) => l.slug === slug);

  if (!location) {
    notFound();
  }

  return <LondonAreaPage location={location} />;
}
