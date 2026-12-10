import Link from "next/link";
import type { ReactNode } from "react";
// Content model for the /managed-services hub page.
// Cards resolve against servicesData and the cloud provider data, so titles,
// descriptions and service counts stay in sync with the real service pages.

import { servicesData } from "@/data/servicesData";
import { serviceHref } from "@/lib/serviceUrls";
import { getProvider, getProviderServices } from "@/data/cloud";
import { companyData } from "@/data/companyData";

// ---------------------------------------------------------------
// Readable facts derived from companyData (single source of truth)
// ---------------------------------------------------------------
const p1Sla = companyData.slas[0];

/** e.g. "under 15 minutes on Complete, 30 minutes on Business and 1 hour on Essentials" */
export const p1ResponseText = (() => {
  const parts = p1Sla.targetResponse.split("/").map((part) => {
    const m = part.trim().match(/^<?\s*(\d+)\s*(Min|Hr)\s*\(([^)]+)\)$/i);
    if (!m) return part.trim();
    const [, n, unit, plan] = m;
    const u = unit.toLowerCase() === "min" ? "minute" : "hour";
    const label = `${n} ${u}${n === "1" ? "" : "s"}`;
    return `${part.trim().startsWith("<") ? "under " : ""}${label} on ${plan}`;
  });
  return parts.length > 1 ? `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}` : parts[0];
})();

/** e.g. "the UK, US and India" */
export const supportRegionsText = (() => {
  const m = p1Sla.coverage.match(/\(([^)]+)\)/);
  if (!m) return "multiple regions";
  const regions = m[1].split(",").map((r) => r.trim());
  const list = regions.length > 1 ? `${regions.slice(0, -1).join(", ")} and ${regions[regions.length - 1]}` : regions[0];
  return `the ${list}`;
})();

export type HubCategoryId =
  | "managed-it"
  | "managed-cloud"
  | "cybersecurity"
  | "infrastructure"
  | "devops"
  | "reliability";

type CardRef = { service: string } | { cloudHub: string };

interface HubCategoryConfig {
  id: HubCategoryId;
  name: string;
  /** Compact label for filter tabs. */
  shortName: string;
  description: ReactNode;
  cards: CardRef[];
}

export interface HubCard {
  key: string;
  title: string;
  href: string;
  description: string;
  chip: string;
  badge?: string;
  categoryId: HubCategoryId;
}

export interface HubCategory {
  id: HubCategoryId;
  name: string;
  shortName: string;
  description: ReactNode;
  count: number;
  highlights: string[];
}

