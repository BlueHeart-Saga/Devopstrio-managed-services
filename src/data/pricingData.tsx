import Link from "next/link";
import type { ReactNode } from "react";
export interface PricingPlan {
  name: string;
  badge?: string;
  isPopular?: boolean;
  price: string;
  billingUnit: string;
  fromPrefix?: boolean;
  minimum?: string;
  description: ReactNode;
  features: ReactNode[];
  leadFeature?: string;
  ctaText?: string;
  ctaHref?: string;
}

export interface PricingCategory {
  id: string;
  part: "msp" | "ai";
  name: string;
  categoryTag: string;
  heading: string;
  intro: ReactNode;
  plans: PricingPlan[];
  addOns?: { service: string; price: string }[];
  note?: ReactNode;
}

export interface FreeServiceItem {
  title: string;
  badge: string;
  price: string;
  unit: string;
  description: ReactNode;
  features: ReactNode[];
  ctaText: string;
  ctaHref: string;
  backTurnaround?: string;
  backStaffing?: string;
  backDeliverable?: string;
  backNote?: ReactNode;
  backCtaText?: string;
}

export const FREE_SERVICES_MSP: FreeServiceItem[] = [
  {
    title: "IT & Cloud Assessment",
    badge: "FREE",
    price: "£0",
    unit: "no obligation",
    description: "Senior architects review your estate and send an executive report with the risks, waste and fixes they find.",
    features: [
      "Vulnerability and risk audit (external perimeter scan)",
      <><Link href="/finops-managed-services" className="contextual-internal-link">{"FinOps"}</Link>{" "}<Link href="/cloud-cost-optimization-managed-services" className="contextual-internal-link">{"cloud cost review"}</Link>{", often finding 20–40% savings"}</>,
      <><Link href="/draas-managed-services" className="contextual-internal-link">{"Disaster recovery"}</Link>{" and ransomware readiness check"}</>,
      "Executive report and fixed quote"
    ],
    ctaText: "Explore Service →",
    ctaHref: "/request-it-assessment",
    backTurnaround: "Fast 48-hour delivery",
    backStaffing: "Senior Principal / SRE Lead",
    backDeliverable: "Executive Findings Report & Fixed Quote",
    backNote: "Zero agent installations or intrusive modifications. Clear findings report and fixed quote within 48 hours.",
    backCtaText: "Confirm Free Assessment"
  },
  {
    title: "Technical Consultation",
    badge: "FREE",
    price: "£0",
    unit: "no obligation",
    description: <>{"A discovery session with certified cloud architects and "}<Link href="/sre-observability-managed-services" className="contextual-internal-link">{"SRE"}</Link>{" leads, not sales reps."}</>,
    features: [
      <>{"Honest scoping of your cloud, "}<Link href="/devops-managed-services" className="contextual-internal-link">{"DevOps"}</Link>{" or security needs"}</>,
      "Bottlenecks, blind spots and waste identified up front",
      "Free 60-minute architecture clinic",
      "Reply within 2 hours in business hours",
      "Mutual NDA as standard"
    ],
    ctaText: "Explore Service →",
    ctaHref: "/request-consultation",
    backTurnaround: "Reply within 2 business hours",
    backStaffing: "Cloud Architect / SRE Lead",
    backDeliverable: "60-min Technical Architecture Clinic",
    backNote: <>{"Honest technical scoping with senior cloud architects and "}<Link href="/sre-observability-managed-services" className="contextual-internal-link">{"SRE"}</Link>{" leads, not sales reps. Mutual NDA as standard."}</>,
    backCtaText: "Book Free Consultation"
  },
  {
    title: "Service Finder",
    badge: "FREE",
    price: "£0",
    unit: "no obligation",
    description: "Answer four quick questions online and get a recommended service package for your size and challenge.",
    features: [
      <><Link href="/it-support-managed-services" className="contextual-internal-link">{"Helpdesk"}</Link>{", cloud cost, security or "}<Link href="/devops-managed-services" className="contextual-internal-link">{"DevOps"}</Link>{" challenges"}</>,
      "Matched to your team size, from 1 to 500+ seats",
      <>{"Recommended plan and "}<Link href="/service-level-agreements" className="contextual-internal-link">{"SLA"}</Link>{" in minutes"}</>,
      "No sign-up needed"
    ],
    ctaText: "Start Service Finder →",
    ctaHref: "/service-finder",
    backTurnaround: "Instant online result",
    backStaffing: "Automated Recommendation Engine",
    backDeliverable: "Instant Sizing, Plan & SLA Matching",
    backNote: "Instant online result with zero sign-up required. Walk away with exact scope recommendations in minutes.",
    backCtaText: "Start Service Finder"
  },
  {
    title: "Fixed Quote & Onboarding",
    badge: "FREE",
    price: "£0",
    unit: "no obligation",
    description: "A clear, fixed monthly price within 48 hours, and no onboarding fee on 12-month terms.",
    features: [
      "Fixed monthly quote in 48 hours",
      "Onboarding fee waived on all 12-month agreements",
      "Handover from your current provider managed for you",
      "On-site visits included in Complete; otherwise at day rate"
    ],
    ctaText: "Explore Service →",
    ctaHref: "/request-consultation",
    backTurnaround: "Fixed quote within 48 hours",
    backStaffing: "Solutions Architect & Onboarding Lead",
    backDeliverable: "Binding Fixed-Scope Proposal",
    backNote: "Transparent monthly quote with onboarding fee 100% waived on 12-month agreements. Zero ticket fees on any plan.",
    backCtaText: "Request Fixed Quote"
  },
  {
    title: "Microsoft Briefings & Workshops",
    badge: "FREE",
    price: "£0",
    unit: "no obligation",
    description: <>{"Short, no-cost sessions to explore Dynamics 365 and "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft 365"}</Link>{" with a certified consultant."}</>,
    features: [
      "Dynamics 365 Finance & Operations: 1-hour briefing",
      "Business Central discovery workshop",
      "Business Central: 2-hour demo on your processes",
      <><Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft 365"}</Link>{" licence and security quick check"}</>
    ],
    ctaText: "Explore Service →",
    ctaHref: "/request-consultation",
    backTurnaround: "1–2 hour tailored sessions",
    backStaffing: "Certified Dynamics & M365 Consultant",
    backDeliverable: "Interactive Architecture & Licensing Review",
    backNote: <>{"1–2 hour sessions with a certified Dynamics/"}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"M365"}</Link>{" consultant exploring Business Central, F&O, and security posture."}</>,
    backCtaText: "Schedule Microsoft Briefing"
  }
];

export const FREE_SERVICES_AI = [
  {
    "title": "AI Discovery Call",
    "badge": "FREE",
    "price": "£0",
    "unit": "no obligation",
    "description": "A 45-minute call with an AI engineer to scope your use case and give an honest view of what AI can and cannot do.",
    "features": [
      "Use-case fit and feasibility check",
      "Rough cost and timeline range",
      "Data and compliance considerations",
      "A personal reply from our AI engineers"
    ],
    "ctaText": "Explore AI Demo →",
    "ctaHref": "/contact"
  },
  {
    "title": "Live Product Demos",
    "badge": "FREE",
    "price": "£0",
    "unit": "no obligation",
    "description": "A guided walkthrough of any Devopstrio AI product on realistic data.",
    "features": [
      "Assistant AI, Document AI, DevOps Copilot and more",
      "Brio AI, MailTab, Esigniva and AI Hire",
      "Questions answered by product specialists",
      "Custom walkthroughs on request"
    ],
    "ctaText": "Explore AI Demo →",
    "ctaHref": "/contact"
  },
  {
    "title": "AI Demonstrations Lab",
    "badge": "FREE",
    "price": "£0",
    "unit": "no obligation",
    "description": "Explore live AI sandboxes from our Innovation Lab, any time.",
    "features": [
      "Live model sandboxes",
      "Low-latency voice AI demos",
      "Agent coordination simulators",
      "Computer vision inspection demos"
    ],
    "ctaText": "Explore AI Demo →",
    "ctaHref": "/contact"
  },
  {
    "title": "Research & Open Source",
    "badge": "FREE",
    "price": "£0",
    "unit": "no obligation",
    "description": "Our research, publications and open-source projects, free for your team to use and learn from.",
    "features": [
      "Research reports and thought leadership",
      "Open-source tools and examples",
      "Webinars on compliance-native AI",
      "Product roadmap previews"
    ],
    "ctaText": "Explore AI Demo →",
    "ctaHref": "/contact"
  }
];

