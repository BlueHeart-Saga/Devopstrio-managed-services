/**
 * Builds the human-readable site map tree (/sitemap) from the same data
 * sources the pages and sitemap.xml use, so new pages appear automatically.
 */
import { servicesData } from "@/data/servicesData";
import { REDIRECTING_SERVICE_SLUGS } from "@/data/redirectingServiceSlugs";
import { cloudServiceHref, serviceHref } from "@/lib/serviceUrls";
import { industriesData } from "@/data/industriesData";
import { locationsData } from "@/data/locationsData";
import { allLocalPages } from "@/data/localPages";
import { LOCAL_COUNTRIES, countryHubSlug } from "@/data/localCountries";
import { supportedCloudProviders, getProvider, getProviderServices } from "@/data/cloud";
import { insightsApi } from "@/lib/insightsApi";
import { buildInsightsNav } from "@/lib/insightsNav";

export interface TreeNode {
  id: string;
  label: string;
  href?: string;
  children?: TreeNode[];
}

const SERVICE_CATEGORY_LABELS: Record<string, string> = {
  "it-management": "IT Management & Support",
  cloud: "Cloud Services",
  cybersecurity: "Cybersecurity",
  infrastructure: "Infrastructure & Networks",
  devops: "DevOps & Platform Engineering",
  "ai-ops": "AI Operations",
};

const byLabel = (a: TreeNode, b: TreeNode) => a.label.localeCompare(b.label);

function folder(id: string, label: string, children: TreeNode[], href?: string): TreeNode {
  return { id, label, href, children };
}

function page(label: string, href: string): TreeNode {
  return { id: href, label, href };
}

export function countPages(nodes: TreeNode[]): number {
  return nodes.reduce((n, node) => n + (node.href ? 1 : 0) + countPages(node.children ?? []), 0);
}

export async function buildSiteTree(): Promise<TreeNode[]> {
  // Services, grouped by category
  const services = servicesData.filter((s) => !REDIRECTING_SERVICE_SLUGS.has(s.slug));
  const serviceGroups = Object.entries(SERVICE_CATEGORY_LABELS)
    .map(([cat, label]) =>
      folder(
        `services-${cat}`,
        label,
        services
          .filter((s) => s.category === cat)
          .map((s) => page(s.title, serviceHref(s.slug)))
          .sort(byLabel)
      )
    )
    .filter((f) => f.children!.length > 0);

  // Cloud platforms
  const cloud = supportedCloudProviders.map((slug) => {
    const provider = getProvider(slug);
    return folder(
      `cloud-${slug}`,
      provider?.name ?? slug,
      getProviderServices(slug)
        .map((s) => page(s.title, cloudServiceHref(slug, s.slug)))
        .sort(byLabel),
      `/${slug}`
    );
  });

  // Locations: country hub → cities, office services, London areas
  const local = allLocalPages();
  const locations = LOCAL_COUNTRIES.map((c) => {
    const cities = local
      .flatMap((p) =>
        p.kind === "city" && p.city.country === c.country
          ? [page(`Managed IT Services ${p.city.name}`, `/locations/${p.slug}`)]
          : []
      )
      .sort(byLabel);

    const officePages = local.flatMap((p) =>
      p.kind === "office" && p.office.country === c.country
        ? [{ city: p.office.city, node: page(`${p.service.name} ${p.office.city}`, `/locations/${p.slug}`) }]
        : []
    );
    const offices = Array.from(new Set(officePages.map((o) => o.city))).map((city) =>
      folder(
        `office-${city}`,
        `${city} Office Services`,
        officePages.filter((o) => o.city === city).map((o) => o.node).sort(byLabel)
      )
    );

    const children: TreeNode[] = [];
    if (c.country === "UK") {
      children.push(
        folder(
          "london-areas",
          "London IT Support Areas",
          locationsData.map((l) => page(l.name, `/locations/${l.slug}`))
        )
      );
    }
    if (cities.length) children.push(folder(`cities-${c.key}`, `Cities in ${c.name}`, cities));
    children.push(...offices);

    return folder(`country-${c.key}`, c.name, children, `/locations/${countryHubSlug(c.key)}`);
  });

  // Insights: categories with their published posts (skipped if the CMS is unreachable)
  let insightsChildren: TreeNode[] = [];
  try {
    const posts = await insightsApi.getAllPosts(1000);
    insightsChildren = buildInsightsNav(posts)
      .flatMap((s) => s.categories)
      .map((cat) =>
        folder(
          `insights-${cat.slug}`,
          cat.name,
          posts
            .filter((p) => p.category?.slug === cat.slug && p.slug)
            .map((p) => page(p.title, `/insights/${cat.slug}/${p.slug}`)),
          `/insights/${cat.slug}`
        )
      );
  } catch {
    insightsChildren = [];
  }

  return [
    folder("company", "Company", [
      page("Home", "/"),
      page("About Devopstrio", "/about"),
      page("How We Work", "/how-we-work"),
      page("Case Studies", "/case-studies"),
      page("Service Level Agreements", "/service-level-agreements"),
      page("Contact", "/contact"),
    ]),
    folder("services", "Managed Services", serviceGroups, "/managed-services"),
    folder("cloud", "Cloud Platforms", cloud),
    folder(
      "industries",
      "Industries",
      industriesData.map((i) => page(i.name, `/industries/${i.slug}`)).sort(byLabel),
      "/industries"
    ),
    folder("locations", "Locations", locations, "/locations"),
    folder("pricing", "Pricing", [page("IT Support London Pricing", "/pricing/it-support-london-pricing")], "/pricing"),
    folder("insights", "Insights", insightsChildren, "/insights"),
    folder("get-started", "Get Started", [
      page("Request a Consultation", "/request-consultation"),
      page("Free IT Assessment", "/request-it-assessment"),
      page("Service Finder", "/service-finder"),
    ]),
    folder("legal", "Legal", [
      page("Privacy Policy", "/privacy-policy"),
      page("Cookie Policy", "/cookie-policy"),
      page("Terms of Service", "/terms-of-service"),
      page("Disclaimer", "/disclaimer"),
      page("GDPR Compliance", "/gdpr"),
    ]),
  ];
}