const CATEGORY_CONFIG: HubCategoryConfig[] = [
  {
    id: "managed-it",
    name: "Managed IT & Workplace",
    shortName: "IT & Workplace",
    description: <><Link href="/it-support-managed-services" className="contextual-internal-link">{"Helpdesk"}</Link>{", outsourced and "}<Link href="/co-managed-it-managed-services" className="contextual-internal-link">{"co-managed IT"}</Link>{", proactive monitoring, devices, and "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft 365"}</Link>{"."}</>,
    cards: [
      { service: "managed-it-services" },
      { service: "it-support-services" },
      { service: "outsourced-it-support" },
      { service: "co-managed-it-services" },
      { service: "remote-monitoring-management" },
      { service: "device-lifecycle-management" },
      { service: "microsoft-365-management" },
    ],
  },
  {
    id: "managed-cloud",
    name: "Managed Cloud",
    shortName: "Cloud",
    description: <>{"Day-to-day "}<Link href="/cloud-managed-services" className="contextual-internal-link">{"cloud operations"}</Link>{" across "}<Link href="/azure-managed-services" className="contextual-internal-link">{"Azure"}</Link>{", "}<Link href="/aws-managed-services" className="contextual-internal-link">{"AWS"}</Link>{" and Google Cloud, plus hybrid, multi-cloud and FinOps."}</>,
    cards: [
      { service: "cloud-managed-services" },
      { cloudHub: "azure" },
      { cloudHub: "aws" },
      { cloudHub: "gcp" },
      { cloudHub: "hybrid-cloud" },
      { cloudHub: "multi-cloud" },
      { service: "managed-finops" },
    ],
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity & Compliance",
    shortName: "Security",
    description: <>{"24/7 security monitoring, detection and response, "}<Link href="/vulnerability-managed-services" className="contextual-internal-link">{"vulnerability management"}</Link>{", and "}<Link href="/cyber-essentials-certification-managed-services" className="contextual-internal-link">{"Cyber Essentials"}</Link>{"."}</>,
    cards: [
      { service: "managed-cybersecurity" },
      { service: "managed-detection-response" },
      { service: "vulnerability-management" },
      { service: "cyber-essentials-certification" },
    ],
  },
  {
    id: "infrastructure",
    name: "Infrastructure & Hosting",
    shortName: "Infrastructure",
    description: <>{"Networks, servers, databases, and "}<Link href="/hosting-managed-services" className="contextual-internal-link">{"managed hosting"}</Link>{" in UK data centres."}</>,
    cards: [
      { service: "network-management" },
      { service: "server-management" },
      { service: "database-management" },
      { service: "managed-hosting" },
    ],
  },
  {
    id: "devops",
    name: "DevOps & Platform Engineering",
    shortName: "DevOps",
    description: <><Link href="/ci-cd-pipeline-managed-services" className="contextual-internal-link">{"CI/CD pipelines"}</Link>{", "}<Link href="/kubernetes-managed-services" className="contextual-internal-link">{"Kubernetes"}</Link>{", "}<Link href="/infrastructure-as-code-managed-services" className="contextual-internal-link">{"infrastructure as code"}</Link>{", and platform engineering."}</>,
    cards: [
      { service: "managed-devops" },
      { service: "kubernetes-management" },
      { service: "cicd-pipeline-management" },
      { service: "infrastructure-as-code" },
    ],
  },
  {
    id: "reliability",
    name: "Reliability & Continuity",
    shortName: "Reliability",
    description: <><Link href="/sre-observability-managed-services" className="contextual-internal-link">{"Observability"}</Link>{" and "}<Link href="/sre-observability-managed-services" className="contextual-internal-link">{"SRE"}</Link>{", "}<Link href="/backup-disaster-recovery-managed-services" className="contextual-internal-link">{"backup and disaster recovery"}</Link>{", and AI operations."}</>,
    cards: [
      { service: "sre-observability" },
      { service: "backup-disaster-recovery" },
      { service: "managed-ai-operations" },
    ],
  },
];

function resolveCard(ref: CardRef, categoryId: HubCategoryId): HubCard | null {
  if ("service" in ref) {
    const s = servicesData.find((x) => x.slug === ref.service);
    if (!s) return null;
    return {
      key: s.slug,
      title: s.title,
      href: serviceHref(s.slug),
      description: s.shortDescription,
      chip: (s.slaTier || "Managed Service").split(" - ")[0],
      badge: s.badge,
      categoryId,
    };
  }
  const p = getProvider(ref.cloudHub);
  if (!p) return null;
  return {
    key: p.slug,
    title: p.name,
    href: `/${p.slug}`,
    description: p.tagline,
    chip: `${getProviderServices(p.slug).length} Services`,
    badge: "Cloud Practice",
    categoryId,
  };
}

export const hubCards: HubCard[] = CATEGORY_CONFIG.flatMap((c) =>
  c.cards.map((ref) => resolveCard(ref, c.id)).filter((x): x is HubCard => x !== null),
);

export const hubCategories: HubCategory[] = CATEGORY_CONFIG.map((c) => {
  const cards = hubCards.filter((card) => card.categoryId === c.id);
  return {
    id: c.id,
    name: c.name,
    shortName: c.shortName,
    description: c.description,
    count: cards.length,
    highlights: cards.slice(0, 3).map((card) => card.title),
  };
});

// ---------------------------------------------------------------
// Cloud provider ecosystem
// ---------------------------------------------------------------
export interface HubCloudProvider {
  slug: string;
  name: string;
  /** One short line for the card. */
  summary: string;
  /** Real brand logos (public/assets/tech-logos), shown on a dark background. */
  logos: { src: string; alt: string }[];
  accentColor: string;
  count: number;
}

const LOGO = {
  azure: { src: "/assets/tech-logos/Microsoft-Azure.svg", alt: "Microsoft Azure" },
  aws: { src: "/assets/tech-logos/AWS.svg", alt: "Amazon Web Services" },
  gcp: { src: "/assets/tech-logos/Google_Cloud.svg", alt: "Google Cloud" },
  vmware: { src: "/assets/tech-logos/vmware.svg", alt: "VMware" },
};

const PROVIDER_CARDS: { slug: string; summary: string; logos: HubCloudProvider["logos"] }[] = [
  { slug: "azure", summary: "Azure operations, migration, security and cost control.", logos: [LOGO.azure] },
  { slug: "aws", summary: "AWS operations, EKS containers, security and savings.", logos: [LOGO.aws] },
  { slug: "gcp", summary: "Google Cloud, GKE and data platform operations.", logos: [LOGO.gcp] },
  { slug: "hybrid-cloud", summary: "On-premises servers and public cloud, managed as one.", logos: [LOGO.vmware, LOGO.azure, LOGO.aws] },
  { slug: "multi-cloud", summary: "One team and one view across Azure, AWS and Google Cloud.", logos: [LOGO.azure, LOGO.aws, LOGO.gcp] },
];

export const hubCloudProviders: HubCloudProvider[] = PROVIDER_CARDS.flatMap(({ slug, summary, logos }) => {
  const p = getProvider(slug);
  if (!p) return [];
  return [
    {
      slug: p.slug,
      name: p.name,
      summary,
      logos,
      accentColor: p.accentColor,
      count: getProviderServices(slug).length,
    },
  ];
});