export const MSP_CATEGORIES: PricingCategory[] = [
  {
    "id": "msp-workplace",
    "part": "msp",
    "name": "Workplace IT",
    "categoryTag": "MODERN WORKPLACE & IT SUPPORT",
    "heading": "Workplace IT: Your complete IT department, priced per user",
    "intro": <><Link href="/it-support-managed-services" className="contextual-internal-link">{"Helpdesk"}</Link>{", devices, patching, onboarding and office networks, fully managed. "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft 365"}</Link>{", Google Workspace, Windows and Mac."}</>,
    "plans": [
      {
        "name": "Essentials",
        "isPopular": false,
        "price": "\u00a325",
        "billingUnit": "per user / month",
        "fromPrefix": false,
        "description": <>{"Keep every device monitored, patched and protected, with a "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"helpdesk"}</Link>{" when you need it."}</>,
        "features": [
          "24/7 monitoring and alerting",
          "Silent overnight patch management",
          "Managed Microsoft Defender protection",
          <><Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft 365"}</Link>{" / Google Workspace admin"}</>,
          <>{"Remote "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"helpdesk"}</Link>{", business hours"}</>
        ]
      },
      {
        "name": "Business",
        "isPopular": true,
        "price": "\u00a335",
        "billingUnit": "per user / month",
        "fromPrefix": false,
        "description": "Unlimited support plus the security, backup and network care most businesses need.",
        "features": [
          "Unlimited remote support",
          "Automated onboarding and offboarding",
          "Email security and anti-phishing",
          <><Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft 365"}</Link>{" / Workspace backup"}</>,
          "Office network and Wi-Fi ops",
          "Named account manager"
        ],
        "badge": "MOST POPULAR",
        "leadFeature": "Everything in Essentials, plus:"
      },
      {
        "name": "Complete",
        "isPopular": false,
        "price": "\u00a344",
        "billingUnit": "per user / month",
        "fromPrefix": false,
        "description": <>{"Your full IT department, with 24/7 helpdesk, "}<Link href="/device-lifecycle-managed-services" className="contextual-internal-link">{"device lifecycle"}</Link>{" and strategic advice."}</>,
        "features": [
          "24/7 helpdesk with Tier 3 escalation",
          <>{"Zero-touch Intune / "}<Link href="/device-lifecycle-managed-services" className="contextual-internal-link">{"Jamf"}</Link>{" "}<Link href="/device-lifecycle-managed-services" className="contextual-internal-link">{"device lifecycle"}</Link></>,
          "On-site support, 1 visit a month",
          <>{"Quarterly "}<Link href="/it-strategy-consulting-managed-services" className="contextual-internal-link">{"vCIO"}</Link>{" review"}</>,
          <><Link href="/cyber-essentials-certification-managed-services" className="contextual-internal-link">{"Cyber Essentials certification"}</Link>{" support"}</>
        ],
        "leadFeature": "Everything in Business, plus:"
      },
      {
        "name": "Complete + SOC",
        "isPopular": false,
        "price": "\u00a359",
        "billingUnit": "per user / month",
        "fromPrefix": false,
        "description": "Everything in Complete, protected around the clock by our security operations centre.",
        "features": [
          <>{"24/7 SOC with "}<Link href="/detection-response-managed-services" className="contextual-internal-link">{"managed detection and response"}</Link></>,
          "CrowdStrike or Defender for Endpoint",
          "Security awareness training",
          <><Link href="/draas-managed-services" className="contextual-internal-link">{"Disaster recovery"}</Link>{" testing, twice a year"}</>
        ],
        "leadFeature": "Everything in Complete, plus:"
      }
    ],
    "addOns": [
      {
        "service": "Additional device (beyond 2 per user)",
        "price": "\u00a38 per device / month"
      },
      {
        "service": "On-premises server",
        "price": "\u00a349 per server / month"
      },
      {
        "service": "Firewall or Meraki / UniFi site management",
        "price": "\u00a335 per site / month"
      },
      {
        "service": "Microsoft 365 / Google Workspace licences",
        "price": "At list price"
      }
    ]
  },
  {
    "id": "msp-comanaged",
    "part": "msp",
    "name": "Co-Managed IT",
    "categoryTag": "MODERN WORKPLACE & IT SUPPORT",
    "heading": "Co-Managed IT: Work alongside your IT team",
    "intro": "Our tools, engineers and 24/7 cover, added to the team you already have.",
    "plans": [
      {
        "name": "Co-Managed Tools",
        "isPopular": false,
        "price": "\u00a312",
        "billingUnit": "per user / month",
        "fromPrefix": false,
        "description": "Give your IT team our enterprise tool stack, fully maintained.",
        "features": [
          <><Link href="/remote-monitoring-managed-services" className="contextual-internal-link">{"Remote monitoring and management"}</Link>{" ("}<Link href="/remote-monitoring-managed-services" className="contextual-internal-link">{"RMM"}</Link>{")"}</>,
          "Automated patch management",
          <>{"Managed "}<Link href="/endpoint-security-managed-services" className="contextual-internal-link">{"endpoint protection"}</Link></>,
          "Documentation and ticketing platform",
          "Tool training for your team"
        ]
      },
      {
        "name": "Co-Managed Plus",
        "isPopular": true,
        "price": "\u00a322",
        "billingUnit": "per user / month",
        "fromPrefix": false,
        "description": "Our engineers work alongside yours for overflow, escalations and holidays.",
        "features": [
          <>{"Overflow "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"helpdesk"}</Link>{" when your team is busy"}</>,
          "Tier 3 escalation to senior engineers",
          "Holiday and sickness cover",
          "24/7 out-of-hours cover",
          "2 project days per quarter"
        ],
        "badge": "MOST POPULAR",
        "leadFeature": "Everything in Co-Managed Tools, plus:"
      },
      {
        "name": "Fully Outsourced IT",
        "isPopular": false,
        "price": "\u00a335",
        "billingUnit": "per user / month",
        "fromPrefix": true,
        "description": "We become your IT department, on any of our Workplace IT plans.",
        "features": [
          "Choose Business, Complete or Complete + SOC",
          "Smooth handover from your current team or provider",
          "Named account manager",
          "Quarterly service reviews"
        ]
      }
    ],
    "addOns": [
      {
        "service": "Dedicated on-site engineer",
        "price": "\u00a3650 per day"
      },
      {
        "service": "Extra project days",
        "price": "\u00a3650 per day"
      },
      {
        "service": "IT manager (fractional)",
        "price": "From \u00a31,950 per month"
      }
    ]
  },
  {
    "id": "msp-m365",
    "part": "msp",
    "name": "Microsoft 365 & Devices",
    "categoryTag": "MODERN WORKPLACE & IT SUPPORT",
    "heading": "Microsoft 365 & Devices: Microsoft 365, Intune and Cloud PCs",
    "intro": <>{"Fixed-price "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft 365"}</Link>{" migrations, "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Intune"}</Link>{" and Autopilot deployment, and Windows 365 pilots."}</>,
    "plans": [
      {
        "name": "Windows 365 Cloud PC Pilot",
        "isPopular": false,
        "price": "\u00a32450",
        "billingUnit": "fixed \u00b7 3 days",
        "fromPrefix": false,
        "description": "Prove Cloud PCs work for your people before you roll out.",
        "features": [
          "Up to 10 pilot users",
          "Licensing and sizing advice",
          <><Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Intune"}</Link>{" policies and security baseline"}</>,
          "Pilot report and rollout plan"
        ]
      },
      {
        "name": "Intune & Endpoint Deployment",
        "isPopular": true,
        "price": "\u00a39950",
        "billingUnit": "fixed \u00b7 4 weeks",
        "fromPrefix": true,
        "description": "Zero-touch Windows and Mac deployment with Intune and Autopilot.",
        "features": [
          "Intune assessment and design",
          <>{"Autopilot "}<Link href="/device-lifecycle-managed-services" className="contextual-internal-link">{"zero-touch provisioning"}</Link></>,
          "Compliance and Conditional Access policies",
          "App packaging (up to 20 apps)",
          "Up to 100 devices enrolled"
        ],
        "badge": "MOST POPULAR"
      },
      {
        "name": "Microsoft 365 Migration",
        "isPopular": false,
        "price": "\u00a36950",
        "billingUnit": "fixed \u00b7 15 days",
        "fromPrefix": true,
        "description": "Move from Exchange, Google Workspace or another tenant with no lost email.",
        "features": [
          "Exchange, Google or tenant-to-tenant",
          "Mail, OneDrive, SharePoint and Teams",
          "Domain cut-over and defederation",
          "Up to 100 mailboxes",
          "Day-one user support"
        ]
      }
    ],
    "addOns": [
      {
        "service": "Intune assessment",
        "price": "\u00a31,950"
      },
      {
        "service": "Microsoft 365 licence review (E3, E5, Copilot add-ons)",
        "price": "\u00a32,950"
      },
      {
        "service": "Teams Phone pilot",
        "price": "\u00a32,950"
      },
      {
        "service": "Teams Phone with Operator Connect",
        "price": "From \u00a38 per user / month"
      },
      {
        "service": "Microsoft Viva implementation (up to 4 modules, 8 days)",
        "price": "\u00a37,950"
      },
      {
        "service": "Viva Engage communications and communities programme",
        "price": "From \u00a34,950"
      },
      {
        "service": "Frontline worker modern workplace (8 weeks)",
        "price": "From \u00a319,500"
      },
      {
        "service": "Domain defederation (e.g. from GoDaddy-managed 365)",
        "price": "\u00a3950"
      },
      {
        "service": "Microsoft 365 management (standalone)",
        "price": "\u00a35 per user / month"
      },
      {
        "service": "Device lifecycle and Intune / Jamf (standalone)",
        "price": "\u00a36 per device / month"
      },
      {
        "service": "Zero-touch device provisioning",
        "price": "\u00a345 per device, one-off"
      },
      {
        "service": "Teams governance assessment (5 days)",
        "price": "\u00a33,950"
      },
      {
        "service": "Teams Rooms deployment",
        "price": "From \u00a31,450 per room"
      },
      {
        "service": "SharePoint intranet with Viva Connections",
        "price": "From \u00a39,950"
      },
      {
        "service": "Windows 11 upgrade programme",
        "price": "From \u00a345 per device"
      },
      {
        "service": "Microsoft 365 adoption and change management programme",
        "price": "\u00a34,950"
      },
      {
        "service": "Viva Insights proof of concept (5 weeks)",
        "price": "\u00a37,950"
      }
    ]
  },
  {
    "id": "msp-security",
    "part": "msp",
    "name": "Cybersecurity & SOC",
    "categoryTag": "SECURITY, SOC & COMPLIANCE",
    "heading": "Cybersecurity & SOC: 24/7 SOC and managed detection",
    "intro": <>{"Managed "}<Link href="/endpoint-security-managed-services" className="contextual-internal-link">{"EDR"}</Link>{", "}<Link href="/detection-response-managed-services" className="contextual-internal-link">{"MDR"}</Link>{" with active containment, and SIEM for regulated organisations."}</>,
    "plans": [
      {
        "name": "Protect",
        "isPopular": false,
        "price": "\u00a312",
        "billingUnit": "per user / month",
        "fromPrefix": false,
        "description": <>{"Managed "}<Link href="/endpoint-security-managed-services" className="contextual-internal-link">{"endpoint protection"}</Link>{" with 24/7 SOC monitoring and triage."}</>,
        "features": [
          <>{"Managed CrowdStrike or Defender "}<Link href="/endpoint-security-managed-services" className="contextual-internal-link">{"EDR"}</Link></>,
          "24/7 SOC monitoring and alert triage",
          <>{"Quarterly "}<Link href="/vulnerability-managed-services" className="contextual-internal-link">{"vulnerability scanning"}</Link></>,
          "Monthly threat report"
        ]
      },
      {
        "name": "Detect & Respond",
        "isPopular": true,
        "price": "\u00a322",
        "billingUnit": "per user / month",
        "fromPrefix": false,
        "description": <>{"Full "}<Link href="/detection-response-managed-services" className="contextual-internal-link">{"MDR"}</Link>{" with active containment across endpoints, identity and email."}</>,
        "features": [
          <>{"24/7 "}<Link href="/detection-response-managed-services" className="contextual-internal-link">{"MDR"}</Link>{" with active containment"}</>,
          <><Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft 365"}</Link>{" and "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Entra ID"}</Link>{" threat detection"}</>,
          <>{"Monthly "}<Link href="/vulnerability-managed-services" className="contextual-internal-link">{"vulnerability scanning"}</Link></>,
          "Phishing simulation and awareness training",
          "Sub-15-minute critical response"
        ],
        "badge": "MOST POPULAR",
        "leadFeature": "Everything in Protect, plus:"
      },
      {
        "name": "Enterprise SOC",
        "isPopular": false,
        "price": "Custom",
        "billingUnit": "",
        "fromPrefix": false,
        "description": "SIEM, privileged access and compliance evidence for regulated organisations.",
        "features": [
          <><Link href="/azure-sentinel-siem-managed-services" className="contextual-internal-link">{"Microsoft Sentinel"}</Link>{" SIEM / XDR"}</>,
          "CyberArk privileged access management",
          <><Link href="/compliance-and-audits-managed-services" className="contextual-internal-link">{"ISO 27001"}</Link>{" and NHS DSPT evidence packs"}</>,
          "Incident response retainer",
          "Dedicated security lead"
        ],
        "leadFeature": "Everything in Detect & Respond, plus:",
        "ctaText": "Talk to us"
      }
    ],
    "addOns": [
      {
        "service": "Server or cloud workload protection",
        "price": "\u00a315 per server / month"
      },
      {
        "service": "External penetration test",
        "price": "From \u00a33,950"
      },
      {
        "service": "Incident response retainer (standalone)",
        "price": "From \u00a31,250 / month"
      },
      {
        "service": "Dark web credential monitoring",
        "price": "\u00a395 per domain / month"
      },
      {
        "service": "Vulnerability management (standalone)",
        "price": "\u00a33 per device / month"
      },
      {
        "service": "Entra ID security assessment",
        "price": "\u00a32,950"
      },
      {
        "service": "Conditional Access for Zero Trust",
        "price": "\u00a34,950"
      },
      {
        "service": "Microsoft 365 threat protection workshop",
        "price": "\u00a31,950"
      },
      {
        "service": "Microsoft Purview data security quick start",
        "price": "\u00a36,950"
      },
      {
        "service": "Microsoft 365 and Copilot AI penetration test",
        "price": "\u00a35,950"
      },
      {
        "service": "CMMC readiness for US defence suppliers",
        "price": "From \u00a39,950"
      },
      {
        "service": "Ransomware readiness assessment",
        "price": "\u00a33,950"
      },
      {
        "service": "Microsoft Sentinel deployment",
        "price": "From \u00a39,950"
      },
      {
        "service": "Microsoft Defender XDR deployment and policy review",
        "price": "\u00a34,950"
      },
      {
        "service": "Defender for Cloud (CSPM) implementation",
        "price": "\u00a35,950"
      },
      {
        "service": "Exchange Online security assessment",
        "price": "\u00a31,950"
      },
      {
        "service": "Purview insider risk and data loss prevention implementation",
        "price": "From \u00a37,950"
      },
      {
        "service": "Entra ID Governance and Privileged Identity Management",
        "price": "\u00a36,950"
      },
      {
        "service": "Microsoft Security Copilot onboarding",
        "price": "\u00a33,950"
      }
    ]
  },
  {
    "id": "msp-infra",
    "part": "msp",
    "name": "Servers, Network & Data",
    "categoryTag": "CORE INFRASTRUCTURE & NETWORK",
    "heading": "Servers, Network & Data: Servers, networks and databases",
    "intro": <>{"Windows and Linux servers, Meraki, UniFi and Fortinet networks, and "}<Link href="/database-managed-services" className="contextual-internal-link">{"DBA cover"}</Link>{"."}</>,
    "plans": [
      {
        "name": "Server Management",
        "isPopular": false,
        "price": "\u00a349",
        "billingUnit": "per server / month",
        "fromPrefix": true,
        "description": "Windows and Linux servers monitored, patched and hardened, on-premises or in the cloud.",
        "features": [
          "24/7 monitoring and alerting",
          "OS and application patching",
          "Security hardening (CIS baselines)",
          "Backup job checks",
          "Performance and capacity reports"
        ]
      },
      {
        "name": "Network Management",
        "isPopular": true,
        "price": "\u00a335",
        "billingUnit": "per site / month",
        "fromPrefix": true,
        "description": "Firewalls, switches and Wi-Fi from Cisco Meraki, Ubiquiti UniFi and Fortinet.",
        "features": [
          "Up to 10 network devices per site",
          "24/7 uptime and bandwidth monitoring",
          "Firmware updates and config backups",
          "Firewall rule management",
          "Internet failover tuning"
        ],
        "badge": "MOST POPULAR"
      },
      {
        "name": "Database Management",
        "isPopular": false,
        "price": "\u00a3295",
        "billingUnit": "per instance / month",
        "fromPrefix": true,
        "description": <><Link href="/database-managed-services" className="contextual-internal-link">{"DBA cover"}</Link>{" for SQL Server, PostgreSQL, MySQL and cloud databases."}</>,
        "features": [
          "Health, performance and query tuning",
          "Patching and version upgrades",
          "Backup and point-in-time restore tests",
          "High availability and replication",
          <>{"Monthly "}<Link href="/database-managed-services" className="contextual-internal-link">{"DBA"}</Link>{" report"}</>
        ]
      }
    ],
    "addOns": [
      {
        "service": "Additional network device (beyond 10 per site)",
        "price": "\u00a35 per device / month"
      }
    ]
  },
  {
    "id": "msp-architecture",
    "part": "msp",
    "name": "Architecture",
    "categoryTag": "CLOUD ARCHITECTURE & FINOPS",
    "heading": "Architecture: Cloud architecture and landing zones",
    "intro": <><Link href="/cloud-architecture-review-managed-services" className="contextual-internal-link">{"Well-Architected reviews"}</Link>{", landing zones as code, and a principal architect on retainer."}</>,
    "plans": [
      {
        "name": "Well-Architected Review",
        "isPopular": false,
        "price": "\u00a33950",
        "billingUnit": "fixed \u00b7 1 week",
        "fromPrefix": false,
        "description": "An independent review of one workload against the five Well-Architected pillars.",
        "features": [
          "Reliability, security, cost, performance and operations",
          <><Link href="/azure-managed-services" className="contextual-internal-link">{"Azure"}</Link>{", "}<Link href="/aws-managed-services" className="contextual-internal-link">{"AWS"}</Link>{" or "}<Link href="/gcp-managed-services" className="contextual-internal-link">{"Google Cloud"}</Link></>,
          "Tool-based scan plus architect interviews",
          "Prioritised findings report",
          "Fixed-price remediation quote"
        ]
      },
      {
        "name": "Landing Zone Design & Build",
        "isPopular": true,
        "price": "\u00a314950",
        "billingUnit": "fixed \u00b7 3\u20134 weeks",
        "fromPrefix": true,
        "description": <>{"A secure, governed cloud foundation, deployed with "}<Link href="/infrastructure-as-code-managed-services" className="contextual-internal-link">{"Terraform"}</Link>{" or Bicep."}</>,
        "features": [
          "Identity, management groups and policy",
          "Hub-and-spoke networking and firewalls",
          "Central logging, monitoring and backup",
          "Cost guardrails and tagging",
          <><Link href="/infrastructure-as-code-managed-services" className="contextual-internal-link">{"Infrastructure as Code"}</Link>{" you own"}</>
        ],
        "badge": "MOST POPULAR",
        "leadFeature": "Everything in the Review, plus:"
      },
      {
        "name": "Architect as a Service",
        "isPopular": false,
        "price": "\u00a33950",
        "billingUnit": "per month",
        "fromPrefix": false,
        "description": "A principal architect on retainer, acting as your design authority.",
        "features": [
          "4 architect days a month",
          "Design reviews and sign-off",
          "Architecture decision records",
          "Technology roadmap and standards",
          "Vendor and build-vs-buy advice"
        ]
      }
    ],
    "addOns": [
      {
        "service": "Landing zone assessment (2 days)",
        "price": "\u00a31,950"
      },
      {
        "service": "Workload landing zone accelerators (AKS, AVD, SAP, AVS and more)",
        "price": "From \u00a35,950 per workload"
      },
      {
        "service": "Regulated and sovereign landing zones (AWS LZA, Azure sovereign)",
        "price": "From \u00a319,950"
      },
      {
        "service": "High- and low-level design documents (per solution)",
        "price": "From \u00a32,950"
      },
      {
        "service": "Detailed migration target architecture (complex or multi-cloud)",
        "price": "From \u00a37,950"
      },
      {
        "service": "SD-WAN and Zero Trust network design",
        "price": "From \u00a37,950"
      },
      {
        "service": "Security architecture review and threat model",
        "price": "\u00a34,950"
      },
      {
        "service": "Resilience and multi-region DR architecture",
        "price": "From \u00a35,950"
      },
      {
        "service": "Kubernetes platform architecture",
        "price": "From \u00a36,950"
      },
      {
        "service": "Hybrid and VMware exit architecture (Nutanix, Red Hat, Azure Local)",
        "price": "From \u00a39,950"
      },
      {
        "service": "Data platform architecture",
        "price": "From \u00a35,950"
      },
      {
        "service": "Enterprise architecture: capability map and target state",
        "price": "From \u00a312,500"
      },
      {
        "service": "Solution architect",
        "price": "\u00a3800 per day"
      },
      {
        "service": "Principal or enterprise architect",
        "price": "\u00a3950 per day"
      }
    ]
  },
  {
    "id": "msp-migration",
    "part": "msp",
    "name": "Migration & Modernisation",
    "categoryTag": "CLOUD ARCHITECTURE & FINOPS",
    "heading": "Migration & Modernisation: Move to Azure and modernise",
    "intro": "Assessments, server migration waves and app and database re-platforming.",
    "plans": [
      {
        "name": "Azure Migrate Assessment",
        "isPopular": false,
        "price": "\u00a34950",
        "billingUnit": "fixed \u00b7 2 weeks",
        "fromPrefix": false,
        "description": "Discovery, sizing and a business case before you move anything.",
        "features": [
          <><Link href="/azure-cloud-migration-managed-services" className="contextual-internal-link">{"Azure Migrate"}</Link>{" discovery and dependency mapping"}</>,
          <>{"Right-sized "}<Link href="/azure-managed-services" className="contextual-internal-link">{"Azure"}</Link>{" costs and TCO"}</>,
          "Migration waves and risks",
          <>{"Licensing savings ("}<Link href="/azure-managed-services" className="contextual-internal-link">{"Azure"}</Link>{" Hybrid Benefit)"}</>,
          "Fixed migration quote"
        ]
      },
      {
        "name": "Server & VM Migration",
        "isPopular": true,
        "price": "\u00a3295",
        "billingUnit": "per server",
        "fromPrefix": true,
        "description": "Lift-and-shift of Windows and Linux servers, tested and cut over for you.",
        "features": [
          <>{"Replication with "}<Link href="/azure-cloud-migration-managed-services" className="contextual-internal-link">{"Azure Migrate"}</Link></>,
          "Test migration and user acceptance",
          "Planned cut-over and rollback plan",
          "Backup and monitoring switched on",
          "2 weeks of hypercare"
        ],
        "badge": "MOST POPULAR",
        "minimum": "Minimum \u00a35,950 per migration wave"
      },
      {
        "name": "App & Database Modernisation",
        "isPopular": false,
        "price": "\u00a314950",
        "billingUnit": "per application",
        "fromPrefix": true,
        "description": <>{"Re-platform .NET and Java apps and their databases onto "}<Link href="/azure-managed-services" className="contextual-internal-link">{"Azure"}</Link>{" PaaS."}</>,
        "features": [
          <>{".NET and Java to App Service, Container Apps or "}<Link href="/azure-kubernetes-managed-services" className="contextual-internal-link">{"AKS"}</Link></>,
          <>{"SQL Server to "}<Link href="/azure-database-managed-services" className="contextual-internal-link">{"Azure SQL"}</Link>{" or Managed Instance"}</>,
          <><Link href="/ci-cd-pipeline-managed-services" className="contextual-internal-link">{"CI/CD pipelines"}</Link>{" and "}<Link href="/infrastructure-as-code-managed-services" className="contextual-internal-link">{"Infrastructure as Code"}</Link></>,
          "Performance and security testing",
          "Cost comparison before and after"
        ]
      }
    ],
    "addOns": [
      {
        "service": "SQL Server to Azure SQL migration",
        "price": "From \u00a34,950 per database"
      },
      {
        "service": "VMware to Azure VMware Solution migration",
        "price": "From \u00a319,950"
      },
      {
        "service": "Azure Virtual Desktop proof of concept (4 weeks)",
        "price": "\u00a36,950"
      },
      {
        "service": "Azure Virtual Desktop implementation",
        "price": "From \u00a312,950"
      },
      {
        "service": "Managed Azure Virtual Desktop",
        "price": "From \u00a312 per user / month"
      },
      {
        "service": "Oracle to Azure migration (incl. Oracle Database@Azure)",
        "price": "From \u00a324,950"
      },
      {
        "service": "SAP on Azure migration",
        "price": "From \u00a349,500"
      },
      {
        "service": "Azure Arc hybrid proof of concept",
        "price": "\u00a33,950"
      },
      {
        "service": "Azure Local (Stack HCI) deployment",
        "price": "From \u00a39,950"
      },
      {
        "service": "Data centre exit programme",
        "price": "Fixed quote after assessment"
      }
    ]
  },
  {
    "id": "msp-cloud",
    "part": "msp",
    "name": "Managed Cloud",
    "categoryTag": "CLOUD ARCHITECTURE & FINOPS",
    "heading": "Managed Cloud: Azure, AWS and Google Cloud, run for you",
    "intro": "Priced as a percentage of your cloud bill, with a monthly minimum.",
    "plans": [
      {
        "name": "Cloud Essentials",
        "isPopular": false,
        "price": "10%",
        "billingUnit": "of monthly cloud spend",
        "fromPrefix": false,
        "description": "Monitoring, patching and backup for straightforward cloud estates.",
        "features": [
          <><Link href="/azure-managed-services" className="contextual-internal-link">{"Azure"}</Link>{", "}<Link href="/aws-managed-services" className="contextual-internal-link">{"AWS"}</Link>{" or "}<Link href="/gcp-managed-services" className="contextual-internal-link">{"Google Cloud"}</Link></>,
          "Monitoring and alerting, 24/7",
          <>{"OS patching and "}<Link href="/backup-disaster-recovery-managed-services" className="contextual-internal-link">{"backup management"}</Link></>,
          "Monthly cost and security posture report",
          "Engineer support, business hours"
        ],
        "minimum": "Minimum \u00a3750 / month"
      },
      {
        "name": "Cloud Pro",
        "isPopular": true,
        "price": "15%",
        "billingUnit": "of monthly cloud spend",
        "fromPrefix": false,
        "description": <>{"Follow-the-sun operations with financially backed "}<Link href="/service-level-agreements" className="contextual-internal-link">{"SLAs"}</Link>{"."}</>,
        "features": [
          "24/7 follow-the-sun engineers",
          <>{"99.99% availability "}<Link href="/service-level-agreements" className="contextual-internal-link">{"SLA"}</Link>{" (multi-zone)"}</>,
          "Sub-15-minute critical response",
          "Terraform-managed infrastructure",
          <><Link href="/sre-observability-managed-services" className="contextual-internal-link">{"SRE"}</Link>{" dashboards and "}<Link href="/sre-observability-managed-services" className="contextual-internal-link">{"observability"}</Link></>,
          <>{"Quarterly "}<Link href="/cloud-architecture-review-managed-services" className="contextual-internal-link">{"Well-Architected review"}</Link></>
        ],
        "badge": "MOST POPULAR",
        "minimum": "Minimum \u00a31,950 / month",
        "leadFeature": "Everything in Essentials, plus:"
      },
      {
        "name": "Cloud Enterprise",
        "isPopular": false,
        "price": "\u00a34950",
        "billingUnit": "per month",
        "fromPrefix": true,
        "description": <><Link href="/multi-cloud-managed-services" className="contextual-internal-link">{"Multi-cloud"}</Link>{", hybrid and "}<Link href="/kubernetes-managed-services" className="contextual-internal-link">{"Kubernetes"}</Link>{" platforms for complex or regulated estates."}</>,
        "features": [
          <><Link href="/multi-cloud-managed-services" className="contextual-internal-link">{"Multi-cloud"}</Link>{" and hybrid (Red Hat, Nutanix, VMware)"}</>,
          <><Link href="/kubernetes-managed-services" className="contextual-internal-link">{"Kubernetes"}</Link>{" platform ops with GitOps"}</>,
          "Sovereign and regulated architectures",
          "Dedicated principal architect and TAM"
        ],
        "leadFeature": "Everything in Cloud Pro, plus:"
      }
    ],
    "addOns": [
      {
        "service": "Migration to Azure (assessment, servers, apps, databases)",
        "price": "See Migration & Modernisation"
      },
      {
        "service": "Managed Kubernetes cluster (on Cloud Pro)",
        "price": "\u00a3650 per cluster / month"
      }
    ]
  },
  {
    "id": "msp-platform",
    "part": "msp",
    "name": "Kubernetes & SRE",
    "categoryTag": "DEVOPS, SRE & AI PLATFORM",
    "heading": "Kubernetes & SRE: Kubernetes, pipelines and SRE",
    "intro": <>{"Production clusters, "}<Link href="/ci-cd-pipeline-managed-services" className="contextual-internal-link">{"CI/CD"}</Link>{" and "}<Link href="/sre-observability-managed-services" className="contextual-internal-link">{"observability"}</Link>{", with 24/7 on-call."}</>,
    "plans": [
      {
        "name": "CI/CD Pipeline Management",
        "isPopular": false,
        "price": "\u00a3950",
        "billingUnit": "per month",
        "fromPrefix": false,
        "description": "Keep builds and releases fast, secure and green.",
        "features": [
          "Up to 20 pipelines",
          <>{"GitHub Actions, GitLab CI or "}<Link href="/azure-devops-managed-services" className="contextual-internal-link">{"Azure DevOps"}</Link></>,
          "Runner and agent management",
          "Security and dependency scanning",
          "Release support in business hours"
        ]
      },
      {
        "name": "SRE & Observability",
        "isPopular": true,
        "price": "\u00a32450",
        "billingUnit": "per month",
        "fromPrefix": false,
        "description": "SLOs, dashboards and on-call so incidents are caught and fixed fast.",
        "features": [
          "Up to 10 services",
          "SLOs and error budgets",
          "Grafana, Prometheus or Datadog dashboards",
          "Alert tuning to cut noise",
          "24/7 on-call and blameless post-mortems"
        ],
        "badge": "MOST POPULAR"
      },
      {
        "name": "Kubernetes Management",
        "isPopular": false,
        "price": "\u00a31250",
        "billingUnit": "per cluster / month",
        "fromPrefix": true,
        "description": <>{"Production clusters on "}<Link href="/azure-kubernetes-managed-services" className="contextual-internal-link">{"AKS"}</Link>{", "}<Link href="/aws-kubernetes-managed-services" className="contextual-internal-link">{"EKS"}</Link>{", "}<Link href="/gcp-kubernetes-managed-services" className="contextual-internal-link">{"GKE"}</Link>{" or OpenShift, run with GitOps."}</>,
        "features": [
          "Zero-downtime version upgrades",
          "GitOps with Argo CD or Flux",
          "Policy, RBAC and image security",
          "Autoscaling and cost tuning",
          "24/7 monitoring and incident response"
        ]
      }
    ],
    "addOns": [
      {
        "service": "Additional pipelines (blocks of 10)",
        "price": "\u00a3350 per month"
      },
      {
        "service": "Additional services under SRE",
        "price": "\u00a3195 per service / month"
      },
      {
        "service": "Kubernetes cluster on a Cloud Pro plan",
        "price": "\u00a3650 per cluster / month"
      },
      {
        "service": "Observability tooling licences",
        "price": "At cost"
      }
    ]
  },
  {
    "id": "msp-devops",
    "part": "msp",
    "name": "DevOps Engineering",
    "categoryTag": "DEVOPS, SRE & AI PLATFORM",
    "heading": "DevOps Engineering: A DevOps team on subscription",
    "intro": <>{"Engineer days each month for pipelines, "}<Link href="/infrastructure-as-code-managed-services" className="contextual-internal-link">{"IaC"}</Link>{" and platform operations."}</>,
    "plans": [
      {
        "name": "Launch",
        "isPopular": false,
        "price": "\u00a32950",
        "billingUnit": "per month",
        "fromPrefix": false,
        "description": <>{"For teams that need pipelines and "}<Link href="/infrastructure-as-code-managed-services" className="contextual-internal-link">{"IaC"}</Link>{" set up properly and kept healthy."}</>,
        "features": [
          "5 engineer days a month",
          <><Link href="/ci-cd-pipeline-managed-services" className="contextual-internal-link">{"CI/CD pipeline"}</Link>{" build and upkeep"}</>,
          <><Link href="/infrastructure-as-code-managed-services" className="contextual-internal-link">{"Terraform"}</Link>{" / Ansible Infrastructure as Code"}</>,
          "Pull request and security reviews",
          "Shared Slack or Teams channel"
        ]
      },
      {
        "name": "Scale",
        "isPopular": true,
        "price": "\u00a36950",
        "billingUnit": "per month",
        "fromPrefix": false,
        "description": "A platform team for growing products running in production.",
        "features": [
          "12 engineer days a month",
          <><Link href="/kubernetes-managed-services" className="contextual-internal-link">{"Kubernetes"}</Link>{" platform ops with GitOps"}</>,
          <><Link href="/sre-observability-managed-services" className="contextual-internal-link">{"SRE"}</Link>{" "}<Link href="/sre-observability-managed-services" className="contextual-internal-link">{"observability"}</Link>{" and alerting"}</>,
          "On-call for production pipelines",
          "Monthly platform roadmap"
        ],
        "badge": "MOST POPULAR",
        "leadFeature": "Everything in Launch, plus:"
      },
      {
        "name": "Embedded",
        "isPopular": false,
        "price": "\u00a311950",
        "billingUnit": "per month",
        "fromPrefix": true,
        "description": "A dedicated senior engineer inside your team, with principal oversight.",
        "features": [
          <>{"Full-time senior "}<Link href="/devops-managed-services" className="contextual-internal-link">{"DevOps"}</Link>{" engineer"}</>,
          "Principal architect oversight",
          "24/7 on-call rota",
          "Team coaching and handover"
        ],
        "leadFeature": "Everything in Scale, plus:"
      }
    ],
    "addOns": [
      {
        "service": "Senior DevOps / platform engineer",
        "price": "\u00a3650 per day"
      },
      {
        "service": "Principal architect / certified Kubernetes administrator",
        "price": "\u00a3950 per day"
      },
      {
        "service": "Infrastructure as Code accelerator",
        "price": "From \u00a37,950"
      },
      {
        "service": "GitHub Copilot rollout and enablement",
        "price": "\u00a34,950"
      },
      {
        "service": "GitHub Advanced Security implementation",
        "price": "\u00a36,950"
      },
      {
        "service": "Azure DevOps to GitHub migration",
        "price": "From \u00a37,950"
      }
    ]
  },
  {
    "id": "msp-dynamics",
    "part": "msp",
    "name": "Dynamics 365",
    "categoryTag": "BUSINESS APPLICATIONS & ADVISORY",
    "heading": "Dynamics 365: Dynamics 365 ERP and CRM",
    "intro": "Business Central, Sales and Customer Service, and Finance & Operations assessments.",
    "plans": [
      {
        "name": "Business Central",
        "isPopular": false,
        "price": "\u00a324950",
        "billingUnit": "fixed \u00b7 12 weeks",
        "fromPrefix": true,
        "description": "A complete ERP for growing businesses, live in one quarter.",
        "features": [
          "Finance, purchasing, sales and inventory",
          "Data migration from Sage, Xero or QuickBooks",
          "Up to 25 users configured",
          "Power BI finance dashboards",
          "Training and 30 days of hypercare"
        ]
      },
      {
        "name": "Sales & Customer Service",
        "isPopular": true,
        "price": "\u00a329500",
        "billingUnit": "fixed \u00b7 10\u201314 weeks",
        "fromPrefix": true,
        "description": "Dynamics 365 Sales and Customer Service with Copilot built in.",
        "features": [
          "Sales pipeline and forecasting",
          "Case management and knowledge base",
          "Outlook and Teams integration",
          "Copilot for Sales and Service set-up",
          "Data migration from your current CRM"
        ],
        "badge": "MOST POPULAR"
      },
      {
        "name": "Finance & Operations",
        "isPopular": false,
        "price": "\u00a39950",
        "billingUnit": "assessment \u00b7 4\u20136 weeks",
        "fromPrefix": false,
        "description": "An ERP modernisation assessment for complex, multi-entity businesses.",
        "features": [
          "Current-state and fit-gap analysis",
          "Target architecture and integrations",
          "Phased roadmap and business case",
          "Fixed implementation quote"
        ]
      }
    ],
    "addOns": [
      {
        "service": "Field Service implementation",
        "price": "From \u00a334,500"
      },
      {
        "service": "Contact Center implementation",
        "price": "From \u00a349,500"
      },
      {
        "service": "Project Operations implementation consultation",
        "price": "\u00a32,950"
      },
      {
        "service": "Business Central for construction",
        "price": "From \u00a334,500"
      },
      {
        "service": "Business Central upgrade analysis (5 days)",
        "price": "\u00a33,450"
      },
      {
        "service": "CRM migration (Salesforce, legacy CRM) to Dynamics 365",
        "price": "From \u00a314,950"
      },
      {
        "service": "Sustainability quick start (Microsoft Sustainability Manager)",
        "price": "From \u00a39,950"
      },
      {
        "service": "Dynamics 365 managed support",
        "price": "From \u00a3950 per month"
      },
      {
        "service": "Azure and Dynamics managed services assessment (1 day)",
        "price": "\u00a31,450"
      },
      {
        "service": "Dynamics GP to Business Central migration",
        "price": "From \u00a39,950"
      },
      {
        "service": "Customer Insights (customer data platform) implementation",
        "price": "From \u00a324,950"
      },
      {
        "service": "Supply Chain Management assessment",
        "price": "From \u00a39,950"
      },
      {
        "service": "Commerce (retail) implementation",
        "price": "From \u00a349,500"
      },
      {
        "service": "Customer Voice surveys set-up",
        "price": "\u00a32,950"
      }
    ]
  },
  {
    "id": "msp-finops",
    "part": "msp",
    "name": "FinOps",
    "categoryTag": "CLOUD ARCHITECTURE & FINOPS",
    "heading": "FinOps: Cut cloud waste, typically 20–40%",
    "intro": <>{"One-off review, continuous "}<Link href="/finops-managed-services" className="contextual-internal-link">{"FinOps"}</Link>{", or gain share with no fixed fee. Based on Devopstrio "}<Link href="/finops-managed-services" className="contextual-internal-link">{"FinOps"}</Link>{" assessments, 2025–2026. Savings vary by estate."}</>,
    "plans": [
      {
        "name": "FinOps Review",
        "isPopular": false,
        "price": "\u00a32950",
        "billingUnit": "one-off",
        "fromPrefix": false,
        "description": "A two-week waste and rightsizing audit with a prioritised savings plan.",
        "features": [
          "Idle and oversized resource audit",
          "Reservation and savings plan analysis",
          "Quick wins applied with your approval",
          "Savings report with \u00a3 estimates",
          <>{"Fee credited if you join "}<Link href="/finops-managed-services" className="contextual-internal-link">{"FinOps"}</Link>{" Managed"}</>
        ]
      },
      {
        "name": "FinOps Managed",
        "isPopular": true,
        "price": "3%",
        "billingUnit": "of monthly cloud spend",
        "fromPrefix": false,
        "description": "Continuous cost optimisation, reporting and anomaly alerts.",
        "features": [
          "Continuous rightsizing",
          "Reservations and savings plans managed",
          "Tagging, showback and budgets",
          "Cost anomaly alerts",
          "Monthly FinOps report"
        ],
        "badge": "MOST POPULAR",
        "minimum": "Minimum \u00a3950 / month",
        "leadFeature": "Everything in the Review, plus:"
      },
      {
        "name": "Gain Share",
        "isPopular": false,
        "price": "25%",
        "billingUnit": "of verified savings",
        "fromPrefix": false,
        "description": "No fixed fee. You pay only from the savings we prove.",
        "features": [
          "No savings, no fee",
          "Savings verified against your baseline",
          "Full FinOps Managed service included",
          "Quarterly savings statement"
        ],
        "minimum": "For 12 months \u00b7 cloud spend over \u00a320k / month"
      }
    ],
    "addOns": []
  },
  {
    "id": "msp-backup",
    "part": "msp",
    "name": "Backup & DR",
    "categoryTag": "SECURITY, SOC & COMPLIANCE",
    "heading": "Backup & DR: Backup, recovery and DR as a service",
    "intro": "SaaS and server backup with immutable copies, and cloud failover with a 4-hour RTO.",
    "plans": [
      {
        "name": "SaaS Backup",
        "isPopular": false,
        "price": "\u00a33",
        "billingUnit": "per user / month",
        "fromPrefix": false,
        "description": <><Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft 365"}</Link>{" or Google Workspace backup with unlimited retention."}</>,
        "features": [
          <>{"Mail, OneDrive, "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"SharePoint"}</Link>{" and Teams"}</>,
          "Unlimited retention",
          "Self-service and engineer restores",
          "Daily backup reports"
        ]
      },
      {
        "name": "Server & VM Backup",
        "isPopular": true,
        "price": "\u00a325",
        "billingUnit": "per server / month",
        "fromPrefix": false,
        "description": "Image-level backup for servers and cloud VMs with immutable copies.",
        "features": [
          "Veeam or Acronis, fully managed",
          "Immutable off-site copy",
          "Daily monitoring and failed-job fixes",
          "Quarterly test restores"
        ],
        "badge": "MOST POPULAR"
      },
      {
        "name": "DR as a Service",
        "isPopular": false,
        "price": "\u00a365",
        "billingUnit": "per protected VM / month",
        "fromPrefix": true,
        "description": "Fail over to the cloud and keep trading when your site goes down.",
        "features": [
          "4-hour recovery time objective",
          "Documented DR runbooks",
          "Full failover tests twice a year",
          "Board-ready DR test report"
        ],
        "leadFeature": "Everything in Server & VM Backup, plus:"
      }
    ],
    "addOns": [
      {
        "service": "Additional backup storage",
        "price": "\u00a340 per TB / month"
      },
      {
        "service": "Azure Backup and Site Recovery assessment (2 hours)",
        "price": "Free"
      },
      {
        "service": "Third-party Microsoft 365 backup (e.g. AvePoint) proof of concept",
        "price": "\u00a31,950"
      },
      {
        "service": "Disaster recovery to Azure proof of concept (1 week)",
        "price": "\u00a32,950"
      }
    ]
  },
  {
    "id": "msp-aiops",
    "part": "msp",
    "name": "Managed AI Ops",
    "categoryTag": "DEVOPS, SRE & AI PLATFORM",
    "heading": "Managed AI Ops: Run AI in production",
    "intro": "Monitoring, evaluation and incident response for models and AI apps.",
    "plans": [
      {
        "name": "AI Ops Essentials",
        "isPopular": false,
        "price": "\u00a32950",
        "billingUnit": "per month",
        "fromPrefix": false,
        "description": "Upkeep for teams running their first AI apps in production.",
        "features": [
          "Up to 3 models or AI apps",
          "Drift and hallucination alerts",
          "Monthly evaluation and tuning",
          "Engineer support, business hours"
        ]
      },
      {
        "name": "AI Ops Pro",
        "isPopular": true,
        "price": "\u00a36950",
        "billingUnit": "per month",
        "fromPrefix": false,
        "description": "Round-the-clock operations for business-critical AI.",
        "features": [
          "Up to 10 models or AI apps",
          "24/7 telemetry and incident response",
          "Scheduled retraining",
          "Prompt template governance",
          "GPU and LLM cost optimisation"
        ],
        "badge": "MOST POPULAR",
        "leadFeature": "Everything in Essentials, plus:"
      },
      {
        "name": "AI Ops Enterprise",
        "isPopular": false,
        "price": "\u00a314950",
        "billingUnit": "per month",
        "fromPrefix": true,
        "description": "Dedicated reliability engineering for large and regulated AI estates.",
        "features": [
          "Unlimited models and AI apps",
          "Self-hosted LLM and GPU cluster ops",
          "Continuous compliance monitoring",
          "Dedicated tier-3 AI reliability engineer"
        ],
        "leadFeature": "Everything in AI Ops Pro, plus:"
      }
    ],
    "addOns": []
  },
  {
    "id": "msp-consulting",
    "part": "msp",
    "name": "Consulting",
    "categoryTag": "BUSINESS APPLICATIONS & ADVISORY",
    "heading": "Consulting: Assessments, compliance and vCIO",
    "intro": <><Link href="/cyber-essentials-certification-managed-services" className="contextual-internal-link">{"Cyber Essentials"}</Link>{", "}<Link href="/it-strategy-consulting-managed-services" className="contextual-internal-link">{"vCIO"}</Link>{" advisory and audits."}</>,
    "plans": [
      {
        "name": "IT & Cloud Assessment",
        "isPopular": false,
        "price": "\u00a30",
        "billingUnit": "no obligation",
        "fromPrefix": false,
        "description": "Senior architects review your IT, cloud, security and costs, and send an executive report.",
        "features": [
          "Vulnerability and risk audit",
          <><Link href="/finops-managed-services" className="contextual-internal-link">{"FinOps"}</Link>{" "}<Link href="/cloud-cost-optimization-managed-services" className="contextual-internal-link">{"cloud cost review"}</Link></>,
          <><Link href="/draas-managed-services" className="contextual-internal-link">{"Disaster recovery"}</Link>{" readiness check"}</>,
          "Executive report and fixed quote",
          "NDA covered"
        ]
      },
      {
        "name": "Cyber Essentials",
        "isPopular": true,
        "price": "\u00a31495",
        "billingUnit": "fixed fee",
        "fromPrefix": true,
        "description": "We get you ready, fix the gaps and handle the submission.",
        "features": [
          "Readiness assessment",
          "Remediation support",
          "Question set completed with you",
          "Certification body fee at cost",
          <><Link href="/cyber-essentials-certification-managed-services" className="contextual-internal-link">{"Cyber Essentials Plus"}</Link>{" from £3,450"}</>
        ],
        "badge": "MOST POPULAR"
      },
      {
        "name": "vCIO Advisory",
        "isPopular": false,
        "price": "\u00a3995",
        "billingUnit": "per month",
        "fromPrefix": true,
        "description": "A part-time technology leader for strategy, budgets and board reporting.",
        "features": [
          "2 days a month with a senior advisor",
          <><Link href="/it-strategy-consulting-managed-services" className="contextual-internal-link">{"IT strategy"}</Link>{" and budget planning"}</>,
          "Vendor and contract reviews",
          "Board and audit reporting"
        ]
      }
    ],
    "addOns": [
      {
        "service": "In-depth on-site audit with remediation roadmap",
        "price": "From \u00a32,950"
      },
      {
        "service": "Gap audit (ISO 27001 / NHS DSPT)",
        "price": "From \u00a34,500"
      },
      {
        "service": "Managed AI operations and strategy workshop",
        "price": "From \u00a34,950"
      },
      {
        "service": "Cloud migration",
        "price": "Fixed quote after assessment"
      }
    ]
  }
];

