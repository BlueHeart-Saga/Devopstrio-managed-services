import {
  OFFICES,
  LOCAL_SERVICES,
  servicesForOffice,
  officeServiceSlug,
  cityHubSlug,
  type Office,
  type LocalService,
} from "./localSeo";
import { LOCAL_CITIES, type LocalCity } from "./localCities";
import { LOCAL_SERVICE_COPY, type LocalServiceCopy } from "./localServiceCopy";

export type LocalPage =
  | { kind: "office"; slug: string; office: Office; service: LocalService; copy: LocalServiceCopy }
  | { kind: "city"; slug: string; city: LocalCity };

/** Every location page backed by written copy (pages without copy are not generated). */
export function allLocalPages(): LocalPage[] {
  const pages: LocalPage[] = [];
  for (const office of Object.values(OFFICES)) {
    for (const service of servicesForOffice(office)) {
      const slug = officeServiceSlug(service.key, office.key);
      const copy = LOCAL_SERVICE_COPY[slug];
      if (copy) pages.push({ kind: "office", slug, office, service, copy });
    }
  }
  for (const city of LOCAL_CITIES) {
    pages.push({ kind: "city", slug: cityHubSlug(city.slug), city });
  }
  return pages;
}

export function getLocalPage(slug: string): LocalPage | undefined {
  return allLocalPages().find((p) => p.slug === slug);
}

/** Hub page address for any city name used in the footer (office cities use their Managed IT page). */
export function hubHrefForCity(citySlug: string): string | undefined {
  const office = Object.values(OFFICES).find((o) => o.key === citySlug);
  if (office) {
    const slug = officeServiceSlug("managed-it-services", office.key);
    return LOCAL_SERVICE_COPY[slug] ? `/locations/${slug}` : undefined;
  }
  return LOCAL_CITIES.some((c) => c.slug === citySlug) ? `/locations/${cityHubSlug(citySlug)}` : undefined;
}

export { LOCAL_SERVICES };
