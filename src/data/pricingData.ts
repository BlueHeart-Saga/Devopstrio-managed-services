export interface PricingPlan {
  name: string;
  badge?: string;
  isPopular?: boolean;
  price: string;
  billingUnit: string;
  fromPrefix?: boolean;
  minimum?: string;
  description: string;
  features: string[];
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
  intro: string;
  plans: PricingPlan[];
  addOns?: { service: string; price: string }[];
  note?: string;
}

export const FREE_SERVICES_MSP = [
  {
    "title": "IT & Cloud Assessment",
    "badge": "FREE",
    "price": "£0",
    "unit": "no obligation",
    "description": "Senior architects review your estate and send an executive report with the risks, waste and fixes they find.",
    "features": [
      "Vulnerability and risk audit (external perimeter scan)",
      "FinOps cloud cost review, often finding 20–40% savings",
      "Disaster recovery and ransomware readiness check",
      "Executive report and fixed quote"
    ],
    "ctaText": "Explore Service →",
    "ctaHref": "/request-consultation"
  },
  {
    "title": "Technical Consultation",
    "badge": "FREE",
    "price": "£0",
    "unit": "no obligation",
    "description": "A discovery session with certified cloud architects and SRE leads, not sales reps.",
    "features": [
      "Honest scoping of your cloud, DevOps or security needs",
      "Bottlenecks, blind spots and waste identified up front",
      "Reply within 2 hours in business hours",
      "Mutual NDA as standard"
    ],
    "ctaText": "Explore Service →",
    "ctaHref": "/request-consultation"
  },
  {
    "title": "Service Finder",
    "badge": "FREE",
    "price": "£0",
    "unit": "no obligation",
    "description": "Answer four quick questions online and get a recommended service package for your size and challenge.",
    "features": [
      "Helpdesk, cloud cost, security or DevOps challenges",
      "Matched to your team size, from 1 to 500+ seats",
      "Recommended plan and SLA in minutes",
      "No sign-up needed"
    ],
    "ctaText": "Explore Service →",
    "ctaHref": "/request-consultation"
  },
  {
    "title": "Fixed Quote & Onboarding",
    "badge": "FREE",
    "price": "£0",
    "unit": "no obligation",
    "description": "A clear, fixed monthly price within 48 hours, and no onboarding fee on 12-month terms.",
    "features": [
      "Fixed monthly quote in 48 hours",
      "Onboarding fee waived on 12-month workplace plans",
      "Handover from your current provider managed for you",
      "No call-out or ticket fees, ever"
    ],
    "ctaText": "Explore Service →",
    "ctaHref": "/request-consultation"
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
    "intro": "Helpdesk, devices, patching, onboarding and office networks, fully managed. Microsoft 365, Google Workspace, Windows and Mac.",
    "plans": [
      {
        "name": "Essentials",
        "isPopular": false,
        "price": "£25",
        "billingUnit": "per user / month",
        "fromPrefix": false,
        "description": "Keep every device monitored, patched and protected, with a helpdesk when you need it.",
        "features": [
          "24/7 monitoring and alerting",
          "Silent overnight patch management",
          "Managed Microsoft Defender protection",
          "Microsoft 365 / Google Workspace admin",
          "Remote helpdesk, business hours"
        ]
      },
      {
        "name": "Business",
        "badge": "MOST POPULAR",
        "isPopular": true,
        "price": "£35",
        "billingUnit": "per user / month",
        "fromPrefix": false,
        "description": "Unlimited support plus the security, backup and network care most businesses need.",
        "features": [
          "Unlimited remote support",
          "Automated onboarding and offboarding",
          "Email security and anti-phishing",
          "Microsoft 365 / Workspace backup",
          "Office network and Wi-Fi ops",
          "Named account manager"
        ],
        "leadFeature": "Everything in Essentials, plus:"
      },
      {
        "name": "Complete",
        "isPopular": false,
        "price": "£44",
        "billingUnit": "per user / month",
        "fromPrefix": false,
        "description": "Your full IT department, with 24/7 helpdesk, device lifecycle and strategic advice.",
        "features": [
          "24/7 helpdesk with Tier 3 escalation",
          "Zero-touch Intune / Jamf device lifecycle",
          "On-site support, 1 visit a month",
          "Quarterly vCIO review",
          "Cyber Essentials certification support"
        ],
        "leadFeature": "Everything in Business, plus:"
      },
      {
        "name": "Complete + SOC",
        "isPopular": false,
        "price": "£59",
        "billingUnit": "per user / month",
        "fromPrefix": false,
        "description": "Everything in Complete, protected around the clock by our security operations centre.",
        "features": [
          "24/7 SOC with managed detection and response",
          "CrowdStrike or Defender for Endpoint",
          "Security awareness training",
          "Disaster recovery testing, twice a year"
        ],
        "leadFeature": "Everything in Complete, plus:"
      }
    ],
    "addOns": [
      {
        "service": "Additional device (beyond 2 per user)",
        "price": "£8 per device / month"
      },
      {
        "service": "On-premises server",
        "price": "£49 per server / month"
      },
      {
        "service": "Firewall or Meraki / UniFi site management",
        "price": "£35 per site / month"
      },
      {
        "service": "Microsoft 365 / Google Workspace licences",
        "price": "At list price"
      }
    ],
    "note": "Per user, per month, excluding VAT. Minimum 5 users or £150 per month."
  },
  {
    "id": "msp-comanaged",
    "part": "msp",
    "name": "Co-Managed IT",
    "categoryTag": "CO-MANAGED & OUTSOURCED IT",
    "heading": "Co-Managed IT: Back up your in-house IT team, or replace the gaps",
    "intro": "Keep your own IT people and add our tools, engineers and 24/7 cover around them. Or hand us the whole department.",
    "plans": [
      {
        "name": "Co-Managed Tools",
        "isPopular": false,
        "price": "£12",
        "billingUnit": "per user / month",
        "fromPrefix": false,
        "description": "Give your IT team our enterprise tool stack, fully maintained.",
        "features": [
          "Remote monitoring and management (RMM)",
          "Automated patch management",
          "Managed endpoint protection",
          "Documentation and ticketing platform",
          "Tool training for your team"
        ]
      },
      {
        "name": "Co-Managed Plus",
        "badge": "MOST POPULAR",
        "isPopular": true,
        "price": "£22",
        "billingUnit": "per user / month",
        "fromPrefix": false,
        "description": "Our engineers work alongside yours for overflow, escalations and holidays.",
        "features": [
          "Overflow helpdesk when your team is busy",
          "Tier 3 escalation to senior engineers",
          "Holiday and sickness cover",
          "24/7 out-of-hours cover",
          "2 project days per quarter"
        ],
        "leadFeature": "Everything in Co-Managed Tools, plus:"
      },
      {
        "name": "Fully Outsourced IT",
        "isPopular": false,
        "price": "£35",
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
        "price": "£650 per day"
      },
      {
        "service": "Extra project days",
        "price": "£650 per day"
      },
      {
        "service": "IT manager (fractional)",
        "price": "From £1,950 per month"
      }
    ],
    "note": "Per user, per month, excluding VAT. Minimum 10 users for co-managed plans."
  },
  {
    "id": "msp-security",
    "part": "msp",
    "name": "Cybersecurity & SOC",
    "categoryTag": "MANAGED CYBERSECURITY & SOC",
    "heading": "Cybersecurity & SOC: 24/7 detection and response, without building a SOC",
    "intro": "For organisations with their own IT team or another provider. Our SOC watches your endpoints, identities and email around the clock and acts within minutes.",
    "plans": [
      {
        "name": "Protect",
        "isPopular": false,
        "price": "£12",
        "billingUnit": "per user / month",
        "fromPrefix": false,
        "description": "Managed endpoint protection with 24/7 SOC monitoring and triage.",
        "features": [
          "Managed CrowdStrike or Defender EDR",
          "24/7 SOC monitoring and alert triage",
          "Quarterly vulnerability scanning",
          "Monthly threat report"
        ]
      },
      {
        "name": "Detect & Respond",
        "badge": "MOST POPULAR",
        "isPopular": true,
        "price": "£22",
        "billingUnit": "per user / month",
        "fromPrefix": false,
        "description": "Full MDR with active containment across endpoints, identity and email.",
        "features": [
          "24/7 MDR with active containment",
          "Microsoft 365 and Entra ID threat detection",
          "Monthly vulnerability scanning",
          "Phishing simulation and awareness training",
          "Sub-15-minute critical response"
        ],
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
          "Microsoft Sentinel SIEM / XDR",
          "CyberArk privileged access management",
          "ISO 27001 and NHS DSPT evidence packs",
          "Incident response retainer",
          "Dedicated security lead"
        ],
        "leadFeature": "Everything in Detect & Respond, plus:"
      }
    ],
    "addOns": [
      {
        "service": "Server or cloud workload protection",
        "price": "£15 per server / month"
      },
      {
        "service": "External penetration test",
        "price": "From £3,950"
      },
      {
        "service": "Incident response retainer (standalone)",
        "price": "From £1,250 / month"
      },
      {
        "service": "Dark web credential monitoring",
        "price": "£95 per domain / month"
      },
      {
        "service": "Vulnerability management (standalone)",
        "price": "£3 per device / month"
      }
    ],
    "note": "Per user, per month, excluding VAT. Minimum 10 users. Security tool licences included unless stated."
  },
  {
    "id": "msp-infra",
    "part": "msp",
    "name": "Servers, Network & Data",
    "categoryTag": "INFRASTRUCTURE MANAGEMENT",
    "heading": "Servers, Network & Data: Servers, networks and databases, run like a data centre",
    "intro": "Proactive 24/7 management for on-premises and cloud infrastructure, priced per item so you only pay for what you run.",
    "plans": [
      {
        "name": "Server Management",
        "isPopular": false,
        "price": "£49",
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
        "badge": "MOST POPULAR",
        "isPopular": true,
        "price": "£35",
        "billingUnit": "per site / month",
        "fromPrefix": true,
        "description": "Firewalls, switches and Wi-Fi from Cisco Meraki, Ubiquiti UniFi and Fortinet.",
        "features": [
          "Up to 10 network devices per site",
          "24/7 uptime and bandwidth monitoring",
          "Firmware updates and config backups",
          "Firewall rule management",
          "Internet failover tuning"
        ]
      },
      {
        "name": "Database Management",
        "isPopular": false,
        "price": "£295",
        "billingUnit": "per instance / month",
        "fromPrefix": true,
        "description": "DBA cover for SQL Server, PostgreSQL, MySQL and cloud databases.",
        "features": [
          "Health, performance and query tuning",
          "Patching and version upgrades",
          "Backup and point-in-time restore tests",
          "High availability and replication",
          "Monthly DBA report"
        ]
      }
    ],
    "addOns": [
      {
        "service": "Additional network device (beyond 10 per site)",
        "price": "£5 per device / month"
      },
      {
        "service": "Microsoft 365 management (standalone)",
        "price": "£5 per user / month"
      },
      {
        "service": "Device lifecycle and Intune / Jamf (standalone)",
        "price": "£6 per device / month"
      },
      {
        "service": "Zero-touch device provisioning",
        "price": "£45 per device, one-off"
      },
      {
        "service": "Vulnerability management (standalone)",
        "price": "£3 per device / month"
      }
    ],
    "note": "Prices exclude VAT and hardware. Server and database prices are for standard workloads; clusters are quoted."
  },
  {
    "id": "msp-cloud",
    "part": "msp",
    "name": "Managed Cloud",
    "categoryTag": "24/7 MANAGED CLOUD SERVICES",
    "heading": "Managed Cloud: Azure, AWS, Google Cloud and hybrid, run for you 24/7",
    "intro": "Priced as a percentage of your monthly cloud bill, so the fee scales with your estate. Every environment is managed as code, and you keep full root ownership.",
    "plans": [
      {
        "name": "Cloud Essentials",
        "isPopular": false,
        "price": "10%",
        "billingUnit": "of monthly cloud spend",
        "fromPrefix": false,
        "minimum": "Minimum £750 / month",
        "description": "Monitoring, patching and backup for straightforward cloud estates.",
        "features": [
          "Azure, AWS or Google Cloud",
          "Monitoring and alerting, 24/7",
          "OS patching and backup management",
          "Monthly cost and security posture report",
          "Engineer support, business hours"
        ]
      },
      {
        "name": "Cloud Pro",
        "badge": "MOST POPULAR",
        "isPopular": true,
        "price": "15%",
        "billingUnit": "of monthly cloud spend",
        "fromPrefix": false,
        "minimum": "Minimum £1,950 / month",
        "description": "Follow-the-sun operations with financially backed SLAs.",
        "features": [
          "24/7 follow-the-sun engineers",
          "99.99% availability SLA (multi-zone)",
          "Sub-15-minute critical response",
          "Terraform-managed infrastructure",
          "SRE dashboards and observability",
          "Quarterly Well-Architected review"
        ],
        "leadFeature": "Everything in Essentials, plus:"
      },
      {
        "name": "Cloud Enterprise",
        "isPopular": false,
        "price": "£4,950",
        "billingUnit": "per month",
        "fromPrefix": true,
        "description": "Multi-cloud, hybrid and Kubernetes platforms for complex or regulated estates.",
        "features": [
          "Multi-cloud and hybrid (Red Hat, Nutanix, VMware)",
          "Kubernetes platform ops with GitOps",
          "Sovereign and regulated architectures",
          "Dedicated principal architect and TAM"
        ],
        "leadFeature": "Everything in Cloud Pro, plus:"
      }
    ],
    "addOns": [
      {
        "service": "Cloud assessment and migration plan",
        "price": "From £3,950"
      },
      {
        "service": "Migration project",
        "price": "Fixed quote after assessment"
      },
      {
        "service": "Managed Kubernetes cluster (on Cloud Pro)",
        "price": "£650 per cluster / month"
      }
    ],
    "note": "Cloud consumption is billed by your provider, or through us at cost. Fees exclude VAT."
  },
  {
    "id": "msp-platform",
    "part": "msp",
    "name": "Kubernetes & SRE",
    "categoryTag": "PLATFORM OPERATIONS",
    "heading": "Kubernetes & SRE: Kubernetes, pipelines and observability, kept healthy 24/7",
    "intro": "Zero-downtime GitOps for your clusters, reliable CI/CD, and SRE practices that catch problems before your customers do.",
    "plans": [
      {
        "name": "CI/CD Pipeline Management",
        "isPopular": false,
        "price": "£950",
        "billingUnit": "per month",
        "fromPrefix": false,
        "description": "Keep builds and releases fast, secure and green.",
        "features": [
          "Up to 20 pipelines",
          "GitHub Actions, GitLab CI or Azure DevOps",
          "Runner and agent management",
          "Security and dependency scanning",
          "Release support in business hours"
        ]
      },
      {
        "name": "SRE & Observability",
        "badge": "MOST POPULAR",
        "isPopular": true,
        "price": "£2,450",
        "billingUnit": "per month",
        "fromPrefix": false,
        "description": "SLOs, dashboards and on-call so incidents are caught and fixed fast.",
        "features": [
          "Up to 10 services",
          "SLOs and error budgets",
          "Grafana, Prometheus or Datadog dashboards",
          "Alert tuning to cut noise",
          "24/7 on-call and blameless post-mortems"
        ]
      },
      {
        "name": "Kubernetes Management",
        "isPopular": false,
        "price": "£1,250",
        "billingUnit": "per cluster / month",
        "fromPrefix": true,
        "description": "Production clusters on AKS, EKS, GKE or OpenShift, run with GitOps.",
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
        "price": "£350 per month"
      },
      {
        "service": "Additional services under SRE",
        "price": "£195 per service / month"
      },
      {
        "service": "Kubernetes cluster on a Cloud Pro plan",
        "price": "£650 per cluster / month"
      },
      {
        "service": "Observability tooling licences",
        "price": "At cost"
      }
    ],
    "note": "Prices exclude VAT and cloud or tooling consumption."
  },
  {
    "id": "msp-devops",
    "part": "msp",
    "name": "DevOps Engineering",
    "categoryTag": "DEVOPS & PLATFORM ENGINEERING",
    "heading": "DevOps Engineering: Senior DevOps engineers on a monthly retainer",
    "intro": "Ship faster with automated pipelines, Infrastructure as Code and production-grade Kubernetes, delivered by certified engineers without the hiring cost.",
    "plans": [
      {
        "name": "Launch",
        "isPopular": false,
        "price": "£2,950",
        "billingUnit": "per month",
        "fromPrefix": false,
        "description": "For teams that need pipelines and IaC set up properly and kept healthy.",
        "features": [
          "5 engineer days a month",
          "CI/CD pipeline build and upkeep",
          "Terraform / Ansible Infrastructure as Code",
          "Pull request and security reviews",
          "Shared Slack or Teams channel"
        ]
      },
      {
        "name": "Scale",
        "badge": "MOST POPULAR",
        "isPopular": true,
        "price": "£6,950",
        "billingUnit": "per month",
        "fromPrefix": false,
        "description": "A platform team for growing products running in production.",
        "features": [
          "12 engineer days a month",
          "Kubernetes platform ops with GitOps",
          "SRE observability and alerting",
          "On-call for production pipelines",
          "Monthly platform roadmap"
        ],
        "leadFeature": "Everything in Launch, plus:"
      },
      {
        "name": "Embedded",
        "isPopular": false,
        "price": "£11,950",
        "billingUnit": "per month",
        "fromPrefix": true,
        "description": "A dedicated senior engineer inside your team, with principal oversight.",
        "features": [
          "Full-time senior DevOps engineer",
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
        "price": "£650 per day"
      },
      {
        "service": "Principal architect / certified Kubernetes administrator",
        "price": "£950 per day"
      },
      {
        "service": "Infrastructure as Code accelerator",
        "price": "From £7,500 fixed"
      }
    ],
    "note": "Unused engineer days roll over for one month. Prices exclude VAT."
  },
  {
    "id": "msp-finops",
    "part": "msp",
    "name": "FinOps",
    "categoryTag": "MANAGED FINOPS & COST SAVINGS",
    "heading": "FinOps: Cut cloud waste, typically by 30% or more",
    "intro": "We find and remove cloud waste, then keep it gone. Choose a one-off review, a managed service, or pay only from the savings we deliver.",
    "plans": [
      {
        "name": "FinOps Review",
        "isPopular": false,
        "price": "£2,950",
        "billingUnit": "one-off",
        "fromPrefix": false,
        "description": "A two-week waste and rightsizing audit with a prioritised savings plan.",
        "features": [
          "Idle and oversized resource audit",
          "Reservation and savings plan analysis",
          "Quick wins applied with your approval",
          "Savings report with £ estimates",
          "Fee credited if you join FinOps Managed"
        ]
      },
      {
        "name": "FinOps Managed",
        "badge": "MOST POPULAR",
        "isPopular": true,
        "price": "3%",
        "billingUnit": "of monthly cloud spend",
        "fromPrefix": false,
        "minimum": "Minimum £950 / month",
        "description": "Continuous cost optimisation, reporting and anomaly alerts.",
        "features": [
          "Continuous rightsizing",
          "Reservations and savings plans managed",
          "Tagging, showback and budgets",
          "Cost anomaly alerts",
          "Monthly FinOps report"
        ],
        "leadFeature": "Everything in the Review, plus:"
      },
      {
        "name": "Gain Share",
        "isPopular": false,
        "price": "25%",
        "billingUnit": "of verified savings",
        "fromPrefix": false,
        "minimum": "For 12 months · cloud spend over £20k / month",
        "description": "No fixed fee. You pay only from the savings we prove.",
        "features": [
          "No savings, no fee",
          "Savings verified against your baseline",
          "Full FinOps Managed service included",
          "Quarterly savings statement"
        ]
      }
    ],
    "note": "Savings vary by estate. Prices exclude VAT."
  },
  {
    "id": "msp-backup",
    "part": "msp",
    "name": "Backup & DR",
    "categoryTag": "BACKUP & DISASTER RECOVERY",
    "heading": "Backup & DR: Recover anything, from one mailbox to your whole estate",
    "intro": "Veeam and Acronis backups with immutable off-site copies, plus documented and tested disaster recovery.",
    "plans": [
      {
        "name": "SaaS Backup",
        "isPopular": false,
        "price": "£3",
        "billingUnit": "per user / month",
        "fromPrefix": false,
        "description": "Microsoft 365 or Google Workspace backup with unlimited retention.",
        "features": [
          "Mail, OneDrive, SharePoint and Teams",
          "Unlimited retention",
          "Self-service and engineer restores",
          "Daily backup reports"
        ]
      },
      {
        "name": "Server & VM Backup",
        "badge": "MOST POPULAR",
        "isPopular": true,
        "price": "£25",
        "billingUnit": "per server / month",
        "fromPrefix": false,
        "description": "Image-level backup for servers and cloud VMs with immutable copies.",
        "features": [
          "Veeam or Acronis, fully managed",
          "Immutable off-site copy",
          "Daily monitoring and failed-job fixes",
          "Quarterly test restores"
        ]
      },
      {
        "name": "DR as a Service",
        "isPopular": false,
        "price": "£65",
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
        "price": "£40 per TB / month"
      }
    ],
    "note": "Prices exclude VAT. Backup storage up to 500 GB per server included."
  },
  {
    "id": "msp-aiops",
    "part": "msp",
    "name": "Managed AI Ops",
    "categoryTag": "MANAGED AI OPERATIONS",
    "heading": "Managed AI Ops: MLOps and LLMOps for AI in production",
    "intro": "Monitoring, drift detection, retraining, prompt governance and GPU cost control for your models and AI apps. Full AI pricing is at ai.devopstrio.co.uk.",
    "plans": [
      {
        "name": "AI Ops Essentials",
        "isPopular": false,
        "price": "£2,950",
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
        "badge": "MOST POPULAR",
        "isPopular": true,
        "price": "£6,950",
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
          "Continuous compliance monitoring",
          "Dedicated tier-3 AI reliability engineer"
        ],
        "leadFeature": "Everything in AI Ops Pro, plus:"
      }
    ],
    "note": "12-month term. Prices exclude VAT and GPU, LLM and cloud consumption."
  },
  {
    "id": "msp-consulting",
    "part": "msp",
    "name": "Consulting",
    "categoryTag": "TECHNOLOGY CONSULTING",
    "heading": "Consulting: Fixed-price consulting, led by principal engineers",
    "intro": "Clear scope, fixed fee, written deliverables. The IT & Cloud Assessment is free. Paid audit fees are credited if you go on to a managed service within 90 days.",
    "plans": [
      {
        "name": "IT & Cloud Assessment",
        "isPopular": false,
        "price": "Free",
        "billingUnit": "no obligation",
        "fromPrefix": false,
        "description": "Senior architects review your IT, cloud, security and costs, and send an executive report.",
        "features": [
          "Vulnerability and risk audit",
          "FinOps cloud cost review",
          "Disaster recovery readiness check",
          "Executive report and fixed quote",
          "NDA covered"
        ]
      },
      {
        "name": "Cyber Essentials",
        "badge": "MOST POPULAR",
        "isPopular": true,
        "price": "£1,495",
        "billingUnit": "fixed fee",
        "fromPrefix": true,
        "description": "We get you ready, fix the gaps and handle the submission.",
        "features": [
          "Readiness assessment",
          "Remediation support",
          "Question set completed with you",
          "Certification body fee at cost",
          "Cyber Essentials Plus from £3,450"
        ]
      },
      {
        "name": "vCIO Advisory",
        "isPopular": false,
        "price": "£995",
        "billingUnit": "per month",
        "fromPrefix": true,
        "description": "A part-time technology leader for strategy, budgets and board reporting.",
        "features": [
          "2 days a month with a senior advisor",
          "IT strategy and budget planning",
          "Vendor and contract reviews",
          "Board and audit reporting"
        ]
      }
    ],
    "addOns": [
      {
        "service": "In-depth on-site audit with remediation roadmap",
        "price": "From £2,950"
      },
      {
        "service": "Gap audit (ISO 27001 / NHS DSPT)",
        "price": "From £4,500"
      },
      {
        "service": "Infrastructure as Code accelerator",
        "price": "From £7,500"
      },
      {
        "service": "Managed AI operations and strategy workshop",
        "price": "From £4,950"
      },
      {
        "service": "Cloud migration",
        "price": "Fixed quote after assessment"
      }
    ],
    "note": "Fixed fees exclude VAT and travel outside the M25."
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
  { service: "Workplace IT Essentials", plan: "Essentials", band1: "£25", band2: "£23", band3: "£21" },
  { service: "Workplace IT Business", plan: "Business", band1: "£35", band2: "£32", band3: "£30" },
  { service: "Workplace IT Complete", plan: "Complete", band1: "£44", band2: "£40", band3: "£37" },
  { service: "Workplace IT Complete + SOC", plan: "Complete + SOC", band1: "£59", band2: "£54", band3: "£50" },
  { service: "Co-Managed IT Tools", plan: "Co-Managed Tools", band1: "£12", band2: "£11", band3: "£10" },
  { service: "Co-Managed IT Plus", plan: "Co-Managed Plus", band1: "£22", band2: "£20", band3: "£19" },
  { service: "Co-Managed Fully Outsourced", plan: "Fully Outsourced IT", band1: "£35", band2: "£32", band3: "£30" },
  { service: "Cybersecurity Protect", plan: "Protect", band1: "£12", band2: "£11", band3: "£10" },
  { service: "Cybersecurity Detect & Respond", plan: "Detect & Respond", band1: "£22", band2: "£20", band3: "£19" },
  { service: "Backup & DR SaaS Backup", plan: "SaaS Backup", band1: "£3", band2: "£3", band3: "£3" },
];