export const AI_CATEGORIES: PricingCategory[] = [
  {
    "id": "ai-strategy",
    "part": "ai",
    "name": "Strategy & Readiness",
    "categoryTag": "AI STRATEGY & RESPONSIBLE AI",
    "heading": "Strategy & Readiness: Know where AI pays off before you spend on it",
    "intro": "Fixed-price advisory that maps your data and AI maturity, ranks use cases by return, and puts governance in place from day one.",
    "plans": [
      {
        "name": "AI Readiness Assessment",
        "isPopular": false,
        "price": "£4,950",
        "billingUnit": "fixed fee",
        "fromPrefix": false,
        "description": "A two-week review of your data, platforms, skills and risk, with a ranked shortlist of use cases.",
        "features": [
          "Data and AI maturity scorecard",
          "Top 5 use cases with ROI estimates",
          "Security and compliance gap check",
          "Board-ready summary",
          "Fee credited against a pilot"
        ]
      },
      {
        "name": "AI Strategy & Roadmap",
        "badge": "MOST POPULAR",
        "isPopular": true,
        "price": "£12,500",
        "billingUnit": "fixed fee",
        "fromPrefix": false,
        "description": "A four-week programme to build a costed 12-month AI roadmap your board can approve.",
        "features": [
          "Executive and team workshops",
          "Target architecture (cloud, data, models)",
          "Build vs buy vs partner decisions",
          "Costed 12-month delivery roadmap",
          "GPU and LLM cost model"
        ],
        "leadFeature": "Everything in the Assessment, plus:"
      },
      {
        "name": "Responsible AI & Governance",
        "isPopular": false,
        "price": "£8,950",
        "billingUnit": "fixed fee",
        "fromPrefix": true,
        "description": "Policies, controls and evidence so you can scale AI safely in regulated sectors.",
        "features": [
          "AI policy and acceptable use",
          "Model risk and explainability framework",
          "EU AI Act and UK GDPR alignment",
          "Human-in-the-loop and audit trail design",
          "Compliance evidence pack"
        ]
      }
    ],
    "addOns": [
      {
        "service": "Executive GenAI briefing (half day)",
        "price": "£1,950"
      },
      {
        "service": "Use-case discovery workshop (1 day)",
        "price": "£2,950"
      },
      {
        "service": "Team AI upskilling bootcamp (up to 15 people, 2 days)",
        "price": "£5,950"
      },
      {
        "service": "AI Innovation Lab sprint (2-week prototype)",
        "price": "£9,950"
      },
      {
        "service": "Innovation programme (ongoing R&D and demos)",
        "price": "From £4,950 per month"
      }
    ],
    "note": "Fixed fees exclude VAT and travel outside the M25."
  },
  {
    "id": "ai-build",
    "part": "ai",
    "name": "Pilots & Builds",
    "categoryTag": "END-TO-END AI DELIVERY",
    "heading": "Pilots & Builds: From prototype to production, at a fixed price",
    "intro": "Generative AI, machine learning, computer vision and NLP solutions, scoped and priced up front. Production-ready pilots usually take 6 to 10 weeks.",
    "plans": [
      {
        "name": "Proof of Concept",
        "isPopular": false,
        "price": "£14,950",
        "billingUnit": "fixed · 4 weeks",
        "fromPrefix": false,
        "description": "Prove one use case works on your real data before you commit to a build.",
        "features": [
          "One use case, one data source",
          "Working prototype on your cloud",
          "Accuracy and cost benchmarks",
          "Go / no-go report with build estimate"
        ]
      },
      {
        "name": "Production Pilot",
        "badge": "MOST POPULAR",
        "isPopular": true,
        "price": "£39,500",
        "billingUnit": "fixed · 6–10 weeks",
        "fromPrefix": true,
        "description": "A secure, monitored AI solution live with real users in one team or site.",
        "features": [
          "Integration with up to 3 systems",
          "Security, guardrails and evaluation suite",
          "MLOps / LLMOps pipeline",
          "User training and adoption plan",
          "30 days of hypercare"
        ],
        "leadFeature": "Everything in Proof of Concept, plus:"
      },
      {
        "name": "Enterprise Rollout",
        "isPopular": false,
        "price": "£95,000",
        "billingUnit": "fixed or phased",
        "fromPrefix": true,
        "description": "Scale a proven solution across the organisation with full governance.",
        "features": [
          "Multi-team, multi-region rollout",
          "Sovereign or self-hosted LLM options",
          "SSO, RBAC and full audit lineage",
          "Change management and handover"
        ],
        "leadFeature": "Everything in Production Pilot, plus:"
      }
    ],
    "addOns": [
      {
        "service": "Computer vision / edge inspection pilot",
        "price": "From £49,500"
      },
      {
        "service": "Predictive analytics and forecasting model",
        "price": "From £29,500"
      },
      {
        "service": "Data lakehouse foundation for AI",
        "price": "From £34,500"
      },
      {
        "service": "Legacy modernisation with TRIO Forge",
        "price": "Quoted per application"
      }
    ],
    "note": "Fixed prices exclude VAT and LLM, GPU and cloud consumption, which are billed at cost."
  },
  {
    "id": "ai-solutions",
    "part": "ai",
    "name": "AI Solutions",
    "categoryTag": "AI SOLUTIONS BY TEAM AND INDUSTRY",
    "heading": "AI Solutions: Proven AI solutions for the problems every enterprise has",
    "intro": "Solutions built from our reusable assets and proven methods, delivered at a fixed price and running in production within weeks.",
    "plans": [
      {
        "name": "AI Search & Knowledge",
        "badge": "MOST POPULAR",
        "isPopular": true,
        "price": "£29,500",
        "billingUnit": "fixed",
        "fromPrefix": true,
        "description": "One secure, permission-aware search across SharePoint, Confluence, Jira, drives and more.",
        "features": [
          "Retrieval-augmented generation (RAG)",
          "Citation-backed answers",
          "Respects existing permissions",
          "Up to 5 data sources",
          "Usage and accuracy dashboard"
        ]
      },
      {
        "name": "Intelligent Document Processing",
        "isPopular": false,
        "price": "£24,500",
        "billingUnit": "fixed",
        "fromPrefix": true,
        "description": "Read, extract and check contracts, invoices, forms and records automatically.",
        "features": [
          "PDFs, scans and handwriting",
          "Up to 5 document types",
          "Rules-based validation",
          "Human review queue",
          "ERP or workflow hand-off"
        ]
      },
      {
        "name": "Intelligent Automation",
        "isPopular": false,
        "price": "£19,500",
        "billingUnit": "fixed",
        "fromPrefix": true,
        "description": "Automate a multi-step business process end to end, with AI where judgement is needed.",
        "features": [
          "Process discovery and mapping",
          "Up to 3 system integrations",
          "AI decisions with approval steps",
          "Exception handling",
          "Savings report after 90 days"
        ]
      }
    ],
    "addOns": [
      {
        "service": "Customer support and contact centre AI",
        "price": "From £39,500"
      },
      {
        "service": "Sales intelligence and marketing AI",
        "price": "From £19,500"
      },
      {
        "service": "Finance AI (close, reconciliation, forecasting)",
        "price": "From £29,500"
      },
      {
        "service": "IT operations AI and DevOps AI",
        "price": "From £29,500"
      },
      {
        "service": "Cybersecurity AI",
        "price": "From £34,500"
      },
      {
        "service": "HR AI",
        "price": "From £19,500"
      },
      {
        "service": "Industry solutions (healthcare, banking, legal, manufacturing, retail, education, government)",
        "price": "From £49,500"
      },
      {
        "service": "Custom AI solutions",
        "price": "Fixed quote after discovery"
      }
    ],
    "note": "Fixed prices exclude VAT and LLM, GPU and cloud consumption. Add Managed AI to keep solutions tuned after go-live."
  },
  {
    "id": "ai-catalogue",
    "part": "ai",
    "name": "Agent Catalogue",
    "categoryTag": "READY-TO-DEPLOY AI AGENTS",
    "heading": "Agent Catalogue: Pick an agent from our catalogue, tuned to your business",
    "intro": "Pre-built agents from our accelerator library, configured on your data, systems and policies. Faster and cheaper than a build from scratch, with the same guardrails and audit trail.",
    "plans": [
      {
        "name": "Productivity Agents",
        "isPopular": false,
        "price": "£9,950",
        "billingUnit": "set-up",
        "fromPrefix": true,
        "minimum": "Then £650 / month per agent",
        "description": "Agents that save every employee time, every day.",
        "features": [
          "Knowledge agent",
          "Research agent",
          "Document agent",
          "Meeting agent",
          "Email agent",
          "Workflow agent"
        ]
      },
      {
        "name": "Business Agents",
        "badge": "MOST POPULAR",
        "isPopular": true,
        "price": "£14,950",
        "billingUnit": "set-up",
        "fromPrefix": true,
        "minimum": "Then £950 / month per agent",
        "description": "Agents that take work off your business teams.",
        "features": [
          "HR and sales agents",
          "Marketing agent",
          "Customer support agent",
          "Finance and procurement agents",
          "Legal agent",
          "Executive assistant agent"
        ]
      },
      {
        "name": "Engineering & IT Agents",
        "isPopular": false,
        "price": "£19,950",
        "billingUnit": "set-up",
        "fromPrefix": true,
        "minimum": "Then £1,250 / month per agent",
        "description": "Agents that run alongside your engineering and operations teams.",
        "features": [
          "DevOps agent",
          "QA and testing agent",
          "Software engineering agent",
          "Cloud operations agent",
          "Security operations agent",
          "Database agent"
        ]
      }
    ],
    "addOns": [
      {
        "service": "Industry agents (healthcare, banking, legal and more)",
        "price": "From £29,500 set-up"
      },
      {
        "service": "Bundle of 3 catalogue agents",
        "price": "15% off set-up and monthly fees"
      },
      {
        "service": "Custom agent built from scratch",
        "price": "See Agents & Automation"
      },
      {
        "service": "Agent platform for your own teams",
        "price": "From £120,000"
      }
    ],
    "note": "Monthly fees cover hosting, monitoring, tuning and support. LLM usage billed at cost. Prices exclude VAT."
  },
  {
    "id": "ai-agents",
    "part": "ai",
    "name": "Agents & Automation",
    "categoryTag": "AUTONOMOUS AGENTS & WORKFLOW AUTOMATION",
    "heading": "Agents & Automation: AI agents that do the work, with humans in control",
    "intro": "Rule-aware agents that read documents, take actions across your systems and escalate high-impact decisions for sign-off. One build fee, then a monthly run fee.",
    "plans": [
      {
        "name": "Single Agent",
        "isPopular": false,
        "price": "£24,950",
        "billingUnit": "build",
        "fromPrefix": false,
        "minimum": "Then £1,450 / month to run and improve",
        "description": "One agent automating one workflow, such as triage, document review or IT requests.",
        "features": [
          "One workflow, up to 3 system integrations",
          "Policy guardrails and approvals",
          "Full audit trail for every action",
          "Monthly accuracy and value report"
        ]
      },
      {
        "name": "Agent Suite",
        "badge": "MOST POPULAR",
        "isPopular": true,
        "price": "£59,500",
        "billingUnit": "build",
        "fromPrefix": false,
        "minimum": "Then £3,950 / month to run and improve",
        "description": "Up to three coordinated agents across a business process from start to finish.",
        "features": [
          "Up to 3 agents working together",
          "Up to 8 system integrations",
          "Human-in-the-loop console",
          "Anomaly and drift monitoring",
          "Quarterly optimisation sprint"
        ],
        "leadFeature": "Everything in Single Agent, plus:"
      },
      {
        "name": "Agent Platform",
        "isPopular": false,
        "price": "£120,000",
        "billingUnit": "build",
        "fromPrefix": true,
        "minimum": "Run fee quoted on scope",
        "description": "An enterprise agent platform your teams can build on safely.",
        "features": [
          "Central control layer for all AI",
          "Reusable agent and tool catalogue",
          "Sovereign deployment on your cloud",
          "Enterprise SSO, RBAC and SIEM feeds"
        ],
        "leadFeature": "Everything in Agent Suite, plus:"
      }
    ],
    "addOns": [
      {
        "service": "Additional integration (ERP, CRM, ITSM, EHR)",
        "price": "From £2,950 each (see Integrations)"
      },
      {
        "service": "Additional workflow on an existing agent",
        "price": "From £7,950"
      },
      {
        "service": "Voice or chat channel (Teams, Slack, web, phone)",
        "price": "£2,950 per channel"
      }
    ],
    "note": "Prices exclude VAT and LLM consumption, which is billed at cost."
  },
  {
    "id": "ai-integrations",
    "part": "ai",
    "name": "Integrations",
    "categoryTag": "AI INTEGRATION SERVICES",
    "heading": "Integrations: Connect AI to the systems you already run",
    "intro": "Secure, tested connectors between your AI and your productivity tools, CRM, ERP, databases, identity and DevOps platforms.",
    "plans": [
      {
        "name": "Standard Connector",
        "isPopular": true,
        "price": "£2,950",
        "billingUnit": "per connector",
        "fromPrefix": false,
        "description": "Pre-built connectors for popular cloud tools.",
        "features": [
          "Microsoft 365, Google Workspace, Slack, Teams",
          "Salesforce and HubSpot",
          "SharePoint, OneDrive, Google Drive, S3",
          "GitHub, GitLab, Jira and Confluence",
          "Tested and documented"
        ]
      },
      {
        "name": "Enterprise Connector",
        "badge": "MOST POPULAR",
        "isPopular": true,
        "price": "£9,950",
        "billingUnit": "per system",
        "fromPrefix": true,
        "description": "Deep, secure integration with core enterprise systems.",
        "features": [
          "SAP, Oracle, Workday, ServiceNow, Infor",
          "EHR and clinical systems",
          "Read and write with approval rules",
          "SSO and fine-grained access",
          "Full audit logging"
        ]
      },
      {
        "name": "AI Integration Hub",
        "isPopular": false,
        "price": "£24,950",
        "billingUnit": "fixed",
        "fromPrefix": true,
        "description": "One governed layer connecting all your AI to all your data.",
        "features": [
          "Up to 8 connectors included",
          "Vector database set-up",
          "Identity and authentication (Entra ID, Okta)",
          "Multiple LLM providers behind one gateway",
          "Cost and usage tracking"
        ]
      }
    ],
    "addOns": [
      {
        "service": "Custom API integration",
        "price": "From £4,950"
      },
      {
        "service": "Business intelligence connector (Power BI, Tableau, Looker)",
        "price": "£2,950"
      },
      {
        "service": "Connector maintenance",
        "price": "£150 per connector / month"
      }
    ],
    "note": "Prices exclude VAT and third-party licence fees."
  },
  {
    "id": "ai-managed",
    "part": "ai",
    "name": "Managed AI",
    "categoryTag": "MANAGED AI · MLOPS & LLMOPS",
    "heading": "Managed AI: Keep every model accurate, secure and online",
    "intro": "Full-lifecycle MLOps and LLMOps: 24/7 telemetry, drift detection and retraining, prompt governance, security patching and tier-3 reliability engineering.",
    "plans": [
      {
        "name": "AI Ops Essentials",
        "isPopular": false,
        "price": "£2,950",
        "billingUnit": "per month",
        "fromPrefix": false,
        "description": "Monitoring and upkeep for teams running their first AI apps in production.",
        "features": [
          "Up to 3 models or AI apps",
          "Telemetry, drift and hallucination alerts",
          "Monthly evaluation and tuning",
          "Security patching",
          "Engineer support, business hours"
        ]
      },
      {
        "name": "AI Ops Pro",
        "badge": "MOST POPULAR",
        "isPopular": true,
        "price": "£6,950",
        "billingUnit": "per month",
        "fromPrefix": false,
        "description": "Round-the-clock operations for business-critical AI.",
        "features": [
          "Up to 10 models or AI apps",
          "24/7 telemetry and incident response",
          "Scheduled retraining and evaluation",
          "Prompt template governance",
          "GPU and LLM cost optimisation",
          "99.9% availability SLA"
        ],
        "leadFeature": "Everything in Essentials, plus:"
      },
      {
        "name": "AI Ops Enterprise",
        "isPopular": false,
        "price": "£14,950",
        "billingUnit": "per month",
        "fromPrefix": true,
        "description": "Dedicated reliability engineering for large and regulated AI estates.",
        "features": [
          "Unlimited models and AI apps",
          "Self-hosted LLM and GPU cluster ops",
          "Continuous SOC 2, ISO 27001, GDPR monitoring",
          "Dedicated tier-3 AI reliability engineer",
          "Hybrid on-premises and cloud"
        ],
        "leadFeature": "Everything in AI Ops Pro, plus:"
      }
    ],
    "addOns": [
      {
        "service": "Additional model or AI app",
        "price": "£450 per month"
      },
      {
        "service": "Compliance managed service (SOC 2 / ISO 27001 / GDPR)",
        "price": "From £2,450 per month"
      },
      {
        "service": "Data pipeline management",
        "price": "From £1,950 per month"
      }
    ],
    "note": "12-month term. Prices exclude VAT and GPU, LLM and cloud consumption."
  },
  {
    "id": "ai-team",
    "part": "ai",
    "name": "AI Engineering Teams",
    "categoryTag": "GLOBAL DELIVERY CENTRES",
    "heading": "AI Engineering Teams: Elite AI and DevOps engineers, by the day or by the team",
    "intro": "Add AI capacity to your own teams. Engineers from our London, US and India delivery centres, with principal oversight on every engagement.",
    "plans": [
      {
        "name": "Day rates",
        "isPopular": false,
        "price": "£750",
        "billingUnit": "per day",
        "fromPrefix": true,
        "description": "Flexible access to specialists for short or part-time work.",
        "features": [
          "AI / ML engineer: £750 per day",
          "Senior LLM / MLOps engineer: £950 per day",
          "Principal AI architect: £1,250 per day",
          "Data engineer: £700 per day",
          "Minimum 5 days"
        ]
      },
      {
        "name": "AI Pod",
        "badge": "MOST POPULAR",
        "isPopular": true,
        "price": "£34,950",
        "billingUnit": "per month",
        "fromPrefix": false,
        "description": "A ready-made cross-functional team, working inside your sprints.",
        "features": [
          "1 principal architect (part-time)",
          "2 senior AI / ML engineers",
          "1 data or MLOps engineer",
          "Delivery lead and weekly reporting",
          "Knowledge transfer built in"
        ]
      },
      {
        "name": "Dedicated Centre",
        "isPopular": false,
        "price": "Custom",
        "billingUnit": "",
        "fromPrefix": false,
        "description": "A scaled, follow-the-sun AI team for enterprise programmes.",
        "features": [
          "5+ engineers across time zones",
          "Blended UK and offshore rates",
          "24/7 coverage",
          "Upskilling programme for your staff"
        ]
      }
    ],
    "note": "Prices exclude VAT. 7% off with a 12-month commitment."
  },
  {
    "id": "ai-products",
    "part": "ai",
    "name": "AI Products",
    "categoryTag": "READY-MADE AI PRODUCTS",
    "heading": "AI Products: Production AI you can switch on this month",
    "intro": "Devopstrio products, hosted securely in the UK or deployed in your own cloud. Volume and enterprise pricing on request.",
    "plans": [
      {
        "name": "Assistant AI",
        "isPopular": false,
        "price": "£19",
        "billingUnit": "per user / month",
        "fromPrefix": false,
        "minimum": "Minimum 25 users",
        "description": "A secure enterprise assistant trained on your own documents and systems.",
        "features": [
          "Answers grounded in your data",
          "Microsoft 365, Google and SharePoint connectors",
          "No training on your data",
          "Admin controls and usage reports"
        ]
      },
      {
        "name": "Document AI",
        "badge": "MOST POPULAR",
        "isPopular": true,
        "price": "£0.08",
        "billingUnit": "per page",
        "fromPrefix": false,
        "minimum": "From £499 / month (includes 6,000 pages)",
        "description": "Turn contracts, invoices, records and scans into structured, checked data.",
        "features": [
          "PDFs, scans and handwriting",
          "Custom extraction templates",
          "Validation against your rules",
          "API and workflow integrations"
        ]
      },
      {
        "name": "DevOps Copilot",
        "isPopular": false,
        "price": "£29",
        "billingUnit": "per developer / month",
        "fromPrefix": false,
        "minimum": "Minimum 10 developers",
        "description": "AI for pipelines, incidents and infrastructure, built by DevOps engineers.",
        "features": [
          "Pipeline and IaC generation",
          "Incident root-cause analysis",
          "Pull request reviews",
          "Works with GitHub, GitLab and Azure DevOps"
        ]
      }
    ],
    "addOns": [
      {
        "service": "AI Studio: build and test your own AI apps",
        "price": "£499 per workspace / month"
      },
      {
        "service": "AI Hire: AI-assisted recruitment",
        "price": "£299 per month (up to 10 open roles)"
      },
      {
        "service": "HumanEx AI: employee experience and HR AI",
        "price": "£6 per employee / month"
      },
      {
        "service": "Esigniva: e-signatures and contract workflows",
        "price": "£12 per user / month"
      },
      {
        "service": "Brio AI: enterprise knowledge and executive analytics",
        "price": "£24 per user / month (min 50 users)"
      },
      {
        "service": "Knowledge AI: company knowledge assistant",
        "price": "£15 per user / month"
      },
      {
        "service": "MailTab: email triage and drafting copilot",
        "price": "£9 per user / month"
      },
      {
        "service": "Workflow AI: no-code AI workflows",
        "price": "£399 per month (up to 25 workflows)"
      },
      {
        "service": "Sales AI: lead scoring and pipeline insights",
        "price": "£39 per user / month"
      },
      {
        "service": "Marketing AI: content and campaign assistant",
        "price": "£299 per month"
      },
      {
        "service": "Support AI: customer service automation",
        "price": "£0.40 per resolved chat (min £399 / month)"
      },
      {
        "service": "Finance AI: invoice, spend and forecasting automation",
        "price": "£499 per month"
      },
      {
        "service": "SafeSign AI: AI contract review for Esigniva",
        "price": "+£8 per user / month"
      },
      {
        "service": "Private deployment in your own cloud",
        "price": "From £1,950 per month"
      }
    ],
    "note": "Annual subscriptions. Prices exclude VAT."
  }
];

