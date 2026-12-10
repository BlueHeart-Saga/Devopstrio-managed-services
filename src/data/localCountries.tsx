import Link from "next/link";
import type { ReactNode } from "react";
import type { Country, OfficeKey } from "./localSeo";

/**
 * Country hub pages (/locations/managed-it-services-{uk|india|usa}).
 * Each links down to the offices and every city hub in that country.
 * Figures are limited to the approved set (< 15 min, 99.99%, 24/7/365, 100%).
 */
export interface LocalCountry {
  key: "uk" | "india" | "usa";
  country: Country;
  /** Display name ("United Kingdom"). */
  name: string;
  /** Full name with article for headings ("the United Kingdom"). */
  nameIn: string;
  /** Short name used inside sentences ("the UK"). */
  inText: string;
  /** Slug of the main office (services link to its pages). */
  primaryOffice: OfficeKey;
  offices: OfficeKey[];
  metaTitle: string;
  metaDescription: string;
  tagline: string;
  heroTitle: string;
  heroSubheadline: string;
  challenges: ReactNode[];
  deliver: { title: string; description: ReactNode }[];
  faqs: { q: string; a: ReactNode }[];
}

export const countryHubSlug = (key: LocalCountry["key"]) => `managed-it-services-${key}`;

export const LOCAL_COUNTRIES: LocalCountry[] = [
  {
    key: "uk",
    country: "UK",
    name: "United Kingdom",
    nameIn: "the United Kingdom",
    inText: "the UK",
    primaryOffice: "london",
    offices: ["london"],
    metaTitle: "Managed IT Services UK | Devopstrio",
    metaDescription:
      "Managed IT, cloud and cybersecurity services for UK organisations, run 24/7/365 from our London office with a < 15 min P1 response target.",
    tagline: "Managed IT, cloud and security across England, Scotland, Wales and Northern Ireland",
    heroTitle: "Managed IT Services in the UK",
    heroSubheadline:
      "From our London Head Office on City Road, we run IT, Azure, AWS and Google Cloud environments for organisations across the UK, with 24/7/365 monitoring and UK data residency by default.",
    challenges: [
      <>{"Meeting UK GDPR, "}<Link href="/cyber-essentials-certification-managed-services" className="contextual-internal-link">{"Cyber Essentials"}</Link>{" and FCA operational resilience expectations without a large in-house team."}</>,
      "Supporting hybrid teams spread across offices, homes and client sites with secure, reliable access.",
      <>{"Cloud bills on "}<Link href="/azure-managed-services" className="contextual-internal-link">{"Azure"}</Link>{" and "}<Link href="/aws-managed-services" className="contextual-internal-link">{"AWS"}</Link>{" growing faster than the business, with no clear owner for cost."}</>,
      "Recruiting and keeping skilled cloud and security engineers in a competitive UK market.",
    ],
    deliver: [
      {
        title: "24/7 Service Desk",
        description: <>{"UK-hours and out-of-hours support for users, devices and "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft 365"}</Link>{", with a < 15 min "}<Link href="/service-level-agreements" className="contextual-internal-link">{"P1 response target"}</Link>{"."}</>,
      },
      {
        title: "Cloud Operations",
        description: <>{"Managed Azure, AWS and "}<Link href="/gcp-managed-services" className="contextual-internal-link">{"Google Cloud"}</Link>{" in UK regions, with monitoring, patching, "}<Link href="/backup-disaster-recovery-managed-services" className="contextual-internal-link">{"backup"}</Link>{" and cost control."}</>,
      },
      {
        title: "Cybersecurity & Compliance",
        description: <>{"Cyber Essentials, "}<Link href="/detection-response-managed-services" className="contextual-internal-link">{"managed detection and response"}</Link>{", and evidence you can use for UK GDPR and FCA audits."}</>,
      },
      {
        title: "Strategy & Projects",
        description: <><Link href="/cloud-migration-managed-services" className="contextual-internal-link">{"Cloud migration"}</Link>{", "}<Link href="/it-strategy-consulting-managed-services" className="contextual-internal-link">{"IT strategy"}</Link>{" and modernisation projects planned and delivered by senior engineers."}</>,
      },
    ],
    faqs: [
      {
        q: "Do you support businesses outside London?",
        a: <>{"Yes. We support organisations across England, Scotland, Wales and Northern Ireland. Our office is in London, and almost all "}<Link href="/it-managed-services" className="contextual-internal-link">{"managed IT"}</Link>{" and cloud work is delivered remotely, so location rarely affects the service you receive."}</>,
      },
      {
        q: "Where are your UK offices?",
        a: "No. Both of our UK offices are in London: our Head Office at 128 City Road and our Support Office at 167-169 Great Portland Street. Clients elsewhere in the UK are supported remotely by the same team, with on-site visits arranged where a project needs them.",
      },
      {
        q: "Can you help us get Cyber Essentials certified?",
        a: "Yes. We help UK organisations prepare for Cyber Essentials and Cyber Essentials Plus, fix the gaps an assessment finds, and keep controls in place between renewals.",
      },
    ],
  },
  {
    key: "india",
    country: "India",
    name: "India",
    nameIn: "India",
    inText: "India",
    primaryOffice: "bengaluru",
    offices: ["bengaluru", "chennai"],
    metaTitle: "Managed IT Services India | Devopstrio",
    metaDescription:
      "Managed IT, cloud and cybersecurity services for organisations in India, delivered 24/7/365 from our Bengaluru and Chennai offices.",
    tagline: "Managed IT, cloud and security from Bengaluru, Chennai and Thoothukudi",
    heroTitle: "Managed IT Services in India",
    heroSubheadline:
      "Our Bengaluru and Chennai teams run IT, Azure, AWS and Google Cloud environments for organisations across India, with 24/7/365 monitoring and data kept in India regions where you need it.",
    challenges: [
      "Preparing for the Digital Personal Data Protection Act 2023 and CERT-In incident reporting directions.",
      <>{"Scaling "}<Link href="/cloud-managed-services" className="contextual-internal-link">{"cloud platforms"}</Link>{" quickly for fast-growing products while keeping costs predictable."}</>,
      "Securing plants, branches and remote teams spread across several states.",
      <>{"Keeping experienced cloud, "}<Link href="/devops-managed-services" className="contextual-internal-link">{"DevOps"}</Link>{" and security engineers as the market competes for them."}</>,
    ],
    deliver: [
      {
        title: "24/7 Operations",
        description: <>{"Round-the-clock monitoring, "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"service desk"}</Link>{" and incident response, with a < 15 min "}<Link href="/service-level-agreements" className="contextual-internal-link">{"P1 response target"}</Link>{"."}</>,
      },
      {
        title: "Cloud & DevOps",
        description: <>{"Managed "}<Link href="/azure-managed-services" className="contextual-internal-link">{"Azure"}</Link>{", "}<Link href="/aws-managed-services" className="contextual-internal-link">{"AWS"}</Link>{" and "}<Link href="/gcp-managed-services" className="contextual-internal-link">{"Google Cloud"}</Link>{", Kubernetes and CI/CD pipelines for product and platform teams."}</>,
      },
      {
        title: "Security & Compliance",
        description: <><Link href="/detection-response-managed-services" className="contextual-internal-link">{"Managed detection and response"}</Link>{", "}<Link href="/vulnerability-managed-services" className="contextual-internal-link">{"vulnerability management"}</Link>{" and controls aligned to DPDP, CERT-In and ISO 27001."}</>,
      },
      {
        title: "Cost Optimisation",
        description: <><Link href="/cloud-cost-optimization-managed-services" className="contextual-internal-link">{"Rightsizing"}</Link>{", reservations and "}<Link href="/finops-managed-services" className="contextual-internal-link">{"FinOps reporting"}</Link>{" so cloud spend tracks business growth."}</>,
      },
    ],
    faqs: [
      {
        q: "Where are your offices in India?",
        a: "We have three offices in India: our Corporate Office at Embassy Golf Links Business Park in Bengaluru, our Technology & Operations Center in Guindy, Chennai, and our Innovation Hub at 4/ 367, Rajeev Colony, Pasuvanthanai in Thoothukudi. Client services are run from Bengaluru and Chennai, and clients in other cities are supported remotely by the same teams.",
      },
      {
        q: "Do you work with organisations outside Bengaluru and Chennai?",
        a: <>{"Yes. We support organisations in Hyderabad, Mumbai, Pune, Coimbatore, Kochi, Thoothukudi and elsewhere. Almost all "}<Link href="/it-managed-services" className="contextual-internal-link">{"managed IT"}</Link>{" and cloud work is delivered remotely, with 24/7/365 coverage."}</>,
      },
      {
        q: "Can you support CERT-In incident reporting?",
        a: "Yes. Our monitoring and incident process keeps the logs and timelines you need, and we help you prepare and submit reports within the required window when an incident occurs.",
      },
    ],
  },
  {
    key: "usa",
    country: "US",
    name: "United States",
    nameIn: "the United States",
    inText: "the US",
    primaryOffice: "nashville",
    offices: ["nashville"],
    metaTitle: "Managed IT Services USA | Devopstrio",
    metaDescription:
      "Managed IT, cloud and cybersecurity services for US organisations, delivered 24/7/365 from our Mt. Juliet office in the Nashville area.",
    tagline: "Managed IT, cloud and security from our Tennessee office",
    heroTitle: "Managed IT Services in the USA",
    heroSubheadline:
      "From our Mt. Juliet office near Nashville, we run IT, Azure, AWS and Google Cloud environments for organisations across the US, with 24/7/365 monitoring and support across time zones.",
    challenges: [
      "Meeting HIPAA, SOC 2 and PCI-DSS expectations with a lean internal IT team.",
      "Supporting teams across several states and time zones with consistent, secure access.",
      "Ransomware and phishing risk rising faster than in-house security coverage.",
      <><Link href="/cloud-cost-optimization-managed-services" className="contextual-internal-link">{"Cloud costs"}</Link>{" on "}<Link href="/aws-managed-services" className="contextual-internal-link">{"AWS"}</Link>{" and "}<Link href="/azure-managed-services" className="contextual-internal-link">{"Azure"}</Link>{" growing without clear ownership or reporting."}</>,
    ],
    deliver: [
      {
        title: "24/7 Help Desk",
        description: <>{"Support for users, devices and "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft 365"}</Link>{" across US time zones, with a < 15 min "}<Link href="/service-level-agreements" className="contextual-internal-link">{"P1 response target"}</Link>{"."}</>,
      },
      {
        title: "Cloud Operations",
        description: <>{"Managed Azure, AWS and "}<Link href="/gcp-managed-services" className="contextual-internal-link">{"Google Cloud"}</Link>{" in US regions, with monitoring, patching, "}<Link href="/backup-disaster-recovery-managed-services" className="contextual-internal-link">{"backup"}</Link>{" and cost control."}</>,
      },
      {
        title: "Security Operations",
        description: <><Link href="/detection-response-managed-services" className="contextual-internal-link">{"Managed detection and response"}</Link>{", "}<Link href="/vulnerability-managed-services" className="contextual-internal-link">{"vulnerability management"}</Link>{" and controls aligned to HIPAA, SOC 2 and PCI-DSS."}</>,
      },
      {
        title: "Strategy & Migration",
        description: <><Link href="/cloud-migration-managed-services" className="contextual-internal-link">{"Cloud migration"}</Link>{", "}<Link href="/it-strategy-consulting-managed-services" className="contextual-internal-link">{"IT strategy"}</Link>{" and "}<Link href="/draas-managed-services" className="contextual-internal-link">{"disaster recovery"}</Link>{" planning led by senior engineers."}</>,
      },
    ],
    faqs: [
      {
        q: "Where is your US office?",
        a: "Our US Sub-Regional Office is at 522 Aventura Dr, Mt Juliet, Tennessee, in the Nashville area. Clients in other states are supported remotely by the same team.",
      },
      {
        q: "Do you support businesses outside Tennessee?",
        a: "Yes. We support organisations in Texas, New York, California, Washington, Georgia and other states. Almost all managed IT and cloud work is delivered remotely, with 24/7/365 coverage across time zones.",
      },
      {
        q: "Can you help with HIPAA compliance?",
        a: "We help healthcare organisations put HIPAA technical safeguards in place, such as access control, encryption, logging and backup, and document them for audits. Contract terms are agreed with each client.",
      },
    ],
  },
];

export const getLocalCountry = (slug: string) => LOCAL_COUNTRIES.find((c) => countryHubSlug(c.key) === slug);
export const countryFor = (country: Country) => LOCAL_COUNTRIES.find((c) => c.country === country)!;