export const MARKET_COMPARISON_DATA = [
  {
    criterion: "Prices Published Online",
    devopstrio: "Every service & tier published with 100% transparency",
    localFirm: "Often published for basic helpdesk only",
    nationalMsp: "Rarely published · Quote-only gated behind sales calls",
  },
  {
    criterion: "Mid-Tier Support (per user/mo)",
    devopstrio: "£35 with unlimited remote support & named account manager",
    localFirm: "£35–£50 with basic ticketing",
    nationalMsp: "£50–£70+ with high management overhead",
  },
  {
    criterion: "In-House 24/7 SOC & MDR",
    devopstrio: "Built-in dedicated SOC from £59 all-inclusive",
    localFirm: "Rarely offered or outsourced to third parties",
    nationalMsp: "Usually expensive bolt-on (+£15–£30 per user)",
  },
  {
    criterion: "P1 Critical Response SLA",
    devopstrio: "Contractually backed < 15 minutes",
    localFirm: "Rarely published or best-efforts",
    nationalMsp: "Varies significantly by tier (often 1-2 hours)",
  },
  {
    criterion: "Engineering Coverage Hours",
    devopstrio: "24/7/365 follow-the-sun (London, US, India)",
    localFirm: "Usually business hours only (9 to 5)",
    nationalMsp: "24/7 only on expensive enterprise tiers",
  },
  {
    criterion: "Cloud, DevOps & FinOps Included",
    devopstrio: "Same unified team across workplace, cloud & Kubernetes",
    localFirm: "Not offered · Stop at office helpdesk",
    nationalMsp: "Quoted separately by fragmented subsidiaries",
  },
  {
    criterion: "Root Ownership & Lock-In",
    devopstrio: "100% client root ownership of tenants & all IaC",
    localFirm: "Variable · Sometimes vendor locked",
    nationalMsp: "Frequently locked into proprietary portals",
  },
];