export const ALL_PRICING_CATEGORIES: PricingCategory[] = [
  ...MSP_CATEGORIES,
  ...AI_CATEGORIES,
];

export const SEAT_BAND_DATA = [
  { users: "1–24", discount: "Standard list price", note: "Core baseline pricing" },
  { users: "25–149", discount: "8% flat discount", note: "Applied automatically across all per-user services" },
  { users: "150–499", discount: "15% flat discount", note: "Applied automatically across all per-user services" },
  { users: "500+", discount: "Custom Enterprise Agreement", note: "Custom discounted rate card + dedicated TAM" },
];

export interface MarketComparisonRow {
  criterion: string;
  /** Short context line under the criterion. */
  detail: string;
  devopstrio: string;
  /** Optional qualifier shown under the Devopstrio value. */
  devopstrioNote?: string;
  localFirm: string;
  nationalMsp: string;
}

export const MARKET_COMPARISON_DATA: MarketComparisonRow[] = [
  {
    criterion: "Prices published",
    detail: "Visible before you speak to sales",
    devopstrio: "Every service, every tier",
    localFirm: "Often, for basic support",
    nationalMsp: "Usually quote only",
  },
  {
    criterion: "Mid-tier support",
    detail: "Per user, per month",
    devopstrio: "£35",
    devopstrioNote: "Unlimited remote support",
    localFirm: "£35–£50",
    nationalMsp: "£50–£70",
  },
  {
    criterion: "24/7 SOC and MDR",
    detail: "Threat detection and response",
    devopstrio: "24/7 follow-the-sun",
    devopstrioNote: "UK, US and India",
    localFirm: "Rarely offered",
    nationalMsp: "Often an add-on, +£15–£30/user",
  },
  {
    criterion: "Critical incident response",
    detail: "P1 response target",
    devopstrio: "< 15 min",
    devopstrioNote: "Complete tiers · 30 min Business · 1 hr Essentials",
    localFirm: "Rarely published",
    nationalMsp: "Varies by tier",
  },
  {
    criterion: "Cover hours",
    detail: "When engineers are available",
    devopstrio: "24/7 follow-the-sun",
    devopstrioNote: "UK, US and India",
    localFirm: "Usually business hours",
    nationalMsp: "24/7 on premium tiers",
  },
  {
    criterion: "Cloud, DevOps and FinOps",
    detail: "Beyond desktop support",
    devopstrio: "Same team, published prices",
    localFirm: "Not offered",
    nationalMsp: "Sometimes, quoted separately",
  },
  {
    criterion: "Ownership and lock-in",
    detail: "Admin access and infrastructure code",
    devopstrio: "You own everything",
    devopstrioNote: "Admin access and all IaC",
    localFirm: "Varies",
    nationalMsp: "Varies",
  },
];

