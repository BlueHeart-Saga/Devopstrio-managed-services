/**
 * Location SEO model.
 *
 *  - OFFICES: cities where Devopstrio has a real office. Each gets 20 service pages
 *    (/locations/{service}-{office}), and its "managed-it-services" page is the city hub.
 *  - CITIES (src/data/localCities.ts): every other city we serve gets ONE hub page
 *    (/locations/managed-it-services-{city}) that links to its nearest office's services.
 *
 * Phone numbers are intentionally omitted until real numbers are confirmed.
 */
import { siteConfig } from "@/lib/site";

export type OfficeKey = "london" | "nashville" | "bengaluru" | "chennai";
export type Country = "UK" | "US" | "India";

export interface Office {
  key: OfficeKey;
  /** City name used in page titles ("Azure Cost Optimization London"). */
  city: string;
  country: Country;
  /** Office role as published on the site ("Head Office"). */
  role: string;
  /** Real street address of the office. */
  address: string;
  /** Short note on where the office is, e.g. "our Mt. Juliet office in the Nashville area". */
  officeNote: string;
  timezone: string;
  regulations: string[];
  industries: { name: string; slug: string }[];
}

export const OFFICES: Record<OfficeKey, Office> = {
  london: {
    key: "london",
    city: "London",
    country: "UK",
    role: "Head Office",
    address: "128 City Road, London, EC1V 2NX",
    officeNote: "our City Road office in London",
    timezone: "GMT / BST",
    regulations: ["UK GDPR and Data Protection Act 2018", "Cyber Essentials and Cyber Essentials Plus", "FCA and PRA operational resilience", "NHS DSPT"],
    industries: [
      { name: "Banking & Financial Services", slug: "financial-services" },
      { name: "Legal & Professional Services", slug: "professional-services" },
      { name: "Media, Entertainment & Creative", slug: "media-entertainment" },
      { name: "Technology & SaaS", slug: "technology-software" },
    ],
  },
  nashville: {
    key: "nashville",
    city: "Nashville",
    country: "US",
    role: "Sub-Regional Office",
    address: "522 Aventura Dr, Mt Juliet, Tennessee 37122",
    officeNote: "our Mt. Juliet office in the Nashville area",
    timezone: "US Central Time",
    regulations: ["HIPAA", "Tennessee Information Protection Act", "SOC 2", "PCI-DSS"],
    industries: [
      { name: "Healthcare & Life Sciences", slug: "healthcare" },
      { name: "Media, Entertainment & Creative", slug: "media-entertainment" },
      { name: "Logistics & Supply Chain", slug: "logistics-transportation" },
      { name: "Technology & SaaS", slug: "technology-software" },
    ],
  },
  bengaluru: {
    key: "bengaluru",
    city: "Bengaluru",
    country: "India",
    role: "Corporate Office",
    address: "Embassy Golf Links Business Park, Bengaluru, Karnataka 560071",
    officeNote: "our Embassy Golf Links office in Bengaluru",
    timezone: "India Standard Time",
    regulations: ["Digital Personal Data Protection Act 2023", "CERT-In directions", "ISO 27001", "RBI guidelines for regulated entities"],
    industries: [
      { name: "Technology & SaaS", slug: "technology-software" },
      { name: "Banking & Financial Services", slug: "financial-services" },
      { name: "Healthcare & Life Sciences", slug: "healthcare" },
      { name: "Retail & E-Commerce", slug: "retail-ecommerce" },
    ],
  },
  chennai: {
    key: "chennai",
    city: "Chennai",
    country: "India",
    role: "Technology & Operations Center",
    address: "Primus Building, SP-7A, Guindy Industrial Estate, Chennai 600032",
    officeNote: "our Guindy office in Chennai",
    timezone: "India Standard Time",
    regulations: ["Digital Personal Data Protection Act 2023", "CERT-In directions", "ISO 27001", "IEC 62443 for industrial systems"],
    industries: [
      { name: "Manufacturing & Industrial", slug: "manufacturing" },
      { name: "Technology & SaaS", slug: "technology-software" },
      { name: "Banking & Financial Services", slug: "financial-services" },
      { name: "Logistics & Supply Chain", slug: "logistics-transportation" },
    ],
  },
};