export const SLA_TIERS_DATA = [
  {
    tier: "P1 · CRITICAL",
    sla: "< 15 min",
    description: "Service down, ransomware, or security breach. Senior SRE/Security Engineer engaged immediately.",
  },
  {
    tier: "P2 · HIGH",
    sla: "1 hour",
    description: "Major business function degraded or a complete department blocked from operating.",
  },
  {
    tier: "P3 · NORMAL",
    sla: "4 hours",
    description: "A single user fault, non-urgent software error, or standard technical issue.",
  },
  {
    tier: "P4 · REQUEST",
    sla: "Next day",
    description: "Routine changes, new employee onboarding, provisioning, and general guidance.",
  },
];

export const ENGAGEMENT_MODELS_DATA = [
  {
    title: "Fixed-Price Project",
    tagline: "For pilots, builds, migrations and reviews",
    description: "Agreed scope, agreed milestone deliverables, fixed commercial price. Zero overrun risk.",
    terms: "50% upfront, 50% on milestone sign-off. NDA covered.",
  },
  {
    title: "Dedicated AI & DevOps Pod",
    tagline: "For rapid product development and scaling",
    description: "Cross-functional engineering squad (AI engineers, MLOps, DevOps, SRE) embedded in your sprints.",
    terms: "Monthly retainer on 3, 6 or 12-month terms. Unused days roll over.",
  },
  {
    title: "24/7 Managed Retainer",
    tagline: "For round-the-clock operations and SRE",
    description: "Follow-the-sun monitoring, model drift detection, automated retraining, and sub-15-minute SLA.",
    terms: "12-month term, billed monthly in advance. Rolling 30-day option available (+12%).",
  },
  {
    title: "SaaS Subscriptions",
    tagline: "For ready-made AI products",
    description: "Instant access to Assistant AI, Document AI, DevOps Copilot, and Brio AI platform.",
    terms: "Per-seat or per-document monthly billing. Volume discounts from 50+ seats.",
  },
];