export const SLA_TIERS_DATA = [
  {
    "tier": "P1 \u00b7 CRITICAL",
    "sla": "< 15 min*",
    "description": "Critical outage: < 15 min on Complete & Complete + SOC; 30 min on Business; 1 hour on Essentials. Senior engineer engaged immediately."
  },
  {
    "tier": "P2 \u00b7 HIGH",
    "sla": "1 hour",
    "description": "Major function degraded or a team blocked."
  },
  {
    "tier": "P3 \u00b7 NORMAL",
    "sla": "4 hours",
    "description": "A single user or non-urgent fault."
  },
  {
    "tier": "P4 \u00b7 REQUEST",
    "sla": "Next day",
    "description": "Changes, new starters and how-to questions."
  }
];

export const ENGAGEMENT_MODELS_DATA = [
  {
    "title": "Per-User Support",
    "tagline": "Modern workplace & security",
    "description": "Unlimited remote IT support, device lifecycle, patching and 24/7 SOC detection, priced per user.",
    "terms": "12-month term \u00b7 Rolling monthly +12% \u00b7 No ticket fees"
  },
  {
    "title": "% of Cloud Spend",
    "tagline": "Managed cloud & FinOps",
    "description": "Azure, AWS and GCP operations with FinOps governance and a financially backed 99.99% SLA on Cloud Pro multi-zone.",
    "terms": "% of spend \u00b7£750/month minimum \u00b7 Continuous rightsizing"
  },
  {
    "title": "Fixed-Price Outcomes",
    "tagline": "Migrations & landing zones",
    "description": "Discovery, landing zones and server or application migrations, delivered to a fixed scope and timeline.",
    "terms": "Fixed quote in 48 hours \u00b7 Milestone sign-off \u00b7 2 weeks hypercare"
  },
  {
    "title": "Retainers & Day Rates",
    "tagline": "Platform & vCIO leadership",
    "description": "Senior DevOps engineers, Kubernetes specialists, DBAs and vCIO advisors embedded directly in your team.",
    "terms": "Monthly engineer days \u00b7 Senior oversight \u00b7 No vendor lock-in"
  }
];

