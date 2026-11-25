export interface IndustryItem {
  id: string;
  slug: string;
  category: string;
  name: string;
  tagline: string;
  heroHeadline: string;
  heroSubheadline: string;
  image: string;
  btnText: string;
  slaTag: string;
  highlights: string[];
  challenges: string[];
  solutions: string[];
  compliance: string[];
  keyCapabilities: string[];
  metrics: { value: string; label: string }[];
  seoTitle?: string;
  seoDescription?: string;
}

export const industriesData: IndustryItem[] = [
  {
    id: "financial-services",
    slug: "financial-services",
    category: "FINANCIAL SERVICES & FINTECH",
    name: "Banking & Financial Services",
    seoTitle: "Financial Services IT Support & Cloud MSP | Devopstrio",
    seoDescription: "Mission-critical managed IT and cloud services for financial institutions. FCA compliance, sub-millisecond routing, 24/7 SOC defense, and 99.999% SLA.",
    tagline: "Ultra-secure, audit-ready cloud foundations with sub-millisecond transaction latency and FCA compliance.",
    heroHeadline: "Mission-Critical Managed IT & Cloud for Financial Institutions",
    heroSubheadline: "Protect capital markets, digital banking apps, and high-frequency platforms with round-the-clock SOC defense, PCI-DSS Level 1 compliance, and 99.999% SLA availability.",
    image: "/assets/industries/Banking-and-Finance.webp",
    btnText: "Explore Banking Solutions",
    slaTag: "99.999% Financial SLA",
    highlights: ["PCI-DSS Level 1", "FCA Regulatory Audits", "Sub-ms Latency", "Immutable Vaults"],
    challenges: [
      "Strict regulatory oversight requiring audited encryption, zero-loss transaction logs, and continuous SOC containment.",
      "Sophisticated spear-phishing, ransomware, and volumetric DDoS attacks aimed at payment gateways.",
      "Legacy mainframe infrastructure coupled with modern hybrid cloud migration friction.",
      "Strict operational resilience mandates with near-zero RTO/RPO expectations."
    ],
    solutions: [
      "Dedicated DevSecOps & SRE pods monitoring core transaction rails 24/7/365.",
      "Automated continuous compliance enforcement mapped to FCA guidelines and ISO 27001.",
      "Immutable multi-region cloud backup vaults ensuring rapid recovery even in extreme disaster scenarios.",
      "Zero-Trust Network Access (ZTNA) and hardware-backed MFA across all remote trading environments."
    ],
    compliance: ["FCA UK", "PCI-DSS Level 1", "SOC 2 Type II", "ISO 27001", "GDPR / DPA 2018"],
    keyCapabilities: [
      "Sub-millisecond Transaction Routing",
      "Air-Gapped Backup Vaults",
      "24/7 Human-Led MDR & Threat Hunting",
      "Confidential Compute Enclaves",
      "Automated Audit Trail Generation"
    ],
    metrics: [
      { value: "99.999%", label: "Platform Availability" },
      { value: "< 5 Min", label: "P1 Incident Containment" },
      { value: "100%", label: "FCA Audit Pass Rate" }
    ]
  },
  {
    id: "healthcare",
    slug: "healthcare",
    category: "HEALTHCARE & LIFE SCIENCES",
    name: "Healthcare & Life Sciences",
    seoTitle: "Healthcare Managed IT Services & Cloud MSP | Devopstrio",
    seoDescription: "CQC and NHS IG compliant managed IT services for healthcare & life sciences. Encrypted patient data, cyber security, and reliable 24/7 technical helpdesk.",
    tagline: "Resilient digital health architectures protecting electronic patient health records with NHS DSPT and UK GDPR compliance.",
    heroHeadline: "Secure, Compliant IT Operations for Modern Healthcare & NHS",
    heroSubheadline: "Deliver continuous clinical workflows, secure telehealth platforms, and protect sensitive patient data with proactive 24/7 healthcare IT management.",
    image: "/assets/industries/Healthcare-and-Life-Sciences.webp",
    btnText: "Explore Healthcare IT",
    slaTag: "100% Encrypted EMR",
    highlights: ["NHS DSPT & UK GDPR", "Cyber Essentials Plus", "Confidential Compute", "HIPAA on request (US clients)"],
    challenges: [
      "Rigid clinical documentation mandates demanding continuous protection of electronic health records (EHR).",
      "Vulnerable IoT and legacy medical diagnostic devices exposed to network threats.",
      "Clinicians losing valuable hours dealing with slow medical software logins and unpatched workstations.",
      "Stringent patient privacy regulations including NHS DSPT, Caldicott Principles, and GDPR."
    ],
    solutions: [
      "Fully compliant Azure Health Cloud and AWS for Health managed architectures.",
      "Medical endpoint lifecycle management with zero-touch Intune provisioning for clinical tablets and workstations.",
      "Micro-segmented clinical networks preventing lateral threat movement into patient diagnostic systems.",
      "Guaranteed under 10-minute remote helpdesk SLAs directly supporting frontline medical teams."
    ],
    compliance: ["NHS Data Security and Protection Toolkit (DSPT)", "UK GDPR", "Cyber Essentials Plus", "Caldicott Principles", "HIPAA on request (US clients)"],
    keyCapabilities: [
      "Zero-Trust Medical Access",
      "Continuous DICOM/PACS Storage Management",
      "Rapid Clinician Helpdesk (< 10 min)",
      "Automated Vulnerability Patching",
      "Disaster Recovery for Clinical Records"
    ],
    metrics: [
      { value: "100%", label: "DSPT Security Conformance" },
      { value: "0", label: "Patient Data Leaks" },
      { value: "< 8 Min", label: "Clinical Helpdesk Response" }
    ]
  },
  {
    id: "retail-ecommerce",
    slug: "retail-ecommerce",
    category: "RETAIL & E-COMMERCE",
    name: "Retail & E-Commerce",
    seoTitle: "Retail & E-Commerce Managed Cloud Services | Devopstrio",
    seoDescription: "High-availability cloud operations & IT support for retail and e-commerce. Auto-scaling, PCI-DSS compliance, peak readiness, and 24/7 incident response.",
    tagline: "Ultra-scalable e-commerce infrastructure delivering zero downtime through Black Friday surges and global flash sales.",
    heroHeadline: "High-Traffic Cloud Infrastructure for Modern E-Commerce",
    heroSubheadline: "Scale effortlessly to 500% traffic spikes, eliminate checkout drop-offs, and optimize cloud expenditures with our proactive 24/7 e-commerce engineering.",
    image: "/assets/industries/Retail-and-E-Commerce.webp",
    btnText: "Explore Retail Solutions",
    slaTag: "Zero Downtime Peak",
    highlights: ["Sub-second Auto-scale", "Multi-Region DB", "Global Edge CDN", "FinOps Savings"],
    challenges: [
      "Catastrophic revenue loss during peak shopping events (Black Friday, Cyber Monday, seasonal promotions).",
      "Cart abandonment caused by sluggish page load times and unoptimized database queries.",
      "Spiraling multi-cloud infrastructure bills during rapid international catalog expansion.",
      "Card fraud, credential stuffing, and scraper bots overwhelming checkout flows."
    ],
    solutions: [
      "Automated container auto-scaling on Kubernetes that reacts in milliseconds to real-time traffic spikes.",
      "Global CDN caching with edge compute reducing checkout response times to under 300ms worldwide.",
      "Embedded FinOps cost optimization ensuring you only pay for compute capacity utilized during seasonal highs.",
      "Managed WAF and Cloudflare bot management shielding transaction gateways from malicious automation."
    ],
    compliance: ["PCI-DSS Level 1", "GDPR", "ISO 27001", "SOC 2 Type II"],
    keyCapabilities: [
      "Predictive Auto-Scaling for Sales Events",
      "FinOps Cloud Waste Elimination",
      "Sub-300ms Global Edge Latency",
      "Active-Active Multi-Region Databases",
      "24/7 War-Room Engineering During Holidays"
    ],
    metrics: [
      { value: "99.999%", label: "Peak Sales Uptime" },
      { value: "38%", label: "Average Cloud Cost Reduction" },
      { value: "280ms", label: "Global Checkout Latency" }
    ]
  },
  {
    id: "professional-services",
    slug: "professional-services",
    category: "LEGAL & PROFESSIONAL SERVICES",
    name: "Legal & Professional Services",
    seoTitle: "Legal & Professional Services IT Support | Devopstrio",
    seoDescription: "Secure IT support and cloud operations for law firms and consultancies. SRA compliance, document management security, remote access, and rapid helpdesk.",
    tagline: "Discreet, impenetrable cybersecurity and high-performance workplace IT for law firms, accountants, and consultants.",
    heroHeadline: "Confidentiality & Seamless Workplace IT for Professional Firms",
    heroSubheadline: "Safeguard high-stakes client matters, prevent privilege leaks, and maximize fee-earner billable hours with dedicated IT management and Cyber Essentials Plus.",
    image: "/assets/industries/Government-and-Public-Sector.webp",
    btnText: "Explore Legal IT",
    slaTag: "Zero-Trust Access",
    highlights: ["Cyber Essentials Plus", "Matter Isolation", "Automated DLP", "SRA Compliant"],
    challenges: [
      "High-value target status for phishing attacks, wire fraud, and client privileged communication interception.",
      "Fee-earners losing billable hours due to VPN disconnects, unstable file synchronizations, and slow email search.",
      "Strict compliance mandates from regulatory bodies such as the SRA and ICAEW.",
      "Handling cross-border mergers and confidential files without enterprise data loss prevention (DLP)."
    ],
    solutions: [
      "Zero-Trust workstation and mobile device management powered by Microsoft 365 E5 and Intune.",
      "Automated data classification and data loss prevention (DLP) preventing unauthorized external file sharing.",
      "Dedicated VIP concierge support providing priority assistance to senior partners and leadership.",
      "Cyber Essentials Plus accreditation readiness and routine simulated phishing drills."
    ],
    compliance: ["Solicitors Regulation Authority (SRA)", "Cyber Essentials Plus", "ISO 27001", "GDPR"],
    keyCapabilities: [
      "Client Matter Isolation & Access Controls",
      "Encrypted Email & Secure File Portals",
      "Dedicated Partner White-Glove Support",
      "Continuous Device Hardening",
      "Automated Regulatory Backup Archive"
    ],
    metrics: [
      { value: "100%", label: "Audit & Cyber Insurance Readiness" },
      { value: "< 7 Min", label: "VIP Partner Response Time" },
      { value: "0", label: "Privileged Data Breaches" }
    ]
  },
  {
    id: "manufacturing",
    slug: "manufacturing",
    category: "MANUFACTURING & INDUSTRIAL OT",
    name: "Manufacturing & Industrial OT",
    seoTitle: "Manufacturing & OT Managed IT Services | Devopstrio",
    seoDescription: "Resilient IT and OT infrastructure management for industrial manufacturers. IoT telemetry, legacy ERP integration, factory uptime, and 24/7 cyber defense.",
    tagline: "Air-gapped factory network resilience, SCADA/ICS security, and industrial IoT data pipelines for continuous manufacturing.",
    heroHeadline: "24/7 Industrial IT & OT Resilience for Global Manufacturers",
    heroSubheadline: "Prevent costly factory line stoppages, secure operational technology (OT) from cyber warfare, and modernize manufacturing systems with certified engineers.",
    image: "/assets/industries/Manufacturing.webp",
    btnText: "Explore Manufacturing OT",
    slaTag: "24/7 Factory Uptime",
    highlights: ["IEC 62443 Security", "Edge IoT Ingestion", "Air-Gapped Networks", "24/7 OT Monitoring"],
    challenges: [
      "Factory downtime costing tens of thousands of pounds per minute due to network glitches or hardware failures.",
      "Vulnerable legacy operating systems in CNC machines and robotic lines that cannot easily be patched.",
      "Converging IT and OT environments introducing external internet threats into factory floor networks.",
      "ERP system outages disconnecting warehouse logistics, inventory tracking, and client deliveries."
    ],
    solutions: [
      "Purdue Model network architecture isolating critical OT and SCADA environments from business enterprise networks.",
      "Ruggedized edge compute management ensuring real-time machine telemetry continues even during WAN outages.",
      "Round-the-clock physical server and VMware cluster monitoring with automated hardware failover.",
      "Strict Disaster Recovery plans guaranteeing plant operations can resume within minutes of an incident."
    ],
    compliance: ["IEC 62443 Industrial Cybersecurity", "ISO 27001", "Cyber Essentials Plus", "NIST CSF"],
    keyCapabilities: [
      "Purdue Model OT Network Isolation",
      "High-Availability Edge Computing",
      "Real-Time SCADA/ICS Telemetry",
      "Predictive Maintenance Monitoring",
      "Rapid Onsite Emergency Engineering"
    ],
    metrics: [
      { value: "99.99%", label: "Factory Line Network Uptime" },
      { value: "< 15 Min", label: "Emergency Hardware Triage" },
      { value: "0", label: "OT Ransomware Incidents" }
    ]
  },
  {
    id: "technology-software",
    slug: "technology-software",
    category: "TECHNOLOGY, SAAS & SOFTWARE",
    name: "Technology, SaaS & Software Scaleups",
    seoTitle: "SaaS & Tech Scaleup Managed Cloud Services | Devopstrio",
    seoDescription: "DevSecOps and platform engineering for high-growth tech firms & SaaS scaleups. Kubernetes management, CI/CD automation, FinOps, and 24/7 SRE coverage.",
    tagline: "Next-gen SRE platform engineering, automated GitOps CI/CD pipelines, and multi-cloud Kubernetes operations.",
    heroHeadline: "Cloud-Native Platform Engineering & SRE for Tech Companies",
    heroSubheadline: "Empower your developer velocity, guarantee 99.99% SaaS uptime, and offload 24/7 on-call rotations to our elite DevOps and SRE team.",
    image: "/assets/industries/Telecommunications.webp",
    btnText: "Explore SaaS Ops",
    slaTag: "99.999% SLA",
    highlights: ["Kubernetes Platform", "ArgoCD GitOps", "Multi-Cloud FinOps", "24/7 SRE Coverage"],
    challenges: [
      "Developer burnout from exhausting 24/7 pager rotations and constant cloud infrastructure firefighting.",
      "Slow, manual deployment pipelines introducing production bugs and service degradations.",
      "Unpredictable cloud bills on AWS and Azure inflating operational costs faster than MRR growth.",
      "Customer enterprise procurement requiring rigorous SOC 2 Type II and ISO 27001 security proofs."
    ],
    solutions: [
      "Turnkey internal developer platforms built on Kubernetes, ArgoCD, and Infrastructure as Code (Terraform).",
      "24/7 follow-the-sun SRE team managing production incidents with a sub-8-minute response SLA.",
      "Automated FinOps governance eliminating idle cloud resources and locking in savings plan discounts.",
      "Codified security guardrails (Shift-Left DevSecOps) catching vulnerabilities directly in pull requests."
    ],
    compliance: ["SOC 2 Type II", "ISO 27001", "GDPR", "Cyber Essentials Plus"],
    keyCapabilities: [
      "24/7 Follow-the-Sun SRE On-Call",
      "GitOps Automated CI/CD (ArgoCD / GitHub Actions)",
      "Zero-Downtime Blue/Green Deployments",
      "Cost-Aware Kubernetes Autoscaling",
      "Enterprise SOC 2 Certification Assistance"
    ],
    metrics: [
      { value: "99.999%", label: "SaaS Uptime SLA" },
      { value: "< 6 Min", label: "P1 Incident Response" },
      { value: "35%+", label: "Average Infrastructure Savings" }
    ]
  },
  {
    id: "logistics-transportation",
    slug: "logistics-transportation",
    category: "LOGISTICS & SUPPLY CHAIN",
    name: "Logistics & Supply Chain",
    seoTitle: "Logistics & Supply Chain Managed IT MSP | Devopstrio",
    seoDescription: "Round-the-clock IT support and cloud infrastructure for logistics and supply chain operators. Real-time fleet tracking, warehouse Wi-Fi, and 99.9% uptime.",
    tagline: "Always-on warehouse connectivity, fleet telemetry, and real-time ERP availability across regional distribution hubs.",
    heroHeadline: "Resilient IT & Real-Time Telemetry for Modern Logistics",
    heroSubheadline: "Keep distribution centers operating 24/7, connect handheld scanners and vehicle fleets, and prevent dispatch delays with managed IT infrastructure.",
    image: "/assets/industries/Manufacturing.webp",
    btnText: "Explore Logistics IT",
    slaTag: "Zero Dispatch Delay",
    highlights: ["SD-WAN Failover", "Warehouse Wi-Fi 6", "Fleet Telemetry", "Real-time ERP Uptime"],
    challenges: [
      "Spotty warehouse Wi-Fi causing barcode scanners to disconnect and paralyzing order fulfillment.",
      "Single-point-of-failure internet connections causing costly distribution center standstills.",
      "Real-time fleet tracking and dispatch ERP systems requiring non-stop database synchronizations."
    ],
    solutions: [
      "High-density industrial Wi-Fi 6 design with active cellular failover (SD-WAN) across every distribution depot.",
      "Centralized device lifecycle management and remote configuration for ruggedized Android warehouse scanners.",
      "24/7 infrastructure observability ensuring enterprise ERP platforms remain responsive around the clock."
    ],
    compliance: ["ISO 27001", "Cyber Essentials Plus", "GDPR"],
    keyCapabilities: [
      "Dual-Carrier SD-WAN Automated Failover",
      "Warehouse High-Density Wi-Fi Optimization",
      "Ruggedized Mobile Device MDM",
      "24/7 Supply Chain Telemetry Support"
    ],
    metrics: [
      { value: "99.98%", label: "Depot Network Uptime" },
      { value: "0", label: "Dispatch System Halts" },
      { value: "< 10 Min", label: "Depot Engineer Triage" }
    ]
  },
  {
    id: "education",
    slug: "education",
    category: "EDUCATION & ACADEMIA",
    name: "Education & Academia",
    seoTitle: "Education & Higher Ed Managed IT Services | Devopstrio",
    seoDescription: "Scalable IT support and cloud management for schools, universities, and EdTech. DfE standards, safeguarding compliance, and reliable 24/7 campus network.",
    tagline: "Secure digital campus platforms, student device fleet management, and resilient research computing.",
    heroHeadline: "Safe, Scalable Managed IT & Networks for Education",
    heroSubheadline: "Empower teachers and students with seamless digital learning, robust campus cyber defense, and reliable device lifecycle management.",
    image: "/assets/industries/Government-and-Public-Sector.webp",
    btnText: "Explore Education IT",
    slaTag: "Safe Campus Certified",
    highlights: ["Campus Wi-Fi Scaling", "Content Filtering", "Chromebook / iPad MDM", "Cyber Essentials"],
    challenges: [
      "Managing thousands of student and faculty laptops, tablets, and Chromebooks across multiple campus buildings.",
      "Protecting minors and maintaining strict content filtering compliance (DfE Keeping Children Safe in Education).",
      "Campus networks overwhelmed by peak student Wi-Fi traffic during exam periods."
    ],
    solutions: [
      "Automated zero-touch device enrollment for student fleets with strict cloud content filtering.",
      "Robust campus-wide network upgrades with secure segregation between student and administrative networks.",
      "Cost-effective educational Microsoft 365 and Google Workspace administration with enterprise cybersecurity."
    ],
    compliance: ["DfE Cyber Standards", "Cyber Essentials", "GDPR", "EdTech Safeguarding"],
    keyCapabilities: [
      "Student & Faculty Device MDM",
      "High-Bandwidth Campus Wi-Fi 6",
      "Automated Safe Search & Content Guardrails",
      "Cost-Optimized Education Licensing"
    ],
    metrics: [
      { value: "100%", label: "Safeguarding Compliance" },
      { value: "15K+", label: "Student Devices Managed" },
      { value: "99.95%", label: "Campus Network Availability" }
    ]
  }
];