export interface LocalService {
  /** URL key, e.g. "azure-cost-optimization". */
  key: string;
  name: string;
  /** The full service page this local page summarises and links to. */
  href: string;
  /** Countries this service applies to (Cyber Essentials is a UK scheme). */
  countries?: Country[];
}

/** 20 services per office (Cyber Essentials for the UK, Vulnerability Management elsewhere). */
export const LOCAL_SERVICES: LocalService[] = [
  { key: "managed-it-services", name: "Managed IT Services", href: "/managed-services/managed-it-services" },
  { key: "cloud-managed-services", name: "Cloud Managed Services", href: "/managed-services/cloud-managed-services" },
  { key: "azure-managed-services", name: "Azure Managed Services", href: "/azure/managed-services" },
  { key: "aws-managed-services", name: "AWS Managed Services", href: "/aws/managed-services" },
  { key: "google-cloud-managed-services", name: "Google Cloud Managed Services", href: "/gcp/managed-services" },
  { key: "azure-cost-optimization", name: "Azure Cost Optimization", href: "/azure/cost-optimization" },
  { key: "aws-cost-optimization", name: "AWS Cost Optimization", href: "/aws/cost-optimization" },
  { key: "cloud-migration", name: "Cloud Migration", href: "/managed-services/cloud-migration" },
  { key: "cloud-security", name: "Cloud Security", href: "/managed-services/cloud-security" },
  { key: "managed-cybersecurity", name: "Managed Cybersecurity", href: "/managed-services/managed-cybersecurity" },
  { key: "managed-detection-response", name: "Managed Detection and Response", href: "/managed-services/managed-detection-response" },
  { key: "cyber-essentials", name: "Cyber Essentials Certification", href: "/managed-services/cyber-essentials-certification", countries: ["UK"] },
  { key: "vulnerability-management", name: "Vulnerability Management", href: "/managed-services/vulnerability-management", countries: ["US", "India"] },
  { key: "microsoft-365-support", name: "Microsoft 365 Support", href: "/managed-services/microsoft-365-management" },
  { key: "outsourced-it-support", name: "Outsourced IT Support", href: "/managed-services/outsourced-it-support" },
  { key: "co-managed-it", name: "Co-Managed IT Services", href: "/managed-services/co-managed-it-services" },
  { key: "it-strategy-consulting", name: "IT Strategy Consulting", href: "/managed-services/it-strategy-consulting" },
  { key: "disaster-recovery", name: "Disaster Recovery", href: "/managed-services/disaster-recovery-as-a-service" },
  { key: "network-management", name: "Network Management", href: "/managed-services/network-management" },
  { key: "managed-devops", name: "Managed DevOps", href: "/managed-services/managed-devops" },
  { key: "kubernetes-management", name: "Kubernetes Management", href: "/managed-services/kubernetes-management" },
];

export const servicesForOffice = (office: Office): LocalService[] =>
  LOCAL_SERVICES.filter((s) => !s.countries || s.countries.includes(office.country));

export const officeServiceSlug = (serviceKey: string, office: OfficeKey) => `${serviceKey}-${office}`;
export const cityHubSlug = (citySlug: string) => `managed-it-services-${citySlug}`;

/** Every real office (from siteConfig), with the location page it links to. */
export interface OfficeSite {
  city: string;
  role: string;
  address: string;
  country: Country;
  mapUrl: string;
  href: string;
}

const SITE_COUNTRY: Record<string, Country> = { "United Kingdom": "UK", "United States": "US", India: "India" };
const OFFICE_SITE_HREF: Record<string, string> = {
  London: "/locations/it-support-london",
  Tennessee: "/locations/managed-it-services-nashville",
  Bengaluru: "/locations/managed-it-services-bengaluru",
  Chennai: "/locations/managed-it-services-chennai",
  Thoothukudi: "/locations/managed-it-services-thoothukudi",
};

export const OFFICE_SITES: OfficeSite[] = siteConfig.offices.map((o) => ({
  city: o.city,
  role: o.role,
  address: o.address,
  country: SITE_COUNTRY[o.country],
  mapUrl: o.mapUrl,
  href: OFFICE_SITE_HREF[o.city] ?? "/locations",
}));

export const officeSitesIn = (country: Country) => OFFICE_SITES.filter((o) => o.country === country);