export interface PricingFaqItem {
  question: string;
  answer: ReactNode;
  tags?: string[];
}

export const PRICING_FAQS: PricingFaqItem[] = [
  {
    question: "Can I buy just one service?",
    answer: "Yes. Every service line can be bought on its own. Combine two or more and you get 10% off the lower monthly fee.",
    tags: ["Modular Procurement", "10% Multi-Service Discount", "No Bundling Required"],
  },
  {
    question: "We already have an IT team. Can you work alongside them?",
    answer: <>{"Yes. Co-managed plans give your team our tools, overflow "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"helpdesk"}</Link>{", Tier 3 escalation and 24/7 cover, from £12 per user per month."}</>,
    tags: ["Co-Managed Model", "Tier 3 Escalation Desk", "Team Augmentation"],
  },
  {
    question: "How is managed cloud priced?",
    answer: <>{"As a percentage of your monthly cloud bill, with published minimum monthly fees (£750/month on Essentials, £1,950/month on Pro). As your estate grows or shrinks, the fee follows it. "}<Link href="/finops-managed-services" className="contextual-internal-link">{"FinOps"}</Link>{" work usually pays for the management fee."}</>,
    tags: ["Elastic % of Spend", "FinOps Included", "Cloud Cost Optimization"],
  },
  {
    question: "What counts as a user?",
    answer: "One member of staff with their own login. Each user covers up to 2 devices. Extra devices are £8 each per month.",
    tags: ["Up to 2 Devices/User", "Clear Seat Definition", "Modular Expansion"],
  },
  {
    question: "Are there call-out or ticket fees?",
    answer: "No ticket fees on any plan. On-site visits are included in Complete plans (1 scheduled proactive visit a month); otherwise at our published day rate of £650/day (£350 half day; emergency on-site £195/hr, 2-hr min, 4-hr arrival; out-of-hours £95/hr).",
    tags: ["Zero Ticket Fees", "Unlimited Support", "Included On-Site Available"],
  },
  {
    question: "Will we be locked in?",
    answer: "No. Your infrastructure is managed as code in your own repositories, and you keep root ownership of every account. If you leave, we hand everything over.",
    tags: ["Zero Vendor Lock-in", "100% Client Sovereignty", "Root Ownership"],
  },
  {
    question: "Do you work with regulated sectors?",
    answer: <>{"Yes, including banking, "}<Link href="/industries/healthcare" className="contextual-internal-link">{"healthcare"}</Link>{" and the "}<Link href="/industries/public-sector" className="contextual-internal-link">{"public sector"}</Link>{". We are "}<Link href="/cyber-essentials-certification-managed-services" className="contextual-internal-link">{"Cyber Essentials"}</Link>{" certified, ISO 27001 aligned, and support NHS DSPT readiness."}</>,
    tags: ["ISO 27001 Aligned", "Cyber Essentials Certified", "NHS DSPT Ready"],
  },
  {
    question: "What are your standard contract terms and notice periods?",
    answer: "Standard agreements run for 12 months with annual reviews. Rolling monthly terms are available on all workplace and cloud plans for a +12% flex premium with 30 days' notice. 36-month commitments benefit from an additional 5% fixed term discount.",
    tags: ["12-Month Standard", "Rolling Monthly +12%", "36-Month 5% Discount"],
  },
  {
    question: "How does onboarding work and are there setup fees?",
    answer: "Onboarding is £15 per user for workplace plans, but this fee is 100% waived on all 12-month agreements. Cloud and infrastructure onboarding is scoped and fixed up front following your initial free technical assessment.",
    tags: ["Setup Fee Waived", "7–14 Day Transition", "Free Architecture Audit"],
  },
  {
    question: "What contractual SLAs do you commit to for critical incidents?",
    answer: <>{"We commit to guaranteed response times for critical P1 production outages by plan: under 15 minutes on Complete and Complete + SOC, 30 minutes on Business, and 1 hour on Essentials (business hours). Supported by 24/7 follow-the-sun (UK, US, India) engineering pods backed by formal "}<Link href="/service-level-agreements" className="contextual-internal-link">{"Service Level Agreement"}</Link>{" credits."}</>,
    tags: ["Plan-Tiered P1 Response", "24/7/365 Escalation", "SLA Penalty Backed"],
  },
  {
    question: "How do seat-band volume discounts work as our company grows?",
    answer: "Our seat-band volume discounts apply automatically to your billable headcount: 25+ users receive an 8% flat discount, 150+ users receive a 15% flat discount, and 500+ users qualify for dedicated enterprise pricing with bespoke architecture pods.",
    tags: ["Automatic Volume Bands", "8% at 25+ Seats", "15% at 150+ Seats"],
  },
];

