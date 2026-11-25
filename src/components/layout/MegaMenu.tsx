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
  HelpCircle,
  Compass,
  FileText
} from "lucide-react";
import { companyData } from "@/data/companyData";
import { insightsApi } from "@/lib/insightsApi";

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

// Column 1: 01. Managed IT
export const servicesCol1: ServiceCategoryWithLinks = {
  number: "01",
  title: "Managed IT",
  href: "/managed-services/managed-it-services",
  icon: MonitorCheck,
  links: [
    { name: "IT Helpdesk", href: "/managed-services/it-support-services" },
    { name: "Outsourced IT", href: "/managed-services/outsourced-it-support" },
    { name: "Co-Managed IT", href: "/managed-services/managed-it-services" },
    { name: "Infrastructure", href: "/managed-services/server-management" },
    { name: "Endpoint Management", href: "/managed-services/device-lifecycle-management" },
    { name: "User Onboarding", href: "/managed-services/device-lifecycle-management" },
  ],
};

// Column 2: 02. Managed Cloud
export const servicesCol2: ServiceCategoryWithLinks = {
  number: "02",
  title: "Managed Cloud",
  href: "/azure",
  icon: Cloud,
  links: [
    { name: "Microsoft Azure", href: "/azure" },
    { name: "Amazon Web Services (AWS)", href: "/aws" },
    { name: "Google Cloud Platform (GCP)", href: "/gcp" },
    { name: "Hybrid Cloud Infrastructure", href: "/hybrid-cloud" },
    { name: "Multi-Cloud Operations", href: "/multi-cloud" },
    { name: "Cloud Cost Optimization", href: "/azure/cost-optimization" },
  ],
};

// -------------------------------------------------------------
// DEDICATED CLOUD SERVICES MEGA MENU (4-COLUMN ENTERPRISE LAYOUT)
// -------------------------------------------------------------
export const cloudColAzure = {
  title: "Microsoft Azure",
  href: "/azure",
  badge: "Azure MSP",
  items: [
    { name: "Azure Managed Services", href: "/azure/managed-services", desc: "24/7 VM fleet & cloud ops." },
    { name: "Azure Consulting", href: "/azure/consulting-services", desc: "Strategy & WAF reviews." },
    { name: "Azure Cost Optimization", href: "/azure/cost-optimization", desc: "FinOps, Spot & reservations." },
    { name: "Azure Infrastructure", href: "/azure/infrastructure-management", desc: "VNets, Firewalls & ExpressRoute." },
    { name: "Azure Cloud Migration", href: "/azure/cloud-migration", desc: "Zero-data-loss wave migration." },
    { name: "Azure Security & Sentinel", href: "/azure/security-management", desc: "Defender for Cloud & SIEM." },
    { name: "Azure DevOps & AKS", href: "/azure/kubernetes-management", desc: "Production Kubernetes & IaC." },
  ],
  viewAll: { name: "View All Azure Services", href: "/azure" },
};

export const cloudColAws = {
  title: "Amazon Web Services",
  href: "/aws",
  badge: "AWS SysOps",
  items: [
    { name: "AWS Managed Services", href: "/aws/managed-services", desc: "24/7 SysOps & CloudWatch." },
    { name: "AWS Consulting", href: "/aws/consulting-services", desc: "Well-Architected reviews." },
    { name: "AWS Cost Optimization", href: "/aws/cost-optimization", desc: "Savings Plans & Graviton." },
    { name: "AWS Infrastructure", href: "/aws/infrastructure-management", desc: "VPC, Transit Gateway & Route 53." },
    { name: "AWS Cloud Migration", href: "/aws/cloud-migration", desc: "AWS MGN & DMS cutovers." },
    { name: "AWS Security & GuardDuty", href: "/aws/security-management", desc: "Security Hub & WAF defense." },
    { name: "Amazon EKS & Containers", href: "/aws/kubernetes-management", desc: "Karpenter autoscaling & SRE." },
  ],
  viewAll: { name: "View All AWS Services", href: "/aws" },
};

