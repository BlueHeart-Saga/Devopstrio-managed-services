// Server-only: picks the vendor logos for a service page's Tech Stack grid.
//
// 1. Vendors from the page's own technologies come first.
// 2. The grid is then filled to TARGET with the vendors that most often appear
//    alongside them on other service pages (co-occurrence across all service data),
//    so every extra logo is a vendor the site already lists and is relevant to the page.

import { servicesData } from "@/data/servicesData";
import { getAllCloudServices } from "@/data/cloud";
import { logoForTechnology, type VendorLogo } from "@/data/techLogos";

export const TECH_STACK_TARGET = 12;

// ---------------------------------------------------------------------------
// Topic matching keeps fills on-theme (a security page fills with security vendors).
// ---------------------------------------------------------------------------
type Topic = "security" | "data" | "devops" | "observability" | "backup" | "network" | "workplace" | "cloud";

const TOPIC_KEYWORDS: [Topic, RegExp][] = [
  ["security", /secur|defender|guard|waf|shield|\bkms\b|\biam\b|identity|vault|sentinel|siem|edr|xdr|mdr|threat|vulnerab|nessus|qualys|tenable|crowdstrike|cyberark|zero.?trust|wazuh|trivy|sonarqube|encrypt|bitlocker|compliance|cloudtrail|detective|armor/i],
  ["data", /sql|database|postgres|mysql|redis|mongo|cosmos|aurora|\brds\b|dynamo|bigquery|spanner|alloydb|snowflake|databricks|dba|query/i],
  ["devops", /\bci\b|\bcd\b|pipeline|github|gitlab|jenkins|argo|helm|terraform|opentofu|ansible|docker|kubernetes|\beks\b|\bgke\b|\baks\b|container|flux|bicep|cloudformation|codebuild|cloud build|gitops/i],
  ["observability", /monitor|grafana|prometheus|datadog|dynatrace|new relic|splunk|elastic|pagerduty|cloudwatch|logging|telemetry|opentelemetry|jaeger|log analytics/i],
  ["backup", /backup|recovery|veeam|acronis|zerto|disaster|snapshot|replication|\bdr\b|archive|immutable|glacier/i],
  ["network", /network|vpn|\bwan\b|firewall|\bdns\b|load balanc|cdn|cloudflare|cisco|fortinet|fortigate|palo alto|meraki|ubiquiti|unifi|expressroute|interconnect|direct connect|transit gateway|route 53|\bvpc\b|bgp|nginx|ingress/i],
  ["workplace", /intune|microsoft 365|entra|teams|exchange|sharepoint|okta|jamf|apple|autopilot|helpdesk|service desk|zendesk|slack|teamviewer|anydesk|ninjaone|datto|connectwise|jira|freshservice|servicenow|windows 11|avd|virtual desktop|fslogix|workspace/i],
  ["cloud", /azure|\baws\b|amazon|google|gcp|cloud/i],
];

const VENDOR_TOPICS: Record<string, Topic[]> = {
  azure: ["cloud"], aws: ["cloud"], gcp: ["cloud"], oracle: ["cloud"], ibm: ["cloud"],
  m365: ["workplace"], defender: ["security"], crowdstrike: ["security"], cyberark: ["security"],
  qualys: ["security"], fortinet: ["security", "network"], paloalto: ["security", "network"], splunk: ["security", "observability"],
  okta: ["security", "workplace"], trivy: ["security", "devops"], sonarqube: ["security", "devops"],
  kubernetes: ["devops"], cncf: ["devops"], hashicorp: ["devops"], docker: ["devops"], github: ["devops"], gitlab: ["devops"],
  jenkins: ["devops"], helm: ["devops"], argo: ["devops"], ansible: ["devops"], opentofu: ["devops"], python: ["devops"],
  istio: ["devops", "network"], nginx: ["network", "devops"],
  datadog: ["observability"], dynatrace: ["observability"], newrelic: ["observability"], prometheus: ["observability"],
  grafana: ["observability"], elastic: ["observability"], pagerduty: ["observability"],
  veeam: ["backup"], acronis: ["backup"], datto: ["backup", "workplace"], netapp: ["backup", "data"],
  postgresql: ["data"], mysql: ["data"], redis: ["data"], mongodb: ["data"], snowflake: ["data"], databricks: ["data"],
  confluent: ["data"], powerbi: ["data"],
  cisco: ["network"], ubiquiti: ["network"], cloudflare: ["network", "security"], akamai: ["network", "security"],
  ninjaone: ["workplace"], servicenow: ["workplace"], zendesk: ["workplace"], jira: ["workplace", "devops"], slack: ["workplace"],
  teamviewer: ["workplace"], anydesk: ["workplace"], apple: ["workplace"],
  vmware: ["cloud"], redhat: ["cloud"], nutanix: ["cloud"], proxmox: ["cloud"], ubuntu: ["cloud"], dell: ["cloud"],
  nvidia: ["cloud"], openai: ["cloud"], sap: ["cloud"], wireshark: ["network"],
};