export const PRICING_TERMS_PILLS = [
  "GBP, excluding VAT",
  "12-month term unless stated",
  "Rolling monthly +12%, 30 days' notice",
  "No ticket fees on any plan",
  "Onboarding: £15/user (waived on 12-month terms)",
  "Day rate: £650",
  "36-month commitment: 5% discount",
  "Multi-service: 10% discount",
  "Updated November 2026",
];

export interface StationPriceItem {
  id: string;
  name: string;
  headline: string;
  fromPrice: string;
  unit: string;
}

export const STATION_PRICE_BOARD: StationPriceItem[] = [
  {
    id: "msp-workplace",
    name: "Workplace IT",
    headline: "Your complete IT department, priced per user.",
    fromPrice: "£25",
    unit: "per user / month",
  },
  {
    id: "msp-comanaged",
    name: "Co-Managed IT",
    headline: "Work alongside your IT team.",
    fromPrice: "£12",
    unit: "per user / month",
  },
  {
    id: "msp-m365",
    name: "Microsoft 365 & Devices",
    headline: "Microsoft 365, Intune and Cloud PCs.",
    fromPrice: "£2,450",
    unit: "fixed · 3 days",
  },
  {
    id: "msp-security",
    name: "Cybersecurity & SOC",
    headline: "24/7 SOC and managed detection.",
    fromPrice: "£12",
    unit: "per user / month",
  },
  {
    id: "msp-infra",
    name: "Servers, Network & Data",
    headline: "Servers, networks and databases.",
    fromPrice: "£35",
    unit: "per site / month",
  },
  {
    id: "msp-architecture",
    name: "Architecture",
    headline: "Cloud architecture and landing zones.",
    fromPrice: "£3,950",
    unit: "fixed · 1 week",
  },
  {
    id: "msp-migration",
    name: "Migration & Modernisation",
    headline: "Move to Azure and modernise.",
    fromPrice: "£295",
    unit: "per server",
  },
  {
    id: "msp-cloud",
    name: "Managed Cloud",
    headline: "Azure, AWS and Google Cloud, run for you.",
    fromPrice: "10%",
    unit: "of monthly cloud spend",
  },
  {
    id: "msp-platform",
    name: "Kubernetes & SRE",
    headline: "Kubernetes, pipelines and SRE.",
    fromPrice: "£950",
    unit: "per month",
  },
  {
    id: "msp-devops",
    name: "DevOps Engineering",
    headline: "A DevOps team on subscription.",
    fromPrice: "£2,950",
    unit: "per month",
  },
  {
    id: "msp-dynamics",
    name: "Dynamics 365",
    headline: "Dynamics 365 ERP and CRM.",
    fromPrice: "£9,950",
    unit: "assessment · 4–6 weeks",
  },
  {
    id: "msp-finops",
    name: "FinOps",
    headline: "Cut cloud waste, and keep it down.",
    fromPrice: "3%",
    unit: "of monthly cloud spend",
  },
  {
    id: "msp-backup",
    name: "Backup & DR",
    headline: "Backup, recovery and DR as a service.",
    fromPrice: "£3",
    unit: "per user / month",
  },
  {
    id: "msp-aiops",
    name: "Managed AI Ops",
    headline: "Run AI in production.",
    fromPrice: "£2,950",
    unit: "per month",
  },
  {
    id: "msp-consulting",
    name: "Consulting",
    headline: "Assessments, compliance and vCIO.",
    fromPrice: "£995",
    unit: "per month",
  },
];