export const PRICING_FAQS = [
  {
    question: "Can I buy just one service, or do I have to buy a bundle?",
    answer: "Yes. Every Devopstrio service line can be bought on its own. Combine two or more and you receive an automatic 10% discount off the lower monthly fee.",
  },
  {
    question: "We already have an in-house IT team. Can you work alongside them?",
    answer: "Yes. Co-managed plans give your team our tools, overflow helpdesk, Tier 3 escalation, and 24/7 cover from £12 per user per month.",
  },
  {
    question: "How is managed cloud priced?",
    answer: "As a percentage of your monthly cloud bill (10% Essentials, 15% Pro with 99.99% multi-zone SLA), subject to the minimum shown. As your estate scales, the fee follows it. FinOps savings usually offset the fee.",
  },
  {
    question: "What counts as a user?",
    answer: "One member of staff with their own login. Each user covers up to 2 devices. Extra devices are £8 each per month.",
  },
  {
    question: "Are there call-out or ticket fees?",
    answer: "No ticket fees on any plan. On-site visits are included in Complete and Complete + SOC; on other plans they are charged at the transparent day rate of £650.",
  },
  {
    question: "Will we be locked into proprietary tools?",
    answer: "No. Your infrastructure is managed 100% as code (Terraform, Bicep) in your own repositories, and you keep root ownership of every account. If you leave, we hand everything over.",
  },
  {
    question: "Do you work with regulated sectors?",
    answer: "Yes, including banking (FCA), healthcare (NHS DSPT), legal, and defense suppliers. We are Cyber Essentials certified, ISO 27001 aligned, and build compliance guardrails into every architecture.",
  },
];