function pageTopics(technologies: string[]): Map<Topic, number> {
  const counts = new Map<Topic, number>();
  for (const t of technologies) {
    for (const [topic, re] of TOPIC_KEYWORDS) {
      if (topic !== "cloud" && re.test(t)) counts.set(topic, (counts.get(topic) ?? 0) + 1);
    }
  }
  return counts;
}

export interface TechStackTile extends VendorLogo {
  /** Product names from this page that map to the vendor (empty for related fills). */
  products: string[];
}

type Techy = { techGroups?: { technologies: string[] }[]; technologies?: string[] };

const techsOf = (s: Techy): string[] =>
  s.techGroups ? s.techGroups.flatMap((g) => g.technologies) : s.technologies ?? [];

let cache: { serviceVendors: Set<string>[]; logos: Map<string, VendorLogo>; frequency: Map<string, number> } | null =
  null;

function index() {
  if (cache) return cache;
  const logos = new Map<string, VendorLogo>();
  const frequency = new Map<string, number>();
  const serviceVendors: Set<string>[] = [];
  const all: Techy[] = [...(servicesData as Techy[]), ...(getAllCloudServices() as Techy[])];
  for (const s of all) {
    const vendors = new Set<string>();
    for (const t of techsOf(s)) {
      const logo = logoForTechnology(t);
      if (!logo) continue;
      logos.set(logo.key, logo);
      vendors.add(logo.key);
    }
    vendors.forEach((v) => frequency.set(v, (frequency.get(v) ?? 0) + 1));
    serviceVendors.push(vendors);
  }
  cache = { serviceVendors, logos, frequency };
  return cache;
}

export function buildTechStackTiles(technologies: string[], target = TECH_STACK_TARGET): TechStackTile[] {
  const { serviceVendors, logos, frequency } = index();

  // 1) The page's own vendors, in first-seen order.
  const own = new Map<string, TechStackTile>();
  for (const t of technologies) {
    const logo = logoForTechnology(t);
    if (!logo) continue;
    const tile = own.get(logo.key) ?? { ...logo, products: [] };
    if (!tile.products.includes(t)) tile.products.push(t);
    own.set(logo.key, tile);
  }
  const tiles = Array.from(own.values()).slice(0, target);
  if (tiles.length >= target) return tiles;

  // 2) Related vendors: weight each other service by how many of our vendors it shares.
  const ownKeys = new Set(own.keys());
  const score = new Map<string, number>();
  for (const vendors of serviceVendors) {
    let overlap = 0;
    vendors.forEach((v) => {
      if (ownKeys.has(v)) overlap++;
    });
    if (overlap === 0) continue;
    vendors.forEach((v) => {
      if (!ownKeys.has(v)) score.set(v, (score.get(v) ?? 0) + overlap);
    });
  }

  // Topic relevance dominates; co-occurrence and overall frequency break ties.
  const topics = pageTopics(technologies);
  const topicScore = (key: string) =>
    (VENDOR_TOPICS[key] ?? []).reduce((sum, t) => sum + (topics.get(t) ?? 0), 0);

  const ranked = Array.from(logos.keys())
    .filter((k) => !ownKeys.has(k))
    .sort(
      (a, b) =>
        topicScore(b) - topicScore(a) ||
        (score.get(b) ?? 0) - (score.get(a) ?? 0) ||
        (frequency.get(b) ?? 0) - (frequency.get(a) ?? 0) ||
        a.localeCompare(b),
    );

  for (const key of ranked) {
    if (tiles.length >= target) break;
    tiles.push({ ...logos.get(key)!, products: [] });
  }
  return tiles;
}
