"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  ArrowRight, 
  ArrowUpRight,
  ChevronRight,
  ShieldCheck, 
  Sparkles,
  Server,
  Cloud,
  Terminal,
  Cpu,
  MonitorCheck,
  Clock,
  Headphones,
  Users,
  Laptop,
  Layers,
  Boxes,
  Globe,
  Coins,
  ShieldAlert,
  CheckCircle2,
  Lock,
  Workflow,
  Zap,
  Building2,
  TrendingUp,
  Activity,
  LifeBuoy,
  Briefcase,
  Landmark,
  Scale,
  Building,
  HeartPulse,
  Code2,
  ShoppingBag,
  Factory,
  GraduationCap,
  Radio,
  Sliders,
  PhoneCall,
  Mail,
  HelpCircle
} from "lucide-react";
import { companyData } from "@/data/companyData";

export interface MegaMenuItem {
  name: string;
  href: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

export interface MegaMenuColumn {
  title: string;
  subtitle?: string;
  items: MegaMenuItem[];
}

export interface PromoPanelData {
  badge: string;
  badgeColor?: string;
  image: string;
  title: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  highlights?: string[];
}

// -------------------------------------------------------------
// 1. SERVICES MEGA MENU DATA (FOUR-COLUMN MSP ARCHITECTURE)
// -------------------------------------------------------------
export interface ServiceCategorySummary {
  number: string;
  title: string;
  description: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface ServiceCategoryWithLinks {
  number: string;
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  links: { name: string; href: string }[];
}

// Column 1: 01. Managed IT Services
export const servicesCol1: ServiceCategoryWithLinks = {
  number: "01",
  title: "Managed IT Services",
  href: "/managed-services/managed-it-services",
  icon: MonitorCheck,
  links: [
    { name: "Managed IT Support", href: "/managed-services/it-support-services" },
    { name: "IT Helpdesk & Service Desk", href: "/managed-services/it-support-services" },
    { name: "Outsourced IT Management", href: "/managed-services/outsourced-it-support" },
    { name: "Co-Managed IT", href: "/managed-services/managed-it-services" },
    { name: "IT Infrastructure Management", href: "/managed-services/server-management" },
    { name: "Endpoint & Device Management", href: "/managed-services/device-lifecycle-management" },
  ],
};

// Column 2: 02. Managed Cloud Services
export const servicesCol2: ServiceCategoryWithLinks = {
  number: "02",
  title: "Managed Cloud Services",
  href: "/managed-services/managed-cloud",
  icon: Cloud,
  links: [
    { name: "Azure Managed Services", href: "/managed-services/azure-managed-services" },
    { name: "AWS Managed Services", href: "/managed-services/aws-managed-services" },
    { name: "Google Cloud Management", href: "/managed-services/google-cloud-managed-services" },
    { name: "Multi-Cloud Management", href: "/managed-services/managed-cloud" },
    { name: "Cloud Migration & Modernisation", href: "/managed-services/managed-cloud" },
    { name: "Cloud Cost Optimisation", href: "/managed-services/managed-finops" },
  ],
};

// Column 3: Security & Infrastructure (Categories 03-06 with descriptions)
export const servicesCol3: {
  title: string;
  items: ServiceCategorySummary[];
} = {
  title: "Security & Infrastructure",
  items: [
    {
      number: "03",
      title: "Managed Security Services",
      description: "SOC, MDR, EDR and threat protection.",
      href: "/managed-services/managed-cybersecurity",
      icon: ShieldCheck,
    },
    {
      number: "04",
      title: "Managed Network Services",
      description: "Network, firewall and connectivity management.",
      href: "/managed-services/network-management",
      icon: Globe,
    },
    {
      number: "05",
      title: "Managed Infrastructure Services",
      description: "Servers, storage and virtualisation.",
      href: "/managed-services/server-management",
      icon: Server,
    },
    {
      number: "06",
      title: "Managed Workplace Services",
      description: "Microsoft 365 and workplace management.",
      href: "/managed-services/microsoft-365-management",
      icon: Laptop,
    },
  ],
};

// Column 4: Engineering & Operations (Categories 07-12 with descriptions)
export const servicesCol4: {
  title: string;
  items: ServiceCategorySummary[];
} = {
  title: "Engineering & Operations",
  items: [
    {
      number: "07",
      title: "Managed DevOps Services",
      description: "CI/CD, automation and release management.",
      href: "/managed-services/managed-devops",
      icon: Terminal,
    },
    {
      number: "08",
      title: "Managed Kubernetes & Container Services",
      description: "Kubernetes, Docker and platform engineering.",
      href: "/managed-services/kubernetes-management",
      icon: Boxes,
    },
    {
      number: "09",
      title: "Managed Monitoring & Observability",
      description: "Performance, logs and incident monitoring.",
      href: "/managed-services/sre-observability",
      icon: Activity,
    },
    {
      number: "10",
      title: "Managed Backup & Disaster Recovery",
      description: "Backup, recovery and business continuity.",
      href: "/managed-services/backup-disaster-recovery",
      icon: LifeBuoy,
    },
    {
      number: "11",
      title: "Managed IT Asset & Hardware Services",
      description: "Hardware lifecycle and asset management.",
      href: "/managed-services/device-lifecycle-management",
      icon: Cpu,
    },
    {
      number: "12",
      title: "Managed Compliance & IT Governance",
      description: "Compliance, audits and risk management.",
      href: "/managed-services/cyber-essentials-certification",
      icon: CheckCircle2,
    },
  ],
};

// Legacy fallback structure for backward compatibility
export const servicesColumns: MegaMenuColumn[] = [
  {
    title: "01. Managed IT Services",
    items: servicesCol1.links.map(l => ({ name: l.name, href: l.href, description: "", icon: MonitorCheck })),
  },
  {
    title: "02. Managed Cloud Services",
    items: servicesCol2.links.map(l => ({ name: l.name, href: l.href, description: "", icon: Cloud })),
  },
  {
    title: "Security & Infrastructure",
    items: servicesCol3.items.map(i => ({ name: `${i.number}. ${i.title}`, href: i.href, description: i.description, icon: i.icon })),
  },
];

export const servicesPromo: PromoPanelData = {
  badge: "Free IT Health Audit",
  badgeColor: "bg-red-50 text-red-700 border-red-200",
  image: "/webp/assets/wavebg/navbar/servicesdrop.webp",
  title: "Benchmark Your Enterprise IT Posture",
  description: "Get a comprehensive 360° health audit of your cloud architecture, cybersecurity gaps, and SLA response times from our senior UK architects.",
  ctaText: "Book Free Assessment",
  ctaHref: "/request-it-assessment",
  highlights: ["Zero operational disruption", "Executive risk scorecard", "Delivered within 48 hours"],
};

// -------------------------------------------------------------
// 2. SOLUTIONS MEGA MENU DATA (TCS-INSPIRED 4-COLUMN ARCHITECTURE)
// -------------------------------------------------------------
export interface SolutionTabItem {
  id: string;
  name: string;
  hasSubmenu: boolean;
  href?: string;
  col3Title?: string;
  col3Links: { name: string; href: string }[];
  col4Title?: string;
  col4Links: { name: string; href: string }[];
}

export const solutionsTabsData: SolutionTabItem[] = [
  {
    id: "stage",
    name: "Solutions by Business Scale",
    hasSubmenu: true,
    col3Title: "Stage & Growth Tier",
    col3Links: [
      { name: "Startups & High-Growth", href: "/service-finder" },
      { name: "Small & Medium Businesses", href: "/service-finder" },
      { name: "Mid-Market Scale", href: "/service-finder" },
      { name: "Global Enterprise Operations", href: "/service-finder" },
    ],
    col4Title: "Operational Model",
    col4Links: [
      { name: "Complete IT Outsourcing", href: "/managed-services/outsourced-it-support" },
      { name: "Co-Managed IT & Team Augmentation", href: "/managed-services/managed-it-services" },
      { name: "24/7 Dedicated NOC & SOC Pods", href: "/managed-services/sre-observability" },
      { name: "Device & Workplace Fleet Support", href: "/managed-services/device-lifecycle-management" },
    ],
  },
  {
    id: "transformation",
    name: "Strategic Transformation",
    hasSubmenu: true,
    col3Title: "Cloud & Infrastructure",
    col3Links: [
      { name: "Cloud Cost Optimization (FinOps)", href: "/managed-services/managed-finops" },
      { name: "Cloud Migration & Modernisation", href: "/managed-services/managed-cloud" },
      { name: "Zero-Trust Modern Workplace", href: "/managed-services/microsoft-365-management" },
      { name: "High-Availability 99.99% Uptime", href: "/managed-services/sre-observability" },
    ],
    col4Title: "Security & Platforms",
    col4Links: [
      { name: "Managed DevOps & CI/CD Pipelines", href: "/managed-services/managed-devops" },
      { name: "Kubernetes & Container SRE", href: "/managed-services/kubernetes-management" },
      { name: "Backup & Disaster Recovery (BCDR)", href: "/managed-services/backup-disaster-recovery" },
      { name: "Cyber Essentials & Security Hardening", href: "/managed-services/cyber-essentials-certification" },
    ],
  },
  {
    id: "framework",
    name: "Delivery Framework & Governance",
    hasSubmenu: true,
    col3Title: "Operational Standards",
    col3Links: [
      { name: "7-Stage Managed Methodology", href: "/how-we-work" },
      { name: "Service Level Agreements (SLAs)", href: "/service-level-agreements" },
      { name: "15-Minute Emergency Response", href: "/service-level-agreements" },
    ],
    col4Title: "Proof & Advisory",
    col4Links: [
      { name: "Client Case Studies & Proof", href: "/case-studies" },
      { name: "Free 360° IT Health Assessment", href: "/request-it-assessment" },
      { name: "Executive Architecture Consultation", href: "/request-consultation" },
    ],
  },
  {
    id: "consultation",
    name: "Direct Architecture Consultation",
    hasSubmenu: false,
    href: "/request-consultation",
    col3Title: "",
    col3Links: [],
    col4Title: "",
    col4Links: [],
  },
];

export const solutionsColumns: MegaMenuColumn[] = [
  {
    title: "Solutions by Stage",
    subtitle: "Tailored to your operational scale",
    items: [
      {
        name: "Startups & High-Growth",
        href: "/service-finder",
        description: "Lean, agile cloud foundations and security guardrails without heavy overhead.",
        icon: Zap,
        badge: "Agile",
      },
      {
        name: "Small & Medium Businesses",
        href: "/service-finder",
        description: "Complete outsourced IT management, device support & enterprise security.",
        icon: Building2,
      },
      {
        name: "Mid-Market Scale",
        href: "/service-finder",
        description: "Co-managed IT augmenting your internal team with 24/7 Tier 3 escalation.",
        icon: Workflow,
      },
      {
        name: "Global Enterprises",
        href: "/service-finder",
        description: "Dedicated multi-region SRE pods, multi-cloud governance & 24/7 SOC.",
        icon: Globe,
      },
    ],
  },
  {
    title: "Strategic Transformation",
    subtitle: "Solving high-impact IT challenges",
    items: [
      {
        name: "Cloud Cost Optimization (FinOps)",
        href: "/managed-services/managed-finops",
        description: "Eliminate architectural waste, right-size instances & cut bills by 30%+.",
        icon: Coins,
      },
      {
        name: "Modern Workplace & Remote",
        href: "/managed-services/microsoft-365-management",
        description: "Zero-Trust endpoint protection, Intune MDM, and secure hybrid access.",
        icon: Laptop,
      },
      {
        name: "High-Availability 99.99% Uptime",
        href: "/managed-services/sre-observability",
        description: "Eliminate unplanned downtime with automated failover & SRE runbooks.",
        icon: Activity,
      },
      {
        name: "Compliance & Security Hardening",
        href: "/managed-services/cyber-essentials-certification",
        description: "UK Cyber Essentials Plus, ISO 27001 readiness & supply-chain audits.",
        icon: ShieldCheck,
      },
    ],
  },
  {
    title: "Delivery Framework",
    subtitle: "Proven operational methodology",
    items: [
      {
        name: "7-Stage Managed Methodology",
        href: "/how-we-work",
        description: "Discover, assess, stabilize, automate, secure, scale and continuously optimize.",
        icon: Boxes,
        badge: "Framework",
      },
      {
        name: "Service Level Agreements (SLAs)",
        href: "/service-level-agreements",
        description: "Financially backed 15-minute emergency response and 99.99% uptime guarantees.",
        icon: Clock,
        badge: "15-Min SLA",
      },
      {
        name: "Client Case Studies",
        href: "/case-studies",
        description: "Quantitative business outcomes, cost savings, and successful migrations.",
        icon: Briefcase,
      },
    ],
  },
];

export const solutionsPromo: PromoPanelData = {
  badge: "Interactive Qualifier",
  badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
  image: "/webp/assets/wavebg/navbar/ecosystemdrop.webp",
  title: "Find Your Ideal Managed Service Package",
  description: "Answer 4 quick questions about your team size, infrastructure, and support needs to receive a tailored recommendation and pricing estimate.",
  ctaText: "Launch Service Qualifier",
  ctaHref: "/service-finder",
  highlights: ["Instant tailored recommendations", "Transparent pricing tiers", "Takes under 60 seconds"],
};

// -------------------------------------------------------------
// 3. INDUSTRIES MEGA MENU DATA
// -------------------------------------------------------------
export const industriesColumns: MegaMenuColumn[] = [
  {
    title: "Financial & Regulated Sectors",
    subtitle: "High-compliance, audited environments",
    items: [
      {
        name: "Banking & Financial Services",
        href: "/case-studies",
        description: "FCA compliance, PCI-DSS encryption, immutable logs & SOC surveillance.",
        icon: Landmark,
      },
      {
        name: "Legal & Professional Services",
        href: "/case-studies",
        description: "Confidential client data protection, document security & 99.99% uptime.",
        icon: Scale,
      },
      {
        name: "Government & Public Sector",
        href: "/case-studies",
        description: "Public Contracts Scotland compliance, sovereign cloud & Cyber Essentials.",
        icon: Building,
      },
    ],
  },
  {
    title: "Technology & Commercial",
    subtitle: "High-scale, 24/7 digital platforms",
    items: [
      {
        name: "Healthcare & Life Sciences",
        href: "/case-studies",
        description: "Patient record privacy, NHS DSPT standards and HIPAA compliance.",
        icon: HeartPulse,
      },
      {
        name: "Technology & SaaS Scaleups",
        href: "/case-studies",
        description: "Cloud-native Kubernetes architecture, GitOps & auto-scaling reliability.",
        icon: Code2,
      },
      {
        name: "Retail & E-Commerce",
        href: "/case-studies",
        description: "High-traffic autoscaling for seasonal flash sales & payment gateways.",
        icon: ShoppingBag,
      },
    ],
  },
  {
    title: "Industrial & Institutions",
    subtitle: "Mission-critical uptime & connectivity",
    items: [
      {
        name: "Manufacturing & Logistics",
        href: "/case-studies",
        description: "Warehouse network uptime, IoT telemetry & ERP system reliability.",
        icon: Factory,
      },
      {
        name: "Education & Academia",
        href: "/case-studies",
        description: "Campus networks, device lifecycle management & safe student access.",
        icon: GraduationCap,
      },
      {
        name: "Media, Telecom & Creative",
        href: "/case-studies",
        description: "High-speed storage pipelines, remote editing rigs & streaming uptime.",
        icon: Radio,
      },
    ],
  },
];

export const industriesPromo: PromoPanelData = {
  badge: "Proven Track Record",
  badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
  image: "/webp/assets/wavebg/navbar/industriesdrop.webp",
  title: "Enterprise Industry Proof & Case Studies",
  description: "Discover how financial institutions, healthcare providers, and high-growth retail platforms maintain 99.99% uptime and bulletproof security.",
  ctaText: "Browse Case Studies",
  ctaHref: "/case-studies",
  highlights: ["FCA & NHS DSPT compliant", "Zero-downtime migrations", "Real verified client metrics"],
};

// 3 Cards List View Insights for Industries Mega Menu
export const industryInsights = [
  {
    badge: "Fintech & Banking",
    title: "FCA-Compliant 99.999% AWS Architecture",
    description: "Zero unplanned downtime with automated immutable ledger backups & 24/7 SOC surveillance.",
    href: "/case-studies",
  },
  {
    badge: "Healthcare & NHS",
    title: "NHS DSPT & HIPAA Certified Cloud Platforms",
    description: "Patient record privacy, encrypted multi-cloud pipelines & automated compliance audit trails.",
    href: "/case-studies",
  },
  {
    badge: "Retail & E-Commerce",
    title: "Black Friday 400% Auto-Scaling & FinOps",
    description: "Handled 12M+ concurrent transactions smoothly while cutting cloud idle spend by 38%.",
    href: "/case-studies",
  },
];

// -------------------------------------------------------------
// 4. RESOURCES MEGA MENU DATA (TCS-INSPIRED 4-COLUMN ARCHITECTURE MATCHING SOLUTIONS)
// -------------------------------------------------------------
export interface ResourceTabItem {
  id: string;
  name: string;
  hasSubmenu: boolean;
  href?: string;
  col3Title?: string;
  col3Links: { name: string; href: string }[];
  col4Title?: string;
  col4Links: { name: string; href: string }[];
}

export const resourcesTabsData: ResourceTabItem[] = [
  {
    id: "assessment",
    name: "Self-Service & Assessment",
    hasSubmenu: true,
    col3Title: "Technical Diagnostics",
    col3Links: [
      { name: "Free 360° IT Health Assessment", href: "/request-it-assessment" },
      { name: "Interactive Service Finder", href: "/service-finder" },
      { name: "Cloud Cost & FinOps Diagnostic", href: "/managed-services/managed-finops" },
      { name: "Infrastructure Capacity Audit", href: "/managed-services/server-management" },
    ],
    col4Title: "Advisory & Reviews",
    col4Links: [
      { name: "Request Architecture Consultation", href: "/request-consultation" },
      { name: "SLA Response Qualifier", href: "/service-level-agreements" },
      { name: "Cybersecurity Posture Audit", href: "/managed-services/cyber-essentials-certification" },
      { name: "Cloud Migration Readiness Review", href: "/managed-services/managed-cloud" },
    ],
  },
  {
    id: "governance",
    name: "Standards & Governance",
    hasSubmenu: true,
    col3Title: "Operational Standards",
    col3Links: [
      { name: "Service Level Agreements (SLAs)", href: "/service-level-agreements" },
      { name: "15-Minute Emergency Response SLA", href: "/service-level-agreements" },
      { name: "How We Work (7-Stage Process)", href: "/how-we-work" },
      { name: "ITIL & ISO-Aligned Operations", href: "/how-we-work" },
    ],
    col4Title: "Proof & Resilience",
    col4Links: [
      { name: "Client Case Studies & Proof", href: "/case-studies" },
      { name: "Cyber Essentials & Security Hardening", href: "/managed-services/cyber-essentials-certification" },
      { name: "Disaster Recovery & Business Continuity", href: "/managed-services/backup-disaster-recovery" },
      { name: "Compliance & Audit Readiness", href: "/managed-services/cyber-essentials-certification" },
    ],
  },
  {
    id: "company",
    name: "Company & Leadership",
    hasSubmenu: true,
    col3Title: "Leadership & Trust",
    col3Links: [
      { name: "About Devopstrio", href: "/about" },
      { name: "Principal Architecture Team", href: "/about" },
      { name: "UK Headquarters & Global NOCs", href: "/contact" },
      { name: "Partner Accreditations & Ecosystem", href: "/about" },
    ],
    col4Title: "Contact & Support",
    col4Links: [
      { name: "Direct UK NOC & Dispatch", href: "/contact" },
      { name: "24/7 Incident Escalation Portal", href: "/contact" },
      { name: "Client Onboarding Guide", href: "/how-we-work" },
      { name: "Frequently Asked Questions (FAQ)", href: "/#faq" },
    ],
  },
  {
    id: "consultation",
    name: "Direct Architecture Consultation",
    hasSubmenu: false,
    href: "/request-consultation",
    col3Title: "",
    col3Links: [],
    col4Title: "",
    col4Links: [],
  },
];

export const resourcesColumns: MegaMenuColumn[] = [
  {
    title: "Self-Service & Assessment",
    subtitle: "Direct technical tools & diagnostics",
    items: [
      {
        name: "Free IT Health Assessment",
        href: "/request-it-assessment",
        description: "Comprehensive 360° audit of your devices, cloud spend & security posture.",
        icon: ShieldCheck,
        badge: "Free",
      },
      {
        name: "Interactive Service Finder",
        href: "/service-finder",
        description: "60-second questionnaire matching your tech stack with the right MSP tier.",
        icon: Sliders,
      },
      {
        name: "Request Architecture Consultation",
        href: "/request-consultation",
        description: "Schedule a 30-minute technical roadmap call with a lead cloud architect.",
        icon: PhoneCall,
      },
    ],
  },
  {
    title: "Standards & Governance",
    subtitle: "Transparency, methodology & SLAs",
    items: [
      {
        name: "Service Level Agreements (SLAs)",
        href: "/service-level-agreements",
        description: "Financially guaranteed 15-minute emergency response & 99.99% uptime.",
        icon: Clock,
        badge: "Guaranteed",
      },
      {
        name: "How We Work (7-Stage Process)",
        href: "/how-we-work",
        description: "Our battle-tested methodology for onboarding, automation & governance.",
        icon: Workflow,
      },
      {
        name: "Client Case Studies & Proof",
        href: "/case-studies",
        description: "Quantitative operational outcomes and transformation metrics.",
        icon: Briefcase,
      },
    ],
  },
  {
    title: "Company & Trust",
    subtitle: "Leadership, accreditation & headquarters",
    items: [
      {
        name: "About Devopstrio",
        href: "/about",
        description: "Principal-led managed services provider with UK, USA & global NOCs.",
        icon: Building2,
      },
      {
        name: "Direct Contact & UK NOC",
        href: "/contact",
        description: "London headquarters, 24/7 emergency dispatch and ticketing support.",
        icon: Mail,
      },
      {
        name: "Frequently Asked Questions",
        href: "/#faq",
        description: "Common questions regarding onboarding, contracts, and migration.",
        icon: HelpCircle,
      },
    ],
  },
];

export const resourcesPromo: PromoPanelData = {
  badge: "Direct Architect Access",
  badgeColor: "bg-red-50 text-red-700 border-red-200",
  image: "/webp/assets/wavebg/navbar/insightsdrop.webp",
  title: "Speak Directly With A Lead Solutions Architect",
  description: "No sales pressure. Get immediate technical clarity on cloud migration, cyber defense, or IT outsourcing tailored to your business roadmap.",
  ctaText: "Schedule Strategy Call",
  ctaHref: "/request-consultation",
  highlights: ["Principal-level architects", "Confidential NDA protected", "Actionable recommendations"],
};

// -------------------------------------------------------------
// COMPONENT: MEGA MENU PANEL (SHARED FULL-WIDTH CONTAINER)
// -------------------------------------------------------------
interface MegaMenuProps {
  type: "services" | "solutions" | "industries" | "resources";
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ type, onClose }) => {
  const [activeSolutionTab, setActiveSolutionTab] = React.useState<number | null>(null);
  const [activeResourceTab, setActiveResourceTab] = React.useState<number | null>(null);
  
  // Reset active tab when menu changes
  React.useEffect(() => {
    setActiveSolutionTab(null);
    setActiveResourceTab(null);
  }, [type]);

  let columns: MegaMenuColumn[] = servicesColumns;
  let promo: PromoPanelData = servicesPromo;
  let allServicesLink = "/managed-services";
  let allServicesText = "View all 24 Managed Services";

  if (type === "solutions") {
    columns = solutionsColumns;
    promo = solutionsPromo;
    allServicesLink = "/service-finder";
    allServicesText = "Launch Interactive Service Finder";
  } else if (type === "industries") {
    columns = industriesColumns;
    promo = industriesPromo;
    allServicesLink = "/case-studies";
    allServicesText = "Explore All Case Studies & Results";
  } else if (type === "resources") {
    columns = resourcesColumns;
    promo = resourcesPromo;
    allServicesLink = "/case-studies";
    allServicesText = "Explore Client Case Studies & Proof";
  }

  return (
    <div
      role="region"
      aria-label={`${type} navigation menu`}
      className="absolute top-full left-0 right-0 w-full bg-zinc-950/95 backdrop-blur-2xl border-b border-white/[0.1] shadow-[0_30px_70px_rgba(0,0,0,0.85)] z-50 animate-fadeIn before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 lg:py-6">
        {type === "services" ? (
          /* FINAL FOUR-COLUMN SERVICES MEGA MENU (NO ICONS, NO NUMBERS, THIN ELEGANT TYPOGRAPHY) */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8 items-start">
            
            {/* Column 1: Managed IT Services */}
            <div className="flex flex-col">
              <div className="mb-3 pb-2 border-b border-white/[0.08]">
                <Link
                  href={servicesCol1.href}
                  onClick={onClose}
                  className="group/head block"
                >
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-red-500 group-hover/head:text-red-400 transition-colors">
                    {servicesCol1.title}
                  </h3>
                </Link>
              </div>

              <div className="flex flex-col gap-1">
                {servicesCol1.links.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={onClose}
                    className="group flex items-center justify-between py-1.5 px-2 rounded-lg text-[15px] font-normal text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-all duration-150"
                  >
                    <span className="group-hover:translate-x-1 transition-transform duration-150 truncate">
                      {link.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Column 2: Managed Cloud Services */}
            <div className="flex flex-col">
              <div className="mb-3 pb-2 border-b border-white/[0.08]">
                <Link
                  href={servicesCol2.href}
                  onClick={onClose}
                  className="group/head block"
                >
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-red-500 group-hover/head:text-red-400 transition-colors">
                    {servicesCol2.title}
                  </h3>
                </Link>
              </div>

              <div className="flex flex-col gap-1">
                {servicesCol2.links.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={onClose}
                    className="group flex items-center justify-between py-1.5 px-2 rounded-lg text-[15px] font-normal text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-all duration-150"
                  >
                    <span className="group-hover:translate-x-1 transition-transform duration-150 truncate">
                      {link.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Column 3: Security & Infrastructure */}
            <div className="flex flex-col">
              <div className="mb-3 pb-2 border-b border-white/[0.08]">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-red-500">
                  {servicesCol3.title}
                </h3>
              </div>

              <div className="flex flex-col divide-y divide-white/[0.06]">
                {servicesCol3.items.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={onClose}
                    className="group block py-2 px-2 rounded-lg hover:bg-white/[0.05] transition-all duration-150"
                  >
                    <div className="text-[15px] font-normal text-zinc-100 group-hover:text-white group-hover:translate-x-0.5 transition-all leading-snug">
                      {item.title}
                    </div>
                    <p className="text-[12px] font-normal text-zinc-400 mt-0.5 leading-snug">
                      {item.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Column 4: Engineering & Operations */}
            <div className="flex flex-col">
              <div className="mb-3 pb-2 border-b border-white/[0.08]">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-red-500">
                  {servicesCol4.title}
                </h3>
              </div>

              <div className="flex flex-col divide-y divide-white/[0.06]">
                {servicesCol4.items.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={onClose}
                    className="group block py-1.5 px-2 rounded-lg hover:bg-white/[0.05] transition-all duration-150"
                  >
                    <div className="text-[15px] font-normal text-zinc-100 group-hover:text-white group-hover:translate-x-0.5 transition-all leading-snug">
                      {item.title}
                    </div>
                    <p className="text-[12px] font-normal text-zinc-400 mt-0.5 leading-snug">
                      {item.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

          </div>
        ) : type === "solutions" ? (
          /* TCS-INSPIRED SOLUTIONS MEGA MENU (STRATEGIC HOOK + CATEGORY TABS + 2-COLUMN DYNAMIC LINKS) */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start py-2">
            
            {/* Column 1: Strategic Hook / Spotlight Narrative (Left ~25% width) */}
            <div className="lg:col-span-3 flex flex-col justify-between pr-4 border-r-0 lg:border-r border-white/[0.08] min-h-[220px]">
              <div>
                <h3 className="text-xl sm:text-2xl font-light text-white tracking-tight leading-snug">
                  Outcome-Driven Managed Solutions
                </h3>
                <p className="text-xs text-zinc-400 mt-2.5 leading-relaxed font-normal">
                  Scale your IT operations with certainty. Devopstrio combines 24/7 UK NOC monitoring, automated cloud infrastructure, and guaranteed response SLAs engineered for your business stage.
                </p>
              </div>

              <Link
                href="/service-finder"
                onClick={onClose}
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-red-400 hover:text-red-300 transition-colors group/cta"
              >
                <span>Launch Service Qualifier</span>
                <ArrowRight className="w-4 h-4 group-hover/cta:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Column 2: Master Category Selector Tabs (Center-left ~25% width) */}
            <div className="lg:col-span-3 flex flex-col divide-y divide-white/[0.08]">
              {solutionsTabsData.map((tab, idx) => {
                const isActive = activeSolutionTab === idx;
                if (!tab.hasSubmenu && tab.href) {
                  return (
                    <Link
                      key={tab.id}
                      href={tab.href}
                      onClick={onClose}
                      className="flex items-center justify-between py-3 px-3 rounded-lg text-[15px] font-normal text-zinc-300 hover:text-white hover:bg-white/[0.04] transition-all"
                    >
                      <span>{tab.name}</span>
                      <ArrowUpRight className="w-4 h-4 text-zinc-500" />
                    </Link>
                  );
                }

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onMouseEnter={() => setActiveSolutionTab(idx)}
                    onClick={() => setActiveSolutionTab(idx)}
                    className={`w-full flex items-center justify-between py-3 px-3 rounded-lg text-[15px] font-normal text-left transition-all ${
                      isActive
                        ? "bg-white/[0.08] text-white shadow-sm"
                        : "text-zinc-300 hover:text-white hover:bg-white/[0.04]"
                    }`}
                  >
                    <span>{tab.name}</span>
                    <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? "text-red-500 translate-x-0.5" : "text-zinc-500"}`} />
                  </button>
                );
              })}
            </div>

            {/* Columns 3 & 4: Two-Column Subcategory Links (Right ~50% width, opens only when hovered) */}
            {activeSolutionTab !== null && solutionsTabsData[activeSolutionTab] ? (
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8 pl-0 lg:pl-4 animate-fadeIn">
                {/* Sub-column 1 */}
                <div className="flex flex-col">
                  {solutionsTabsData[activeSolutionTab]?.col3Title && (
                    <div className="mb-2.5 pb-1.5 border-b border-white/[0.08]">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-red-500">
                        {solutionsTabsData[activeSolutionTab].col3Title}
                      </h4>
                    </div>
                  )}
                  <div className="flex flex-col gap-1">
                    {solutionsTabsData[activeSolutionTab]?.col3Links.map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        onClick={onClose}
                        className="group flex items-center justify-between py-1.5 px-2 rounded-lg text-[15px] font-normal text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-all duration-150"
                      >
                        <span className="group-hover:translate-x-1 transition-transform duration-150 leading-snug">
                          {link.name}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Sub-column 2 */}
                <div className="flex flex-col">
                  {solutionsTabsData[activeSolutionTab]?.col4Title && (
                    <div className="mb-2.5 pb-1.5 border-b border-white/[0.08]">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-red-500">
                        {solutionsTabsData[activeSolutionTab].col4Title}
                      </h4>
                    </div>
                  )}
                  <div className="flex flex-col gap-1">
                    {solutionsTabsData[activeSolutionTab]?.col4Links.map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        onClick={onClose}
                        className="group flex items-center justify-between py-1.5 px-2 rounded-lg text-[15px] font-normal text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-all duration-150"
                      >
                        <span className="group-hover:translate-x-1 transition-transform duration-150 leading-snug">
                          {link.name}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* Clean empty area before hovering any category */
              <div className="hidden lg:block lg:col-span-6 min-h-[220px]" />
            )}

          </div>
        ) : type === "industries" ? (
          /* INDUSTRIES MEGA MENU: LINKS ONLY (TOP TITLES REMOVED) + 3 CARDS LIST VIEW INSIGHTS */
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 xl:gap-8 items-start">
            
            {/* Columns 1 to 3: Industry Links across 3 columns (Top titles removed, clean links only) */}
            <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6 xl:gap-8">
              {industriesColumns.map((col, idx) => (
                <div key={idx} className="flex flex-col gap-1 pt-1">
                  {col.items.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={onClose}
                      className="group flex items-center justify-between py-1.5 px-2.5 rounded-lg text-[15px] font-normal text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-all duration-150"
                    >
                      <span className="group-hover:translate-x-1 transition-transform duration-150 truncate">
                        {item.name}
                      </span>
                    </Link>
                  ))}
                </div>
              ))}
            </div>

            {/* Column 4: 3 Cards List View Insights (Right side promo card replaced with 3 list cards) */}
            <div className="lg:col-span-1 flex flex-col">
              <div className="flex items-center justify-between mb-2.5 pb-1.5 border-b border-white/[0.08]">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-red-500">
                  Industry Insights
                </h3>
                <Link
                  href="/case-studies"
                  onClick={onClose}
                  className="text-[11px] text-zinc-400 hover:text-white flex items-center gap-1 transition-colors"
                >
                  <span>All Proof</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              <div className="flex flex-col gap-2">
                {industryInsights.map((insight, idx) => (
                  <Link
                    key={idx}
                    href={insight.href}
                    onClick={onClose}
                    className="group block p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.06] hover:border-red-500/30 transition-all duration-200"
                  >
                    <span className="text-[9px] font-bold uppercase tracking-wider text-red-400 block mb-0.5">
                      {insight.badge}
                    </span>
                    <h4 className="text-xs font-medium text-white group-hover:text-red-300 transition-colors line-clamp-1 leading-snug">
                      {insight.title}
                    </h4>
                    <p className="text-[11px] text-zinc-400 font-normal mt-0.5 line-clamp-2 leading-tight">
                      {insight.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

          </div>
        ) : type === "resources" ? (
          /* RESOURCES MEGA MENU (TCS-INSPIRED 4-COLUMN ARCHITECTURE MATCHING SOLUTIONS) */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start py-2">
            
            {/* Column 1: Strategic Hook / Spotlight Narrative (Left ~25% width) */}
            <div className="lg:col-span-3 flex flex-col justify-between pr-4 border-r-0 lg:border-r border-white/[0.08] min-h-[220px]">
              <div>
                <h3 className="text-xl sm:text-2xl font-light text-white tracking-tight leading-snug">
                  Operational Insights & Governance
                </h3>
                <p className="text-xs text-zinc-400 mt-2.5 leading-relaxed font-normal">
                  Equipping technical leaders with transparent SLAs, automated assessment tools, and direct access to senior UK solutions architects.
                </p>
              </div>

              <Link
                href="/request-consultation"
                onClick={onClose}
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-red-400 hover:text-red-300 transition-colors group/cta"
              >
                <span>Book Strategy Consultation</span>
                <ArrowRight className="w-4 h-4 group-hover/cta:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Column 2: Master Category Selector Tabs (Center-left ~25% width) */}
            <div className="lg:col-span-3 flex flex-col divide-y divide-white/[0.08]">
              {resourcesTabsData.map((tab, idx) => {
                const isActive = activeResourceTab === idx;
                if (!tab.hasSubmenu && tab.href) {
                  return (
                    <Link
                      key={tab.id}
                      href={tab.href}
                      onClick={onClose}
                      className="flex items-center justify-between py-3 px-3 rounded-lg text-[15px] font-normal text-zinc-300 hover:text-white hover:bg-white/[0.04] transition-all"
                    >
                      <span>{tab.name}</span>
                      <ArrowUpRight className="w-4 h-4 text-zinc-500" />
                    </Link>
                  );
                }

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onMouseEnter={() => setActiveResourceTab(idx)}
                    onClick={() => setActiveResourceTab(idx)}
                    className={`w-full flex items-center justify-between py-3 px-3 rounded-lg text-[15px] font-normal text-left transition-all ${
                      isActive
                        ? "bg-white/[0.08] text-white shadow-sm"
                        : "text-zinc-300 hover:text-white hover:bg-white/[0.04]"
                    }`}
                  >
                    <span>{tab.name}</span>
                    <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? "text-red-500 translate-x-0.5" : "text-zinc-500"}`} />
                  </button>
                );
              })}
            </div>

            {/* Columns 3 & 4: Two-Column Subcategory Links (Right ~50% width, opens only when hovered) */}
            {activeResourceTab !== null && resourcesTabsData[activeResourceTab] ? (
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8 pl-0 lg:pl-4 animate-fadeIn">
                {/* Sub-column 1 */}
                <div className="flex flex-col">
                  {resourcesTabsData[activeResourceTab]?.col3Title && (
                    <div className="mb-2.5 pb-1.5 border-b border-white/[0.08]">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-red-500">
                        {resourcesTabsData[activeResourceTab].col3Title}
                      </h4>
                    </div>
                  )}
                  <div className="flex flex-col gap-1">
                    {resourcesTabsData[activeResourceTab]?.col3Links.map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        onClick={onClose}
                        className="group flex items-center justify-between py-1.5 px-2 rounded-lg text-[15px] font-normal text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-all duration-150"
                      >
                        <span className="group-hover:translate-x-1 transition-transform duration-150 leading-snug">
                          {link.name}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Sub-column 2 */}
                <div className="flex flex-col">
                  {resourcesTabsData[activeResourceTab]?.col4Title && (
                    <div className="mb-2.5 pb-1.5 border-b border-white/[0.08]">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-red-500">
                        {resourcesTabsData[activeResourceTab].col4Title}
                      </h4>
                    </div>
                  )}
                  <div className="flex flex-col gap-1">
                    {resourcesTabsData[activeResourceTab]?.col4Links.map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        onClick={onClose}
                        className="group flex items-center justify-between py-1.5 px-2 rounded-lg text-[15px] font-normal text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-all duration-150"
                      >
                        <span className="group-hover:translate-x-1 transition-transform duration-150 leading-snug">
                          {link.name}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* Clean empty area before hovering any category */
              <div className="hidden lg:block lg:col-span-6 min-h-[220px]" />
            )}

          </div>
        ) : null}

        {/* Bottom Sub-bar */}
        <div className="mt-5 pt-3.5 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-5 text-xs text-zinc-400 font-medium">
            <Link
              href={allServicesLink}
              onClick={onClose}
              className="font-bold text-red-400 hover:text-red-300 flex items-center gap-1 transition-colors"
            >
              <span>{allServicesText}</span>
              <ArrowRight size={13} />
            </Link>
            <span className="text-zinc-700 hidden sm:inline">•</span>
            <Link
              href="/service-level-agreements"
              onClick={onClose}
              className="hover:text-white flex items-center gap-1 transition-colors"
            >
              <Clock className="w-3.5 h-3.5 text-zinc-400" />
              <span>Financial-Backed SLAs (15-Min Response)</span>
            </Link>
            <span className="text-zinc-700 hidden sm:inline">•</span>
            <div className="flex items-center gap-1.5 text-zinc-300">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              <span>UK SOC 24/7 Active</span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-semibold text-zinc-400">
            <span>Direct NOC Helpdesk:</span>
            <a
              href={`tel:${companyData.phone}`}
              className="text-white font-bold hover:text-red-400 transition-colors"
            >
              {companyData.phone}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MegaMenu;