export const cloudColGcp = {
  title: "Google Cloud Platform",
  href: "/gcp",
  badge: "GCP Operations",
  items: [
    { name: "Google Cloud Managed", href: "/gcp/managed-services", desc: "24/7 GCP SRE & Compute Engine." },
    { name: "Google Cloud Consulting", href: "/gcp/consulting-services", desc: "Architecture Framework review." },
    { name: "Google Cloud Cost Optimization", href: "/gcp/cost-optimization", desc: "CUDs & BigQuery tuning." },
    { name: "Google Cloud Infrastructure", href: "/gcp/infrastructure-management", desc: "Shared VPC & Cloud Armor." },
    { name: "Google Cloud Migration", href: "/gcp/cloud-migration", desc: "Migrate for Compute Engine." },
    { name: "Google Security Command Center", href: "/gcp/security-management", desc: "SCC Premium & VPC controls." },
    { name: "Google Kubernetes Engine (GKE)", href: "/gcp/kubernetes-management", desc: "Autopilot & GitOps SRE." },
  ],
  viewAll: { name: "View All Google Cloud Services", href: "/gcp" },
};

export const cloudColHybrid = {
  title: "Hybrid & Multi-Cloud",
  href: "/multi-cloud",
  badge: "Cross-Cloud",
  items: [
    { name: "Hybrid Cloud Managed", href: "/hybrid-cloud/managed-services", desc: "Single pane on-prem & cloud." },
    { name: "Hybrid Cloud Consulting", href: "/hybrid-cloud/consulting-services", desc: "Workload placement & TCO." },
    { name: "Hybrid Infrastructure", href: "/hybrid-cloud/infrastructure-management", desc: "VMware & interconnects." },
    { name: "Multi-Cloud Managed", href: "/multi-cloud/managed-services", desc: "Unified SRE across clouds." },
    { name: "Multi-Cloud Consulting", href: "/multi-cloud/consulting-services", desc: "Vendor lock-in mitigation." },
    { name: "Multi-Cloud FinOps", href: "/multi-cloud/cost-optimization", desc: "Cross-cloud billing analytics." },
    { name: "Multi-Cloud Kubernetes", href: "/multi-cloud/kubernetes-management", desc: "AKS + EKS + GKE GitOps." },
  ],
  viewAll: { name: "View All Cloud Services", href: "/managed-services/managed-cloud" },
};

// Column 3: Security & Infrastructure
export const servicesCol3: {
  title: string;
  items: ServiceCategorySummary[];
} = {
  title: "Security & Infrastructure",
  items: [
    {
      number: "03",
      title: "Cybersecurity",
      description: "SOC, MDR, EDR and threat protection.",
      href: "/managed-services/managed-cybersecurity",
      icon: ShieldCheck,
    },
    {
      number: "04",
      title: "Network Management",
      description: "Network, firewall and connectivity management.",
      href: "/managed-services/network-management",
      icon: Globe,
    },
    {
      number: "05",
      title: "Managed Hosting",
      description: "UK data centres, bare metal & dedicated hosting.",
      href: "/managed-services/managed-hosting",
      icon: Server,
    },
    {
      number: "06",
      title: "Microsoft 365",
      description: "Microsoft 365 and workplace management.",
      href: "/managed-services/microsoft-365-management",
      icon: Laptop,
    },
    {
      number: "07",
      title: "Endpoint Security",
      description: "Comprehensive endpoint threat defense.",
      href: "/managed-services/device-lifecycle-management",
      icon: ShieldCheck,
    },
    {
      number: "08",
      title: "Zero-Trust",
      description: "Identity and perimeter-free access control.",
      href: "/managed-services/managed-cybersecurity",
      icon: ShieldCheck,
    },
  ],
};

