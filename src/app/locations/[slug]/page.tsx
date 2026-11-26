import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { locationsData } from "@/data/locationsData";
import { allLocalPages, getLocalPage } from "@/data/localPages";
import { LocalServicePage } from "@/components/locations/LocalServicePage";
import { LocalCityPage } from "@/components/locations/LocalCityPage";
import { LondonAreaPage } from "@/components/locations/LondonAreaPage";
import { CountryHubPage } from "@/components/locations/CountryHubPage";
import { LOCAL_COUNTRIES, countryHubSlug, getLocalCountry } from "@/data/localCountries";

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
    const url = `https://msp.devopstrio.co.uk/locations/${slug}`;
    return {
      title: country.metaTitle,
      description: country.metaDescription,
      alternates: { canonical: `/locations/${slug}` },
      openGraph: { title: country.metaTitle, description: country.metaDescription, url, siteName: "Devopstrio Managed Services", type: "website" },
    };
  }
  const page = getLocalPage(slug);
  if (!page) return null;
  const title =
    page.kind === "office"
      ? `${page.service.name} ${page.office.city} | Devopstrio`
      : `Managed IT Services ${page.city.name} | Devopstrio`;
  const description =
    page.kind === "office" ? page.copy.intro[0].slice(0, 158) : page.city.intro.slice(0, 158);
  const url = `https://msp.devopstrio.co.uk/locations/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: `/locations/${slug}` },
    openGraph: { title, description, url, siteName: "Devopstrio Managed Services", type: "website" },
  };
}

export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const local = localMetadata(slug);
  if (local) return local;
  const location = locationsData.find((l) => l.slug === slug);

  if (!location) {
    return {
      title: "Location Not Found | Devopstrio",
    };
  }

  return {
    title: location.metaTitle,
    description: location.metaDescription,
    alternates: {
      canonical: `/locations/${location.slug}`,
    },
    openGraph: {
      title: location.metaTitle,
      description: location.metaDescription,
      url: `https://msp.devopstrio.co.uk/locations/${location.slug}`,
      siteName: "Devopstrio Managed Services",
      locale: "en_GB",
      type: "website",
    },
  };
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
