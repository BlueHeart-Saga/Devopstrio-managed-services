"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  ArrowRight, 
  ArrowUpRight,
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
// 1. SERVICES MEGA MENU DATA
// -------------------------------------------------------------
export const servicesColumns: MegaMenuColumn[] = [
  {
    title: "IT Management & Workplace",
    subtitle: "User, fleet & desktop support",
    items: [
      {
        name: "Managed IT Services",
        href: "/managed-services/managed-it-services",
        description: "Proactive workplace IT operations, fleet management & SLAs.",
        icon: MonitorCheck,
        badge: "Core",
      },
      {
        name: "IT Support Helpdesk",
        href: "/managed-services/it-support-services",
        description: "Responsive 24/7 technical ticketing & rapid resolution.",
        icon: Headphones,
      },
      {
        name: "Outsourced IT Support",
        href: "/managed-services/outsourced-it-support",
        description: "Complete IT department augmentation or outsourcing.",
        icon: Users,
      },
      {
        name: "Device Lifecycle Management",
        href: "/managed-services/device-lifecycle-management",
        description: "Hardware procurement, MDM configuration & automated patching.",
        icon: Laptop,
      },
      {
        name: "Microsoft 365 Operations",
        href: "/managed-services/microsoft-365-management",
        description: "Entra ID, Intune, Exchange, Teams & Defender security.",
        icon: Server,
      },
    ],
  },
  {
    title: "Multi-Cloud & DevOps Platforms",
    subtitle: "Cloud architecture, GitOps & FinOps",
    items: [
      {
        name: "Managed Cloud Services",
        href: "/managed-services/managed-cloud",
        description: "Unified administration across Azure, AWS & Google Cloud.",
        icon: Cloud,
        badge: "Popular",
      },
      {
        name: "Managed DevOps Services",
        href: "/managed-services/managed-devops",
        description: "GitOps workflows, automated CI/CD & platform engineering.",
        icon: Terminal,
        badge: "Flagship",
      },
      {
        name: "Kubernetes Cluster SRE",
        href: "/managed-services/kubernetes-management",
        description: "Production AKS, EKS & GKE cluster SRE with autoscaling.",
        icon: Workflow,
      },
      {
        name: "Managed FinOps",
        href: "/managed-services/managed-finops",
        description: "Cloud cost elimination, governance & budget forecasting.",
        icon: Coins,
        badge: "Save 30%+",
      },
      {
        name: "SRE & Observability",
        href: "/managed-services/sre-observability",
        description: "Telemetry, error budgeting & 24/7 incident response.",
        icon: Activity,
      },
    ],
  },
  {
    title: "Cybersecurity & Data Resilience",
    subtitle: "Zero-Trust defense, SOC & backup",
    items: [
      {
        name: "Managed Cybersecurity",
        href: "/managed-services/managed-cybersecurity",
        description: "Enterprise security posture, 24/7 SOC & Zero-Trust controls.",
        icon: ShieldCheck,
        badge: "Essential",
      },
      {
        name: "Detection & Incident Response",
        href: "/managed-services/managed-detection-response",
        description: "Telemetry correlation, threat hunting & rapid containment.",
        icon: ShieldAlert,
      },
      {
        name: "Cyber Essentials Certification",
        href: "/managed-services/cyber-essentials-certification",
        description: "UK government accredited Cyber Essentials & Plus readiness.",
        icon: CheckCircle2,
        badge: "Accredited",
      },
      {
        name: "Backup & Disaster Recovery",
        href: "/managed-services/backup-disaster-recovery",
        description: "Immutable cloud backups, failover replication & strict RTOs.",
        icon: LifeBuoy,
      },
      {
        name: "Server & Fleet Management",
        href: "/managed-services/server-management",
        description: "Linux & Windows fleet hardening, patching & capacity tuning.",
        icon: Layers,
      },
    ],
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
// 2. SOLUTIONS MEGA MENU DATA
// -------------------------------------------------------------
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

// -------------------------------------------------------------
// 4. RESOURCES MEGA MENU DATA
// -------------------------------------------------------------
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
    allServicesLink = "/how-we-work";
    allServicesText = "Explore Our 7-Stage Methodology";
  }

  return (
    <div
      role="region"
      aria-label={`${type} navigation menu`}
      className="absolute top-full left-0 right-0 w-full bg-zinc-950/95 backdrop-blur-2xl border-b border-white/[0.1] shadow-[0_30px_70px_rgba(0,0,0,0.85)] z-50 animate-fadeIn before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
        {/* Top 4-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 xl:gap-10">
          
          {/* Columns 1 to 3: Structured Service Links */}
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6 xl:gap-8">
            {columns.map((col, idx) => (
              <div key={idx} className="flex flex-col">
                <div className="mb-4 pb-2 border-b border-white/[0.08]">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-red-500 flex items-center gap-1.5">
                    {col.title}
                  </h3>
                  {col.subtitle && (
                    <p className="text-xs text-zinc-400 mt-0.5">
                      {col.subtitle}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  {col.items.map((item) => {
                    const IconComponent = item.icon;
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={onClose}
                        className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/[0.05] border border-transparent hover:border-white/[0.08] transition-all duration-150"
                      >
                        <div className="mt-0.5 w-7 h-7 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center shrink-0 group-hover:bg-red-500/20 group-hover:text-red-400 group-hover:border-red-500/30 transition-all text-zinc-400">
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-zinc-100 group-hover:text-red-400 transition-colors truncate">
                              {item.name}
                            </span>
                            {item.badge && (
                              <span className="text-[10px] font-semibold px-1.5 py-0.2 rounded-full bg-red-500/15 text-red-300 border border-red-500/30 shrink-0">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-zinc-400 group-hover:text-zinc-300 line-clamp-1 mt-0.5">
                            {item.description}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Column 4: Featured Promotional Panel (Glass Theme) */}
          <div className="lg:col-span-1">
            <div className="bg-zinc-900/60 backdrop-blur-xl border border-white/[0.1] rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between h-full group hover:border-red-500/40 hover:shadow-[0_0_30px_rgba(239,68,68,0.15)] transition-all duration-300">
              
              {/* Image banner */}
              <div className="relative h-36 w-full overflow-hidden bg-zinc-900">
                <Image
                  src={promo.image}
                  alt={promo.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border shadow-sm bg-black/70 backdrop-blur-md text-zinc-200 border-white/20"
                  >
                    {promo.badge}
                  </span>
                </div>
              </div>

              {/* Promo Content */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-base font-bold text-white leading-snug group-hover:text-red-400 transition-colors">
                    {promo.title}
                  </h4>
                  <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
                    {promo.description}
                  </p>

                  {promo.highlights && (
                    <ul className="mt-3.5 space-y-1.5 border-t border-white/[0.08] pt-3">
                      {promo.highlights.map((h, i) => (
                        <li key={i} className="flex items-center gap-1.5 text-xs text-zinc-300 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-red-500 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Promo CTA */}
                <Link
                  href={promo.ctaHref}
                  onClick={onClose}
                  className="mt-5 inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white text-xs font-semibold rounded-xl shadow-lg border border-red-400/30 transition-all group/btn"
                >
                  <span>{promo.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Sub-bar */}
        <div className="mt-8 pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-400 font-medium">
            <Link
              href={allServicesLink}
              onClick={onClose}
              className="font-bold text-red-400 hover:text-red-300 flex items-center gap-1 transition-colors"
            >
              <span>{allServicesText}</span>
              <ArrowRight size={13} />
            </Link>
            <span className="text-zinc-600 hidden sm:inline">•</span>
            <Link
              href="/service-level-agreements"
              onClick={onClose}
              className="hover:text-white flex items-center gap-1 transition-colors"
            >
              <Clock className="w-3.5 h-3.5 text-zinc-400" />
              <span>Financial-Backed SLAs (15-Min Response)</span>
            </Link>
            <span className="text-zinc-600 hidden sm:inline">•</span>
            <div className="flex items-center gap-1.5 text-zinc-300">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              <span>UK Security Operations Center 24/7 Active</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold text-zinc-400">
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