// Column 4: Engineering & Operations
export const servicesCol4: {
  title: string;
  items: ServiceCategorySummary[];
} = {
  title: "Engineering & Operations",
  items: [
    {
      number: "09",
      title: "DevOps & CI/CD",
      description: "CI/CD, automation and release management.",
      href: "/managed-services/managed-devops",
      icon: Terminal,
    },
    {
      number: "10",
      title: "Kubernetes",
      description: "Kubernetes, Docker and platform engineering.",
      href: "/managed-services/kubernetes-management",
      icon: Boxes,
    },
    {
      number: "11",
      title: "Observability",
      description: "Performance, logs and incident monitoring.",
      href: "/managed-services/sre-observability",
      icon: Activity,
    },
    {
      number: "12",
      title: "Disaster Recovery",
      description: "Backup, recovery and business continuity.",
      href: "/managed-services/backup-disaster-recovery",
      icon: LifeBuoy,
    },
    {
      number: "13",
      title: "Device Lifecycle",
      description: "Hardware lifecycle and asset management.",
      href: "/managed-services/device-lifecycle-management",
      icon: Cpu,
    },
    {
      number: "14",
      title: "Compliance & Audits",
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
    id: "scale",
    name: "Solutions by Business Scale",
    hasSubmenu: true,
    col3Title: "Stage & Growth Tier",
    col3Links: [
      { name: "Startups & Scaleups", href: "/service-finder" },
      { name: "Small & Mid-Sized Businesses", href: "/service-finder" },
      { name: "Mid-Market Enterprises", href: "/service-finder" },
      { name: "Global Enterprise Operations", href: "/service-finder" },
    ],
    col4Title: "Operational Delivery Model",
    col4Links: [
      { name: "Fully Outsourced IT Support", href: "/managed-services/outsourced-it-support" },
      { name: "Co-Managed IT & Escalations", href: "/managed-services/managed-it-services" },
      { name: "24/7 Dedicated NOC & SOC Pods", href: "/managed-services/sre-observability" },
      { name: "Device & Hardware Lifecycle", href: "/managed-services/device-lifecycle-management" },
    ],
  },
  {
    id: "tools",
    name: "Assessment Tools & Calculators",
    hasSubmenu: true,
    col3Title: "Interactive Qualifiers",
    col3Links: [
      { name: "Interactive Service Finder", href: "/service-finder" },
      { name: "Free IT Infrastructure Audit", href: "/request-it-assessment" },
      { name: "2026 Managed IT Pricing Guide", href: "/pricing" },
      { name: "London Support Pricing Calculator", href: "/pricing/it-support-london-pricing" },
    ],
    col4Title: "Cloud & Security Diagnostics",
    col4Links: [
      { name: "Cloud Spend & FinOps Diagnostic", href: "/managed-services/managed-finops" },
      { name: "Cyber Essentials Readiness", href: "/managed-services/cyber-essentials-certification" },
      { name: "Backup & Disaster Recovery Audit", href: "/managed-services/backup-disaster-recovery" },
      { name: "Cloud Migration Readiness Review", href: "/managed-services/managed-cloud" },
    ],
  },
  {
    id: "governance",
    name: "Delivery Governance & SLAs",
    hasSubmenu: true,
    col3Title: "Operational Standards",
    col3Links: [
      { name: "Our Delivery Methodology", href: "/how-we-work" },
      { name: "Guaranteed SLA Commitments", href: "/service-level-agreements" },
      { name: "15-Minute Critical Incident SLA", href: "/service-level-agreements" },
      { name: "ITIL-Aligned Service Management", href: "/how-we-work" },
    ],
    col4Title: "Assurance & Locations",
    col4Links: [
      { name: "Enterprise Case Studies", href: "/case-studies" },
      { name: "London Field Support Locations", href: "/locations/it-support-london" },
      { name: "99.99% High Availability SLAs", href: "/service-level-agreements" },
      { name: "Global Operations & SOC Hubs", href: "/about" },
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
        name: "Startups & Scaleups",
        href: "/service-finder",
        description: "Lean, agile cloud foundations and security guardrails without heavy overhead.",
        icon: Zap,
        badge: "Agile",
      },
      {
        name: "Small & Mid-Sized Businesses",
        href: "/service-finder",
        description: "Complete outsourced IT management, device support & enterprise security.",
        icon: Building2,
      },
      {
        name: "Mid-Market Enterprises",
        href: "/service-finder",
        description: "Co-managed IT augmenting your internal team with 24/7 Tier 3 escalation.",
        icon: Workflow,
      },
      {
        name: "Enterprise Operations",
        href: "/service-finder",
        description: "Dedicated multi-region SRE pods, multi-cloud governance & 24/7 SOC.",
        icon: Globe,
      },
    ],
  },
  {
    title: "Assessments & Diagnostics",
    subtitle: "Interactive qualification & tools",
    items: [
      {
        name: "Interactive Service Finder",
        href: "/service-finder",
        description: "60-second questionnaire matching your tech stack with the right MSP tier.",
        icon: Compass,
        badge: "Interactive",
      },
      {
        name: "Free IT Infrastructure Audit",
        href: "/request-it-assessment",
        description: "Comprehensive 360° audit of devices, cloud spend & security posture.",
        icon: ShieldCheck,
        badge: "Free",
      },
      {
        name: "2026 Managed IT Pricing Guide",
        href: "/pricing",
        description: "Transparent per-user and per-server monthly managed support pricing.",
        icon: Coins,
        badge: "Pricing",
      },
      {
        name: "London Support Pricing Calculator",
        href: "/pricing/it-support-london-pricing",
        description: "On-site dispatch, SLA response times, and Central London coverage.",
        icon: FileText,
      },
    ],
  },
  {
    title: "Governance & Assurance",
    subtitle: "Operational methodology & SLAs",
    items: [
      {
        name: "Our Delivery Method",
        href: "/how-we-work",
        description: "Discover, assess, stabilize, automate, secure, scale and continuously optimize.",
        icon: Boxes,
        badge: "Framework",
      },
      {
        name: "Guaranteed SLA Commitments",
        href: "/service-level-agreements",
        description: "Financially backed 15-minute emergency response and 99.99% uptime guarantees.",
        icon: Clock,
        badge: "15-Min SLA",
      },
      {
        name: "Enterprise Case Studies",
        href: "/case-studies",
        description: "Quantitative business outcomes, cost savings, and successful migrations.",
        icon: Briefcase,
      },
      {
        name: "Request Architecture Consultation",
        href: "/request-consultation",
        description: "Direct 1-on-1 strategic review with senior UK solutions architects.",
        icon: CheckCircle2,
        badge: "Expert",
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
        name: "Banking & Finance",
        href: "/industries/financial-services",
        description: "FCA compliance, PCI-DSS encryption, immutable logs & SOC surveillance.",
        icon: Landmark,
      },
      {
        name: "Professional Services",
        href: "/industries/professional-services",
        description: "Confidential client data protection, document security & 99.99% uptime.",
        icon: Scale,
      },
      {
        name: "Public Sector",
        href: "/industries/professional-services",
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
        name: "Healthcare",
        href: "/industries/healthcare",
        description: "Patient record privacy, NHS DSPT standards and HIPAA compliance.",
        icon: HeartPulse,
      },
      {
        name: "Technology",
        href: "/industries/technology-software",
        description: "Cloud-native Kubernetes architecture, GitOps & auto-scaling reliability.",
        icon: Code2,
      },
      {
        name: "Retail & E-Commerce",
        href: "/industries/retail-ecommerce",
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
        name: "Manufacturing",
        href: "/industries/manufacturing",
        description: "Warehouse network uptime, IoT telemetry & ERP system reliability.",
        icon: Factory,
      },
      {
        name: "Education",
        href: "/industries/education",
        description: "Campus networks, device lifecycle management & safe student access.",
        icon: GraduationCap,
      },
      {
        name: "Media & Creative",
        href: "/industries/technology-software",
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
  ctaText: "Explore All Industries",
  ctaHref: "/industries",
  highlights: ["FCA & NHS DSPT compliant", "Zero-downtime migrations", "Real verified client metrics"],
};

// 3 Cards List View Insights for Industries Mega Menu
export const industryInsights = [
  {
    badge: "Fintech & Banking",
    title: "FCA-Compliant 99.999% AWS Architecture",
    image: "/webp/assets/wavebg/navbar/industriesdrop.webp",
    href: "/case-studies",
  },
  {
    badge: "Healthcare & NHS",
    title: "NHS DSPT & HIPAA Certified Cloud Platforms",
    image: "/webp/assets/wavebg/navbar/insightsdrop.webp",
    href: "/case-studies",
  },
  {
    badge: "Retail & E-Commerce",
    title: "Black Friday 400% Auto-Scaling & FinOps",
    image: "/webp/assets/wavebg/navbar/ecosystemdrop.webp",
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
      { name: "2026 MSP Pricing Guide", href: "/pricing" },
      { name: "London Support Pricing", href: "/pricing/it-support-london-pricing" },
      { name: "IT Health Audit", href: "/request-it-assessment" },
      { name: "Service Finder", href: "/service-finder" },
      { name: "FinOps Diagnostic", href: "/managed-services/managed-finops" },
    ],
    col4Title: "Advisory & Reviews",
    col4Links: [
      { name: "Consultation", href: "/request-consultation" },
      { name: "SLA Qualifier", href: "/service-level-agreements" },
      { name: "Security Audit", href: "/managed-services/cyber-essentials-certification" },
      { name: "Cloud Readiness", href: "/managed-services/managed-cloud" },
    ],
  },
  {
    id: "governance",
    name: "Standards & Governance",
    hasSubmenu: true,
    col3Title: "Operational Standards",
    col3Links: [
      { name: "SLAs", href: "/service-level-agreements" },
      { name: "15-Minute SLA", href: "/service-level-agreements" },
      { name: "Our Method", href: "/how-we-work" },
      { name: "ITIL Frameworks", href: "/how-we-work" },
    ],
    col4Title: "Proof & Resilience",
    col4Links: [
      { name: "Case Studies", href: "/case-studies" },
      { name: "Cyber Hardening", href: "/managed-services/cyber-essentials-certification" },
      { name: "Disaster Recovery", href: "/managed-services/backup-disaster-recovery" },
      { name: "Compliance Proof", href: "/managed-services/cyber-essentials-certification" },
    ],
  },
  {
    id: "company",
    name: "Company & Leadership",
    hasSubmenu: true,
    col3Title: "Leadership & Trust",
    col3Links: [
      { name: "About Us", href: "/about" },
      { name: "London Locations", href: "/locations/it-support-london" },
      { name: "UK Headquarters", href: "/contact" },
      { name: "Partner Ecosystem", href: "/about" },
    ],
    col4Title: "Contact & Support",
    col4Links: [
      { name: "NOC Dispatch", href: "/contact" },
      { name: "Incident Escalation", href: "/contact" },
      { name: "Onboarding Guide", href: "/how-we-work" },
      { name: "FAQs", href: "/#faq" },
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
        name: "IT Health Audit",
        href: "/request-it-assessment",
        description: "Comprehensive 360° audit of your devices, cloud spend & security posture.",
        icon: ShieldCheck,
        badge: "Free",
      },
      {
        name: "Service Finder",
        href: "/service-finder",
        description: "60-second questionnaire matching your tech stack with the right MSP tier.",
        icon: Sliders,
      },
      {
        name: "Consultation",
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
        name: "SLAs",
        href: "/service-level-agreements",
        description: "Financially guaranteed 15-minute emergency response & 99.99% uptime.",
        icon: Clock,
        badge: "Guaranteed",
      },
      {
        name: "Our Method",
        href: "/how-we-work",
        description: "Our battle-tested methodology for onboarding, automation & governance.",
        icon: Workflow,
      },
      {
        name: "Case Studies",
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
        name: "About Us",
        href: "/about",
        description: "Principal-led managed services provider with UK, USA & global NOCs.",
        icon: Building2,
      },
      {
        name: "Contact Us",
        href: "/contact",
        description: "London headquarters, 24/7 emergency dispatch and ticketing support.",
        icon: Mail,
      },
      {
        name: "FAQs",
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
// 5. INSIGHTS MEGA MENU DYNAMIC TYPES & DATA SEED
// -------------------------------------------------------------
export interface DynamicInsightCategory {
  name: string;
  slug: string;
}

export interface DynamicInsightSection {
  id: string;
  name: string;
  slug: string;
  categories: DynamicInsightCategory[];
}

export const initialDynamicInsights: DynamicInsightSection[] = [
  {
    id: "insights-knowledge",
    name: "Insights & Knowledge",
    slug: "insights-knowledge",
    categories: [
      { name: "Podcasts", slug: "podcasts" },
      { name: "Blogs", slug: "blogs" },
      { name: "Case Studies", slug: "case-studies" },
      { name: "Newsletters", slug: "newsletters" },
      { name: "White Paper", slug: "white-paper" },
    ],
  },
  {
    id: "news-events",
    name: "News & Events",
    slug: "news-events",
    categories: [
      { name: "Industry Events", slug: "industry-events" },
      { name: "Achievements", slug: "achievements" },
      { name: "Company Announcements", slug: "company-announcements" },
      { name: "Awards & Milestones", slug: "awards-milestones" },
    ],
  },
  {
    id: "success-stories",
    name: "Success Stories",
    slug: "success-stories",
    categories: [
      { name: "Impact Metrics", slug: "impact-metrics" },
      { name: "Testimonials", slug: "testimonials" },
      { name: "Client Transformations", slug: "client-transformations" },
    ],
  },
  {
    id: "life-at",
    name: "Life at Devopstrio MSP",
    slug: "life-at",
    categories: [
      { name: "Team Culture", slug: "team-culture" },
      { name: "Posters", slug: "posters" },
      { name: "Celebrations", slug: "celebrations" },
      { name: "Community", slug: "community" },
    ],
  },
];

// -------------------------------------------------------------
// COMPONENT: MEGA MENU PANEL (SHARED FULL-WIDTH CONTAINER)
// -------------------------------------------------------------
interface MegaMenuProps {
  type: "services" | "cloud" | "solutions" | "industries" | "resources" | "insights";
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ type, onClose }) => {
  const [activeSolutionTab, setActiveSolutionTab] = React.useState<number | null>(0);
  const [activeResourceTab, setActiveResourceTab] = React.useState<number | null>(0);
  const [activeInsightTab, setActiveInsightTab] = React.useState<number | null>(0);
  const [dynamicSections, setDynamicSections] = React.useState<DynamicInsightSection[]>(initialDynamicInsights);

  // Dynamic fetch for insights sections and categories from CMS
  React.useEffect(() => {
    let isMounted = true;
    async function loadDynamicInsights() {
      try {
        const sectionsRes = await insightsApi.getSections();
        if (sectionsRes && Array.isArray(sectionsRes.sections) && sectionsRes.sections.length > 0) {
          const fullStructure = await Promise.all(
            sectionsRes.sections.map(async (sec: any) => {
              try {
                const catsRes = await insightsApi.getCategories(sec.slug);
                const categories: DynamicInsightCategory[] = (catsRes?.categories || []).map((cat: any) => ({
                  name: cat.name,
                  slug: cat.slug,
                }));
                return {
                  id: sec.id || sec.slug,
                  name: sec.name,
                  slug: sec.slug,
                  categories,
                };
              } catch {
                return {
                  id: sec.id || sec.slug,
                  name: sec.name,
                  slug: sec.slug,
                  categories: [],
                };
              }
            })
          );
          if (isMounted) {
            const valid = fullStructure.filter((s) => s.categories && s.categories.length > 0);
            if (valid.length > 0) {
              setDynamicSections(valid);
            }
          }
        }
      } catch (e) {
        console.error("Error loading dynamic insights structure for navbar:", e);
      }
    }
    loadDynamicInsights();
    return () => {
      isMounted = false;
    };
  }, []);

  // Reset active tab when menu changes
  React.useEffect(() => {
    setActiveSolutionTab(0);
    setActiveResourceTab(0);
    setActiveInsightTab(0);
  }, [type]);

  let columns: MegaMenuColumn[] = servicesColumns;
  let promo: PromoPanelData = servicesPromo;
  let allServicesLink = "/managed-services";
  let allServicesText = "View all 24 Managed Services";

  if (type === "cloud") {
    allServicesLink = "/managed-services/managed-cloud";
    allServicesText = "Explore Enterprise Multi-Cloud & Hybrid Architecture";
  } else if (type === "solutions") {
    columns = solutionsColumns;
    promo = solutionsPromo;
    allServicesLink = "/service-finder";
    allServicesText = "Launch Interactive Service Finder";
  } else if (type === "industries") {
    columns = industriesColumns;
    promo = industriesPromo;
    allServicesLink = "/industries";
    allServicesText = "Explore All Industry Sectors & Compliance Frameworks";
  } else if (type === "resources") {
    columns = resourcesColumns;
    promo = resourcesPromo;
    allServicesLink = "/case-studies";
    allServicesText = "Explore Client Case Studies & Proof";
  } else if (type === "insights") {
    allServicesLink = "/insights";
    allServicesText = "Explore All Insights & Engineering Publications";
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

              <div className="flex flex-col gap-1">
                {servicesCol3.items.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={onClose}
                    className="group flex items-center justify-between py-1.5 px-2 rounded-lg text-[15px] font-normal text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-all duration-150"
                  >
                    <span className="group-hover:translate-x-1 transition-transform duration-150 truncate">
                      {item.title}
                    </span>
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

              <div className="flex flex-col gap-1">
                {servicesCol4.items.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={onClose}
                    className="group flex items-center justify-between py-1.5 px-2 rounded-lg text-[15px] font-normal text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-all duration-150"
                  >
                    <span className="group-hover:translate-x-1 transition-transform duration-150 truncate">
                      {item.title}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

          </div>
        ) : type === "cloud" ? (
          /* DEDICATED 4-COLUMN CLOUD SERVICES MEGA MENU */
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-2">
              {/* Col 1: Azure */}
              <div className="flex flex-col">
                <div className="mb-3 pb-2 border-b border-white/[0.08] flex items-center justify-between">
                  <Link
                    href={cloudColAzure.href}
                    onClick={onClose}
                    className="text-xs font-semibold uppercase tracking-wider text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1.5"
                  >
                    <span>{cloudColAzure.title}</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-light">
                    {cloudColAzure.badge}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  {cloudColAzure.items.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={onClose}
                      className="group py-1.5 px-2 rounded-lg hover:bg-white/[0.06] transition-all"
                    >
                      <span className="text-[14px] font-normal text-zinc-200 group-hover:text-white group-hover:translate-x-1 transition-all inline-block">
                        {item.name}
                      </span>
                      <span className="block text-[11px] font-light text-zinc-400 truncate">
                        {item.desc}
                      </span>
                    </Link>
                  ))}
                </div>
                <Link
                  href={cloudColAzure.viewAll.href}
                  onClick={onClose}
                  className="mt-3 pt-2 text-xs font-normal text-blue-400 hover:text-blue-300 flex items-center gap-1 border-t border-white/[0.04]"
                >
                  <span>{cloudColAzure.viewAll.name}</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              {/* Col 2: AWS */}
              <div className="flex flex-col">
                <div className="mb-3 pb-2 border-b border-white/[0.08] flex items-center justify-between">
                  <Link
                    href={cloudColAws.href}
                    onClick={onClose}
                    className="text-xs font-semibold uppercase tracking-wider text-amber-400 hover:text-amber-300 transition-colors flex items-center gap-1.5"
                  >
                    <span>{cloudColAws.title}</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 font-light">
                    {cloudColAws.badge}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  {cloudColAws.items.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={onClose}
                      className="group py-1.5 px-2 rounded-lg hover:bg-white/[0.06] transition-all"
                    >
                      <span className="text-[14px] font-normal text-zinc-200 group-hover:text-white group-hover:translate-x-1 transition-all inline-block">
                        {item.name}
                      </span>
                      <span className="block text-[11px] font-light text-zinc-400 truncate">
                        {item.desc}
                      </span>
                    </Link>
                  ))}
                </div>
                <Link
                  href={cloudColAws.viewAll.href}
                  onClick={onClose}
                  className="mt-3 pt-2 text-xs font-normal text-amber-400 hover:text-amber-300 flex items-center gap-1 border-t border-white/[0.04]"
                >
                  <span>{cloudColAws.viewAll.name}</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              {/* Col 3: Google Cloud */}
              <div className="flex flex-col">
                <div className="mb-3 pb-2 border-b border-white/[0.08] flex items-center justify-between">
                  <Link
                    href={cloudColGcp.href}
                    onClick={onClose}
                    className="text-xs font-semibold uppercase tracking-wider text-sky-400 hover:text-sky-300 transition-colors flex items-center gap-1.5"
                  >
                    <span>{cloudColGcp.title}</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20 font-light">
                    {cloudColGcp.badge}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  {cloudColGcp.items.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={onClose}
                      className="group py-1.5 px-2 rounded-lg hover:bg-white/[0.06] transition-all"
                    >
                      <span className="text-[14px] font-normal text-zinc-200 group-hover:text-white group-hover:translate-x-1 transition-all inline-block">
                        {item.name}
                      </span>
                      <span className="block text-[11px] font-light text-zinc-400 truncate">
                        {item.desc}
                      </span>
                    </Link>
                  ))}
                </div>
                <Link
                  href={cloudColGcp.viewAll.href}
                  onClick={onClose}
                  className="mt-3 pt-2 text-xs font-normal text-sky-400 hover:text-sky-300 flex items-center gap-1 border-t border-white/[0.04]"
                >
                  <span>{cloudColGcp.viewAll.name}</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              {/* Col 4: Hybrid & Multi-Cloud */}
              <div className="flex flex-col">
                <div className="mb-3 pb-2 border-b border-white/[0.08] flex items-center justify-between">
                  <Link
                    href={cloudColHybrid.href}
                    onClick={onClose}
                    className="text-xs font-semibold uppercase tracking-wider text-purple-400 hover:text-purple-300 transition-colors flex items-center gap-1.5"
                  >
                    <span>{cloudColHybrid.title}</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 font-light">
                    {cloudColHybrid.badge}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  {cloudColHybrid.items.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={onClose}
                      className="group py-1.5 px-2 rounded-lg hover:bg-white/[0.06] transition-all"
                    >
                      <span className="text-[14px] font-normal text-zinc-200 group-hover:text-white group-hover:translate-x-1 transition-all inline-block">
                        {item.name}
                      </span>
                      <span className="block text-[11px] font-light text-zinc-400 truncate">
                        {item.desc}
                      </span>
                    </Link>
                  ))}
                </div>
                <Link
                  href={cloudColHybrid.viewAll.href}
                  onClick={onClose}
                  className="mt-3 pt-2 text-xs font-normal text-purple-400 hover:text-purple-300 flex items-center gap-1 border-t border-white/[0.04]"
                >
                  <span>{cloudColHybrid.viewAll.name}</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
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
                    className="group flex items-center gap-3 p-2 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.06] hover:border-red-500/30 transition-all duration-200"
                  >
                    <div className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-zinc-900 border border-white/10">
                      <Image
                        src={insight.image}
                        alt={insight.title}
                        fill
                        className="object-cover opacity-90 group-hover:scale-110 transition-transform duration-300"
                        unoptimized
                      />
                    </div>
                    <div className="flex-1 min-w-0 pr-1">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-red-400 block mb-0.5">
                        {insight.badge}
                      </span>
                      <h4 className="text-[13px] font-normal text-zinc-200 group-hover:text-white transition-colors line-clamp-2 leading-snug">
                        {insight.title}
                      </h4>
                    </div>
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
        ) : type === "insights" ? (
          /* INSIGHTS MEGA MENU (REDESIGNED MATCHING SOLUTIONS 4-COLUMN ARCHITECTURE) */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start py-2">
            
            {/* Column 1: Strategic Hook / Spotlight Narrative (Left ~25% width) */}
            <div className="lg:col-span-3 flex flex-col justify-between pr-4 border-r-0 lg:border-r border-white/[0.08] min-h-[220px]">
              <div>
                <h3 className="text-xl sm:text-2xl font-light text-white tracking-tight leading-snug">
                  Engineering Insights &amp; Thought Leadership
                </h3>
                <p className="text-xs text-zinc-400 mt-2.5 leading-relaxed font-normal">
                  Production SRE runbooks, multi-cloud architectural blueprints, FinOps benchmarks, and real-world engineering telemetry from our global operations centers.
                </p>
              </div>

              <Link
                href="/insights"
                onClick={onClose}
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-red-400 hover:text-red-300 transition-colors group/cta"
              >
                <span>Browse All Publications</span>
                <ArrowRight className="w-4 h-4 group-hover/cta:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Column 2: Master Category Selector Tabs (Center-left ~25% width) */}
            <div className="lg:col-span-3 flex flex-col divide-y divide-white/[0.08]">
              {dynamicSections.map((sec, idx) => {
                const isActive = activeInsightTab === idx;
                return (
                  <button
                    key={sec.slug}
                    type="button"
                    onMouseEnter={() => setActiveInsightTab(idx)}
                    onClick={() => setActiveInsightTab(idx)}
                    className={`w-full flex items-center justify-between py-3 px-3 rounded-lg text-[15px] font-normal text-left transition-all cursor-pointer ${
                      isActive
                        ? "bg-white/[0.08] text-white shadow-sm font-medium"
                        : "text-zinc-300 hover:text-white hover:bg-white/[0.04]"
                    }`}
                  >
                    <span>{sec.name}</span>
                    <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? "text-red-500 translate-x-0.5" : "text-zinc-500"}`} />
                  </button>
                );
              })}

              <Link
                href="/insights"
                onClick={onClose}
                className="flex items-center justify-between py-3 px-3 rounded-lg text-[15px] font-normal text-zinc-300 hover:text-white hover:bg-white/[0.04] transition-all"
              >
                <span>Explore All Publications</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-500" />
              </Link>
            </div>

            {/* Columns 3 & 4: Two-Column Subcategory Links (Right ~50% width) */}
            {activeInsightTab !== null && dynamicSections[activeInsightTab] ? (() => {
              const activeSec = dynamicSections[activeInsightTab];
              const cats = activeSec?.categories || [];
              const mid = Math.ceil(cats.length / 2);
              const col3Cats = cats.slice(0, mid);
              const col4Cats = cats.slice(mid);

              return (
                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8 pl-0 lg:pl-4 animate-fadeIn">
                  {/* Sub-column 1 */}
                  <div className="flex flex-col">
                    <div className="mb-2.5 pb-1.5 border-b border-white/[0.08]">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-red-500">
                        {activeSec.name}
                      </h4>
                    </div>
                    <div className="flex flex-col gap-1">
                      {col3Cats.map((cat) => (
                        <Link
                          key={cat.slug}
                          href={`/insights/${cat.slug}`}
                          onClick={onClose}
                          className="group flex items-center justify-between py-1.5 px-2 rounded-lg text-[15px] font-normal text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-all duration-150"
                        >
                          <span className="group-hover:translate-x-1 transition-transform duration-150 leading-snug">
                            {cat.name}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-red-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Sub-column 2 */}
                  <div className="flex flex-col">
                    <div className="mb-2.5 pb-1.5 border-b border-white/[0.08]">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-red-500">
                        Categories &amp; Topics
                      </h4>
                    </div>
                    <div className="flex flex-col gap-1">
                      {col4Cats.map((cat) => (
                        <Link
                          key={cat.slug}
                          href={`/insights/${cat.slug}`}
                          onClick={onClose}
                          className="group flex items-center justify-between py-1.5 px-2 rounded-lg text-[15px] font-normal text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-all duration-150"
                        >
                          <span className="group-hover:translate-x-1 transition-transform duration-150 leading-snug">
                            {cat.name}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-red-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })() : (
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