export interface LondonPricingTier {
  name: string;
  priceRange: string;
  unit: string;
  badge: string;
  badgeColor: string;
  popular?: boolean;
  description: ReactNode;
  features: ReactNode[];
  ctaText: string;
  ctaHref: string;
}

export const LONDON_IT_SUPPORT_PRICING_TIERS: LondonPricingTier[] = [
  {
    name: "Essential IT Support",
    priceRange: "£45 - £65",
    unit: "per user / month",
    badge: "Core SME Baseline",
    badgeColor: "border-zinc-700 text-zinc-300 bg-zinc-900",
    description: <>{"Ideal for growing London businesses needing reliable day-to-day "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"helpdesk"}</Link>{", "}<Link href="/endpoint-security-managed-services" className="contextual-internal-link">{"endpoint security"}</Link>{", and "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"M365"}</Link>{" management."}</>,
    features: [
      <>{"Unlimited remote IT "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"helpdesk"}</Link>{" (8am - 6pm)"}</>,
      <><Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft 365"}</Link>{" / Google Workspace administration"}</>,
      <>{"Antivirus & "}<Link href="/endpoint-security-managed-services" className="contextual-internal-link">{"EDR"}</Link>{" endpoint threat protection"}</>,
      "Automated OS patch management & inventory",
      <>{"Guaranteed < 30-min emergency triage "}<Link href="/service-level-agreements" className="contextual-internal-link">{"SLA"}</Link></>,
      "Monthly health & security scorecards"
    ],
    ctaText: "Choose Essential Tier",
    ctaHref: "/request-consultation?tier=essential"
  },
  {
    name: "Complete Managed IT & Security",
    priceRange: "£75 - £110",
    unit: "per user / month",
    badge: "Most Popular",
    badgeColor: "border-rose-500/50 text-rose-400 bg-rose-500/10",
    popular: true,
    description: <>{"Comprehensive end-to-end IT department replacement with 24/7 SOC surveillance, "}<Link href="/cyber-essentials-certification-managed-services" className="contextual-internal-link">{"Cyber Essentials"}</Link>{" readiness, and rapid "}<Link href="/service-level-agreements" className="contextual-internal-link">{"SLA"}</Link>{"."}</>,
    features: [
      <>{"24/7/365 follow-the-sun "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"helpdesk"}</Link>{" & emergency hotline"}</>,
      <><Link href="/device-lifecycle-managed-services" className="contextual-internal-link">{"Zero-touch laptop provisioning"}</Link>{" ("}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Intune"}</Link>{" / "}<Link href="/device-lifecycle-managed-services" className="contextual-internal-link">{"Jamf"}</Link>{")"}</>,
      <><Link href="/cyber-essentials-certification-managed-services" className="contextual-internal-link">{"Cyber Essentials"}</Link>{" accreditation assistance"}</>,
      <>{"24/7 "}<Link href="/detection-response-managed-services" className="contextual-internal-link">{"Managed Detection and Response"}</Link>{" ("}<Link href="/detection-response-managed-services" className="contextual-internal-link">{"MDR"}</Link>{" / SOC)"}</>,
      <>{"Guaranteed < 15-min critical incident "}<Link href="/service-level-agreements" className="contextual-internal-link">{"SLA"}</Link></>,
      <>{"Quarterly Virtual CIO ("}<Link href="/it-strategy-consulting-managed-services" className="contextual-internal-link">{"vCIO"}</Link>{") strategic roadmap"}</>,
      "On-site Central London engineer dispatch included"
    ],
    ctaText: "Choose Complete Managed",
    ctaHref: "/request-consultation?tier=complete"
  },
  {
    name: "Enterprise Cloud & DevOps",
    priceRange: "Custom",
    unit: "based on infrastructure scope",
    badge: "Enterprise / High-Growth",
    badgeColor: "border-cyan-500/50 text-cyan-400 bg-cyan-500/10",
    description: <>{"Dedicated principal "}<Link href="/sre-observability-managed-services" className="contextual-internal-link">{"SRE"}</Link>{" pods, "}<Link href="/multi-cloud-managed-services" className="contextual-internal-link">{"multi-cloud"}</Link>{" "}<Link href="/kubernetes-managed-services" className="contextual-internal-link">{"Kubernetes"}</Link>{" governance, 99.99% uptime SLAs, and tailored compliance frameworks."}</>,
    features: [
      <>{"Dedicated principal "}<Link href="/sre-observability-managed-services" className="contextual-internal-link">{"SRE"}</Link>{" pods"}</>,
      <>{"Production "}<Link href="/aws-managed-services" className="contextual-internal-link">{"AWS"}</Link>{" / "}<Link href="/azure-managed-services" className="contextual-internal-link">{"Azure"}</Link>{" / "}<Link href="/gcp-managed-services" className="contextual-internal-link">{"GCP"}</Link>{" multi-cloud management"}</>,
      <><Link href="/kubernetes-managed-services" className="contextual-internal-link">{"Kubernetes"}</Link>{", "}<Link href="/ci-cd-pipeline-managed-services" className="contextual-internal-link">{"CI/CD"}</Link>{", and "}<Link href="/infrastructure-as-code-managed-services" className="contextual-internal-link">{"Terraform"}</Link>{" IaC pipelines"}</>,
      <><Link href="/finops-managed-services" className="contextual-internal-link">{"FinOps"}</Link>{" cloud cost governance (typically 20–40% savings)"}</>,
      "Financial penalty-backed 99.99% availability on Cloud Pro (multi-zone)",
      <>{"FCA, UK GDPR, NHS DSPT, "}<Link href="/cyber-essentials-certification-managed-services" className="contextual-internal-link">{"Cyber Essentials Plus"}</Link>{", PCI-DSS, "}<Link href="/compliance-and-audits-managed-services" className="contextual-internal-link">{"ISO 27001"}</Link>{" audit support"}</>
    ],
    ctaText: "Request Enterprise Scoping",
    ctaHref: "/request-consultation?tier=enterprise"
  }
];

export const LONDON_COST_COMPARISON = [
  { item: "Average Senior IT Manager Salary (London)", inHouse: "£65,000 - £85,000 / year", outsourced: "Included in monthly fee" },
  { item: "Tier 1/2 Support Technicians (x2)", inHouse: "£70,000 / year", outsourced: "Included in monthly fee" },
  { item: "National Insurance, Pension & Benefits (est. 20%+)", inHouse: "£37,500 / year", outsourced: "£0 (Zero employment overhead)" },
  { item: "Specialist Tools (RMM, EDR, SIEM, MDM)", inHouse: "£12,000+ / year licensing", outsourced: "Enterprise licenses bundled" },
  { item: "24/7 Overnight Out-of-Hours Coverage", inHouse: "Extremely costly (shift allowances)", outsourced: "24/7 Follow-the-Sun SRE included" },
  { item: "Annual Estimated Investment (50 Users)", inHouse: "£184,500+ / year", outsourced: "£45,000 - £60,000 / year (Save 65%+)" }
];

export const LONDON_IT_SUPPORT_FAQS = [
  {
    question: "Are there onboarding or setup fees?",
    answer: <>{"Onboarding is £15 per user on monthly agreements, and 100% waived on any 12-month contract. This includes complete network discovery, "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft Intune"}</Link>{" policy standardisation, asset tagging, and security audits."}</>
  },
  {
    question: "Are we locked into multi-year contracts?",
    answer: "No. We offer flexible 30-day rolling agreements as well as 12-month and 36-month fixed terms (36-month terms benefit from an additional 5% discount). We believe in earning your business month-over-month through exceptional uptime and responsiveness."
  },
  {
    question: "Is on-site support included or charged extra?",
    answer: "Our Complete Managed tier includes scheduled proactive on-site engineer visits (1 visit/month) plus emergency dispatch across Central London; on other tiers on-site visits are billed at our published day rate (£650/day; £350 half day; emergency on-site £195/hr)."
  },
  {
    question: "How do you handle software licenses?",
    answer: <>{"You retain root ownership of all "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft 365"}</Link>{", Google Workspace, and third-party software. We can bill direct or consolidate licensing to unlock bulk partner discounts."}</>
  }
];
