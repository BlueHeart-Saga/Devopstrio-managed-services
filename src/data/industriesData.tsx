import type { ReactNode } from "react";
import Link from "next/link";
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
  challenges: ReactNode[];
  solutions: ReactNode[];
  compliance: string[];
  keyCapabilities: ReactNode[];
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
    heroHeadline: "Managed IT Services for Financial Services",
    heroSubheadline: "Protect capital markets, digital banking apps, and high-frequency platforms with round-the-clock SOC defense, PCI-DSS Level 1 compliance, and 99.999% SLA availability.",
    image: "/webp/assets/Industries/banking-finance.webp",
    btnText: "Explore Banking Solutions",
    slaTag: "99.999% Financial SLA",
    highlights: ["PCI-DSS Level 1", "FCA Regulatory Audits", "Sub-ms Latency", "Immutable Vaults"],
    challenges: [
      "Strict regulatory oversight requiring audited encryption, zero-loss transaction logs, and continuous SOC containment.",
      "Sophisticated spear-phishing, ransomware, and volumetric DDoS attacks aimed at payment gateways.",
      <>{"Legacy mainframe infrastructure coupled with modern "}<Link href="/cloud-migration-managed-services" className="contextual-internal-link">{"hybrid cloud migration"}</Link>{" friction."}</>,
      "Strict operational resilience mandates with near-zero RTO/RPO expectations."
    ],
    solutions: [
      <>{"Dedicated "}<Link href="/devops-managed-services" className="contextual-internal-link">{"DevSecOps"}</Link>{" & "}<Link href="/sre-observability-managed-services" className="contextual-internal-link">{"SRE pods"}</Link>{" monitoring core transaction rails 24/7/365."}</>,
      <>{"Automated continuous "}<Link href="/compliance-and-audits-managed-services" className="contextual-internal-link">{"compliance enforcement"}</Link>{" mapped to FCA guidelines and ISO 27001."}</>,
      <>{"Immutable multi-region "}<Link href="/backup-disaster-recovery-managed-services" className="contextual-internal-link">{"cloud backup vaults"}</Link>{" ensuring rapid recovery even in extreme disaster scenarios."}</>,
      <><Link href="/zero-trust-security-managed-services" className="contextual-internal-link">{"Zero-Trust Network Access (ZTNA)"}</Link>{" and hardware-backed MFA across all remote trading environments."}</>
    ],
    compliance: ["FCA UK", "PCI-DSS Level 1", "SOC 2 Type II", "ISO 27001", "GDPR / DPA 2018"],
    keyCapabilities: [
      "Sub-millisecond Transaction Routing",
      <>{"Air-Gapped "}<Link href="/backup-disaster-recovery-managed-services" className="contextual-internal-link">{"Backup Vaults"}</Link></>,
      <>{"24/7 Human-Led "}<Link href="/detection-response-managed-services" className="contextual-internal-link">{"MDR & Threat Hunting"}</Link></>,
      "Confidential Compute Enclaves",
      <>{"Automated "}<Link href="/compliance-and-audits-managed-services" className="contextual-internal-link">{"Audit Trail Generation"}</Link></>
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
    heroHeadline: "Managed IT Services for Healthcare",
    heroSubheadline: "Deliver continuous clinical workflows, secure telehealth platforms, and protect sensitive patient data with proactive 24/7 healthcare IT management.",
    image: "/webp/assets/Industries/healthcare-life-sciences.webp",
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
      <>{"Fully compliant "}<Link href="/azure" className="contextual-internal-link">{"Azure"}</Link>{" Health Cloud and "}<Link href="/aws" className="contextual-internal-link">{"AWS"}</Link>{" for Health managed architectures."}</>,
      <>{"Medical "}<Link href="/device-lifecycle-managed-services" className="contextual-internal-link">{"endpoint lifecycle management"}</Link>{" with zero-touch Intune provisioning for clinical tablets and workstations."}</>,
      <>{"Micro-segmented "}<Link href="/network-managed-services" className="contextual-internal-link">{"clinical networks"}</Link>{" preventing lateral threat movement into patient diagnostic systems."}</>,
      <>{"Guaranteed under 10-minute "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"remote helpdesk"}</Link>{" SLAs directly supporting frontline medical teams."}</>
    ],
    compliance: ["NHS Data Security and Protection Toolkit (DSPT)", "UK GDPR", "Cyber Essentials Plus", "Caldicott Principles", "HIPAA on request (US clients)"],
    keyCapabilities: [
      <><Link href="/zero-trust-security-managed-services" className="contextual-internal-link">{"Zero-Trust Medical Access"}</Link></>,
      "Continuous DICOM/PACS Storage Management",
      <>{"Rapid "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"Clinician Helpdesk"}</Link>{" (< 10 min)"}</>,
      <>{"Automated "}<Link href="/vulnerability-managed-services" className="contextual-internal-link">{"Vulnerability Patching"}</Link></>,
      <><Link href="/draas-managed-services" className="contextual-internal-link">{"Disaster Recovery"}</Link>{" for Clinical Records"}</>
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
    heroHeadline: "Managed IT Services for Retail and E-commerce",
    heroSubheadline: "Scale effortlessly to 500% traffic spikes, eliminate checkout drop-offs, and optimize cloud expenditures with our proactive 24/7 e-commerce engineering.",
    image: "/webp/assets/Industries/retail-e-commerce.webp",
    btnText: "Explore Retail Solutions",
    slaTag: "Zero Downtime Peak",
    highlights: ["Sub-second Auto-scale", "Multi-Region DB", "Global Edge CDN", "FinOps Savings"],
    challenges: [
      "Catastrophic revenue loss during peak shopping events (Black Friday, Cyber Monday, seasonal promotions).",
      <>{"Cart abandonment caused by sluggish page load times and unoptimized "}<Link href="/database-managed-services" className="contextual-internal-link">{"database queries"}</Link>{"."}</>,
      <>{"Spiraling "}<Link href="/multi-cloud-managed-services" className="contextual-internal-link">{"multi-cloud infrastructure"}</Link>{" bills during rapid international catalog expansion."}</>,
      "Card fraud, credential stuffing, and scraper bots overwhelming checkout flows."
    ],
    solutions: [
      <>{"Automated container auto-scaling on "}<Link href="/kubernetes-managed-services" className="contextual-internal-link">{"Kubernetes"}</Link>{" that reacts in milliseconds to real-time traffic spikes."}</>,
      "Global CDN caching with edge compute reducing checkout response times to under 300ms worldwide.",
      <>{"Embedded "}<Link href="/finops-managed-services" className="contextual-internal-link">{"FinOps cost optimization"}</Link>{" ensuring you only pay for compute capacity utilized during seasonal highs."}</>,
      <><Link href="/cloud-security-managed-services" className="contextual-internal-link">{"Managed WAF"}</Link>{" and Cloudflare bot management shielding transaction gateways from malicious automation."}</>
    ],
    compliance: ["PCI-DSS Level 1", "GDPR", "ISO 27001", "SOC 2 Type II"],
    keyCapabilities: [
      "Predictive Auto-Scaling for Sales Events",
      <><Link href="/finops-managed-services" className="contextual-internal-link">{"FinOps Cloud Waste Elimination"}</Link></>,
      "Sub-300ms Global Edge Latency",
      <>{"Active-Active "}<Link href="/database-managed-services" className="contextual-internal-link">{"Multi-Region Databases"}</Link></>,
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
    heroHeadline: "Managed IT Services for Professional Services",
    heroSubheadline: "Safeguard high-stakes client matters, prevent privilege leaks, and maximize fee-earner billable hours with dedicated IT management and Cyber Essentials Plus.",
    image: "/webp/assets/Industries/legal-professional.webp",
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
      <><Link href="/zero-trust-security-managed-services" className="contextual-internal-link">{"Zero-Trust"}</Link>{" workstation and mobile "}<Link href="/device-lifecycle-managed-services" className="contextual-internal-link">{"device management"}</Link>{" powered by "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft 365 E5"}</Link>{" and Intune."}</>,
      <>{"Automated data classification and "}<Link href="/cybersecurity-managed-services" className="contextual-internal-link">{"data loss prevention (DLP)"}</Link>{" preventing unauthorized external file sharing."}</>,
      "Dedicated VIP concierge support providing priority assistance to senior partners and leadership.",
      <><Link href="/cyber-essentials-certification-managed-services" className="contextual-internal-link">{"Cyber Essentials Plus accreditation"}</Link>{" readiness and routine simulated phishing drills."}</>
    ],
    compliance: ["Solicitors Regulation Authority (SRA)", "Cyber Essentials Plus", "ISO 27001", "GDPR"],
    keyCapabilities: [
      "Client Matter Isolation & Access Controls",
      "Encrypted Email & Secure File Portals",
      "Dedicated Partner White-Glove Support",
      <>{"Continuous "}<Link href="/endpoint-security-managed-services" className="contextual-internal-link">{"Device Hardening"}</Link></>,
      <>{"Automated "}<Link href="/backup-disaster-recovery-managed-services" className="contextual-internal-link">{"Regulatory Backup Archive"}</Link></>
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
    heroHeadline: "Managed IT Services for Manufacturing",
    heroSubheadline: "Prevent costly factory line stoppages, secure operational technology (OT) from cyber warfare, and modernize manufacturing systems with certified engineers.",
    image: "/webp/assets/Industries/manufacturing-industrial.webp",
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
      <>{"Purdue Model "}<Link href="/network-managed-services" className="contextual-internal-link">{"network architecture"}</Link>{" isolating critical OT and SCADA environments from business enterprise networks."}</>,
      <>{"Ruggedized "}<Link href="/hybrid-cloud-infrastructure-managed-services" className="contextual-internal-link">{"edge compute management"}</Link>{" ensuring real-time machine telemetry continues even during WAN outages."}</>,
      <>{"Round-the-clock "}<Link href="/server-managed-services" className="contextual-internal-link">{"physical server"}</Link>{" and VMware cluster monitoring with automated hardware failover."}</>,
      <>{"Strict "}<Link href="/draas-managed-services" className="contextual-internal-link">{"Disaster Recovery"}</Link>{" plans guaranteeing plant operations can resume within minutes of an incident."}</>
    ],
    compliance: ["IEC 62443 Industrial Cybersecurity", "ISO 27001", "Cyber Essentials Plus", "NIST CSF"],
    keyCapabilities: [
      <>{"Purdue Model OT "}<Link href="/network-managed-services" className="contextual-internal-link">{"Network Isolation"}</Link></>,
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
    heroHeadline: "Managed IT Services for Technology and SaaS",
    heroSubheadline: "Empower your developer velocity, guarantee 99.99% SaaS uptime, and offload 24/7 on-call rotations to our elite DevOps and SRE team.",
    image: "/webp/assets/Industries/technology-saas.webp",
    btnText: "Explore SaaS Ops",
    slaTag: "99.999% SLA",
    highlights: ["Kubernetes Platform", "ArgoCD GitOps", "Multi-Cloud FinOps", "24/7 SRE Coverage"],
    challenges: [
      <>{"Developer burnout from exhausting 24/7 pager rotations and constant "}<Link href="/cloud-infrastructure-managed-services" className="contextual-internal-link">{"cloud infrastructure"}</Link>{" firefighting."}</>,
      <>{"Slow, manual "}<Link href="/ci-cd-pipeline-managed-services" className="contextual-internal-link">{"deployment pipelines"}</Link>{" introducing production bugs and service degradations."}</>,
      <>{"Unpredictable "}<Link href="/cloud-cost-optimization-managed-services" className="contextual-internal-link">{"cloud bills"}</Link>{" on "}<Link href="/aws" className="contextual-internal-link">{"AWS"}</Link>{" and "}<Link href="/azure" className="contextual-internal-link">{"Azure"}</Link>{" inflating operational costs faster than MRR growth."}</>,
      "Customer enterprise procurement requiring rigorous SOC 2 Type II and ISO 27001 security proofs."
    ],
    solutions: [
      <>{"Turnkey "}<Link href="/platform-engineering-managed-services" className="contextual-internal-link">{"internal developer platforms"}</Link>{" built on "}<Link href="/kubernetes-managed-services" className="contextual-internal-link">{"Kubernetes"}</Link>{", ArgoCD, and "}<Link href="/infrastructure-as-code-managed-services" className="contextual-internal-link">{"Infrastructure as Code"}</Link>{" ("}<Link href="/infrastructure-as-code-managed-services" className="contextual-internal-link">{"Terraform"}</Link>{")."}</>,
      <>{"24/7 follow-the-sun "}<Link href="/sre-observability-managed-services" className="contextual-internal-link">{"SRE team"}</Link>{" managing production incidents with a sub-8-minute response SLA."}</>,
      <>{"Automated "}<Link href="/finops-managed-services" className="contextual-internal-link">{"FinOps governance"}</Link>{" eliminating idle cloud resources and locking in savings plan discounts."}</>,
      <>{"Codified security guardrails (Shift-Left "}<Link href="/devops-managed-services" className="contextual-internal-link">{"DevSecOps"}</Link>{") catching vulnerabilities directly in pull requests."}</>
    ],
    compliance: ["SOC 2 Type II", "ISO 27001", "GDPR", "Cyber Essentials Plus"],
    keyCapabilities: [
      <>{"24/7 Follow-the-Sun "}<Link href="/sre-observability-managed-services" className="contextual-internal-link">{"SRE On-Call"}</Link></>,
      <><Link href="/ci-cd-pipeline-managed-services" className="contextual-internal-link">{"GitOps Automated CI/CD"}</Link>{" (ArgoCD / GitHub Actions)"}</>,
      "Zero-Downtime Blue/Green Deployments",
      <>{"Cost-Aware "}<Link href="/kubernetes-managed-services" className="contextual-internal-link">{"Kubernetes Autoscaling"}</Link></>,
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
    heroHeadline: "Managed IT Services for Logistics",
    heroSubheadline: "Keep distribution centers operating 24/7, connect handheld scanners and vehicle fleets, and prevent dispatch delays with managed IT infrastructure.",
    image: "/webp/assets/Industries/logistics-supply-chain.webp",
    btnText: "Explore Logistics IT",
    slaTag: "Zero Dispatch Delay",
    highlights: ["SD-WAN Failover", "Warehouse Wi-Fi 6", "Fleet Telemetry", "Real-time ERP Uptime"],
    challenges: [
      <>{"Spotty "}<Link href="/network-managed-services" className="contextual-internal-link">{"warehouse Wi-Fi"}</Link>{" causing barcode scanners to disconnect and paralyzing order fulfillment."}</>,
      "Single-point-of-failure internet connections causing costly distribution center standstills.",
      <>{"Real-time fleet tracking and dispatch ERP systems requiring non-stop "}<Link href="/database-managed-services" className="contextual-internal-link">{"database synchronizations"}</Link>{"."}</>
    ],
    solutions: [
      <>{"High-density industrial Wi-Fi 6 design with active cellular failover ("}<Link href="/hybrid-cloud-sd-wan-managed-services" className="contextual-internal-link">{"SD-WAN"}</Link>{") across every distribution depot."}</>,
      <>{"Centralized "}<Link href="/device-lifecycle-managed-services" className="contextual-internal-link">{"device lifecycle management"}</Link>{" and remote configuration for ruggedized Android warehouse scanners."}</>,
      <>{"24/7 "}<Link href="/sre-observability-managed-services" className="contextual-internal-link">{"infrastructure observability"}</Link>{" ensuring enterprise ERP platforms remain responsive around the clock."}</>
    ],
    compliance: ["ISO 27001", "Cyber Essentials Plus", "GDPR"],
    keyCapabilities: [
      <>{"Dual-Carrier "}<Link href="/hybrid-cloud-sd-wan-managed-services" className="contextual-internal-link">{"SD-WAN"}</Link>{" Automated Failover"}</>,
      "Warehouse High-Density Wi-Fi Optimization",
      <>{"Ruggedized Mobile "}<Link href="/device-lifecycle-managed-services" className="contextual-internal-link">{"Device MDM"}</Link></>,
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
    heroHeadline: "Managed IT Services for Education",
    heroSubheadline: "Empower teachers and students with seamless digital learning, robust campus cyber defense, and reliable device lifecycle management.",
    image: "/webp/assets/Industries/education-academia.webp",
    btnText: "Explore Education IT",
    slaTag: "Safe Campus Certified",
    highlights: ["Campus Wi-Fi Scaling", "Content Filtering", "Chromebook / iPad MDM", "Cyber Essentials"],
    challenges: [
      "Managing thousands of student and faculty laptops, tablets, and Chromebooks across multiple campus buildings.",
      "Protecting minors and maintaining strict content filtering compliance (DfE Keeping Children Safe in Education).",
      "Campus networks overwhelmed by peak student Wi-Fi traffic during exam periods."
    ],
    solutions: [
      <>{"Automated zero-touch "}<Link href="/device-lifecycle-managed-services" className="contextual-internal-link">{"device enrollment"}</Link>{" for student fleets with strict cloud content filtering."}</>,
      <>{"Robust campus-wide "}<Link href="/network-managed-services" className="contextual-internal-link">{"network upgrades"}</Link>{" with secure segregation between student and administrative networks."}</>,
      <>{"Cost-effective educational "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft 365"}</Link>{" and Google Workspace administration with "}<Link href="/cybersecurity-managed-services" className="contextual-internal-link">{"enterprise cybersecurity"}</Link>{"."}</>
    ],
    compliance: ["DfE Cyber Standards", "Cyber Essentials", "GDPR", "EdTech Safeguarding"],
    keyCapabilities: [
      <>{"Student & Faculty "}<Link href="/device-lifecycle-managed-services" className="contextual-internal-link">{"Device MDM"}</Link></>,
      <>{"High-Bandwidth "}<Link href="/network-managed-services" className="contextual-internal-link">{"Campus Wi-Fi"}</Link>{" 6"}</>,
      "Automated Safe Search & Content Guardrails",
      "Cost-Optimized Education Licensing"
    ],
    metrics: [
      { value: "100%", label: "Safeguarding Compliance" },
      { value: "15K+", label: "Student Devices Managed" },
      { value: "99.95%", label: "Campus Network Availability" }
    ]
  },
  {
    id: "public-sector",
    slug: "public-sector",
    category: "PUBLIC SECTOR & GOVERNMENT",
    name: "Public Sector & Government",
    seoTitle: "Public Sector Managed IT Services | Devopstrio",
    seoDescription: "Managed IT services for public sector organisations, with secure cloud, user support and resilient infrastructure. Talk to Devopstrio.",
    tagline: "Sovereign UK cloud architectures, G-Cloud alignment, and certified cyber defense for government bodies and local authorities.",
    heroHeadline: "Managed IT Services for the Public Sector",
    heroSubheadline: "Deliver citizen-first public services with sovereign UK data governance, OFFICIAL-SENSITIVE compliance, and proactive 24/7 UK-based security operations.",
    image: "/webp/assets/Industries/public-sector-government.webp",
    btnText: "Explore Public Sector IT",
    slaTag: "UK Sovereign Data",
    highlights: ["UK Sovereign Cloud", "Cyber Essentials Plus", "Crown Commercial Aligned", "24/7 UK-Based SOC"],
    challenges: [
      "Strict data sovereignty mandates requiring all citizen information to reside and be managed exclusively within the UK.",
      "Legacy on-premises systems hindering digital transformation and citizen service delivery.",
      "Sophisticated nation-state cyber threats targeting local authority and governmental networks."
    ],
    solutions: [
      <>{"Sovereign UK "}<Link href="/hosting-managed-services" className="contextual-internal-link">{"data center hosting"}</Link>{" with automated "}<Link href="/backup-disaster-recovery-managed-services" className="contextual-internal-link">{"multi-region backup"}</Link>{" across UK South and UK West."}</>,
      <><Link href="/application-modernisation-managed-services" className="contextual-internal-link">{"Modernization of legacy civil service workloads"}</Link>{" into containerized, secure digital platforms."}</>,
      <>{"Continuous 24/7 UK-based "}<Link href="/detection-response-managed-services" className="contextual-internal-link">{"SOC monitoring"}</Link>{", "}<Link href="/zero-trust-security-managed-services" className="contextual-internal-link">{"zero-trust access control"}</Link>{", and proactive "}<Link href="/detection-response-managed-services" className="contextual-internal-link">{"threat hunting"}</Link>{"."}</>
    ],
    compliance: ["Cyber Essentials Plus", "UK GDPR", "ISO 27001", "NCSC CAF Aligned"],
    keyCapabilities: [
      "UK Sovereign Data Residency",
      "G-Cloud Aligned Deployments",
      "Citizen Portal High Availability",
      <><Link href="/zero-trust-security-managed-services" className="contextual-internal-link">{"Zero-Trust"}</Link>{" Public "}<Link href="/network-managed-services" className="contextual-internal-link">{"Network Segregation"}</Link></>
    ],
    metrics: [
      { value: "100%", label: "UK Data Sovereignty" },
      { value: "99.99%", label: "Citizen Service Uptime" },
      { value: "< 15 Min", label: "P1 Incident Containment" }
    ]
  },
  {
    id: "media-entertainment",
    slug: "media-entertainment",
    category: "MEDIA & ENTERTAINMENT",
    name: "Media, Entertainment & Creative",
    seoTitle: "Media & Entertainment Managed IT Services | Devopstrio",
    seoDescription: "High-throughput storage pipelines, remote editing rigs, and cloud rendering infrastructure for media production studios, broadcasters, and agencies.",
    tagline: "Ultra-fast media pipelines, multi-petabyte NVMe storage, and cloud GPU rendering infrastructure for broadcast and production.",
    heroHeadline: "Managed IT Services for Media and Entertainment",
    heroSubheadline: "Accelerate post-production, enable remote 4K/8K editing rigs, and eliminate ingest bottlenecks with dedicated media cloud engineering.",
    image: "/webp/assets/Industries/media-entertainment.webp",
    btnText: "Explore Media Solutions",
    slaTag: "Zero Ingest Latency",
    highlights: ["4K/8K Remote Rigs", "Multi-Petabyte Storage", "Cloud Render Bursting", "TPN Security Aligned"],
    challenges: [
      <>{"Terabyte-scale raw video files overwhelming "}<Link href="/network-managed-services" className="contextual-internal-link">{"local networks"}</Link>{" and slowing down collaborative editing workflows."}</>,
      "Creative talent distributed across global time zones needing low-latency remote access to editing workstations.",
      "Content piracy risks and intellectual property leaks during pre-release production stages."
    ],
    solutions: [
      <>{"Dedicated ultra-high-speed NVMe "}<Link href="/infrastructure-managed-services" className="contextual-internal-link">{"shared storage architectures"}</Link>{" with automated cold-tier archiving."}</>,
      <>{"Zero-latency "}<Link href="/cloud-infrastructure-managed-services" className="contextual-internal-link">{"virtual creative desktop instances"}</Link>{" with dedicated GPU passthrough for editors and animators."}</>,
      "Air-gapped production zones, watermarking guardrails, and encrypted transport aligned with TPN guidelines."
    ],
    compliance: ["TPN Aligned", "UK GDPR", "Cyber Essentials Plus", "ISO 27001"],
    keyCapabilities: [
      "High-Bandwidth Media Asset Management",
      "GPU Cloud Workstations for Remote Editors",
      "Elastic Render-Farm Bursting",
      <>{"Production "}<Link href="/network-managed-services" className="contextual-internal-link">{"Network Security Isolation"}</Link></>
    ],
    metrics: [
      { value: "10Gbps+", label: "Studio Storage Throughput" },
      { value: "99.99%", label: "Broadcast Platform Uptime" },
      { value: "0", label: "Pre-Release Content Leaks" }
    ]
  },
  {
    id: "energy-utilities",
    slug: "energy-utilities",
    category: "ENERGY & UTILITIES",
    name: "Energy, Utilities & Cleantech",
    seoTitle: "Managed IT for Energy & Utilities | Devopstrio",
    seoDescription: "Managed IT for energy and utility firms. Support critical systems with secure infrastructure, monitoring and recovery planning. Talk to us.",
    tagline: "Mission-critical IT resilience, field IoT telemetry, and regulatory compliance for modern energy and utilities grids.",
    heroHeadline: "Managed IT Services for Energy and Utilities",
    heroSubheadline: "Safeguard distributed grid telemetry, ensure continuous billing operations, and defend critical utility systems with 24/7 proactive engineering.",
    image: "/webp/assets/Industries/energy-utilities-cleantech.webp",
    btnText: "Explore Energy IT",
    slaTag: "Critical Infrastructure SLA",
    highlights: ["SCADA/IoT Telemetry", "Dual-Zone Active-Active", "Continuous Billing Ops", "NIS Directive Aligned"],
    challenges: [
      "Critical National Infrastructure mandates requiring permanent resilience against severe cyber attacks.",
      "Connecting thousands of distributed renewable assets (solar, wind, storage) across remote geographic regions.",
      "Legacy utility billing systems struggling to process high-frequency smart meter telemetry feeds."
    ],
    solutions: [
      <>{"Air-gapped "}<Link href="/remote-monitoring-managed-services" className="contextual-internal-link">{"operational technology (OT) monitoring"}</Link>{" with unidirectional security gateways."}</>,
      <>{"Resilient edge IoT collectors feeding scalable "}<Link href="/cloud-data-platform-managed-services" className="contextual-internal-link">{"cloud analytics pipelines"}</Link>{" for real-time grid balancing."}</>,
      <>{"Automated active-active multi-region "}<Link href="/draas-managed-services" className="contextual-internal-link">{"cloud disaster recovery"}</Link>{" ensuring zero downtime for customer portals."}</>
    ],
    compliance: ["NIS Directive Aligned", "ISO 27001", "Cyber Essentials Plus", "UK GDPR"],
    keyCapabilities: [
      "Critical National Infrastructure Hardening",
      <>{"Real-Time "}<Link href="/cloud-data-platform-managed-services" className="contextual-internal-link">{"Smart Meter Data Pipelines"}</Link></>,
      <>{"Multi-Region Active-Active "}<Link href="/cloud-architecture-review-managed-services" className="contextual-internal-link">{"Cloud Architecture"}</Link></>,
      "24/7 Incident War Room Coverage"
    ],
    metrics: [
      { value: "99.999%", label: "Grid Telemetry Uptime" },
      { value: "< 5 Min", label: "Anomaly Containment" },
      { value: "100%", label: "NIS Compliance Rating" }
    ]
  },
  {
    id: "construction-engineering",
    slug: "construction-engineering",
    category: "CONSTRUCTION & REAL ESTATE",
    name: "Construction & Real Estate",
    seoTitle: "Construction & Real Estate Managed IT Services | Devopstrio",
    seoDescription: "Rapid-deployment jobsite connectivity, BIM collaboration platforms, and rugged endpoint management for construction contractors and developers.",
    tagline: "Instant jobsite connectivity, centralized BIM modeling, and ruggedized device support for construction and property firms.",
    heroHeadline: "Managed IT Services for Construction",
    heroSubheadline: "Connect temporary sites in hours with cellular 5G SD-WAN, synchronize multi-gigabyte BIM files seamlessly, and manage field tablets effortlessly.",
    image: "/webp/assets/Industries/construction-real-estate.webp",
    btnText: "Explore Construction IT",
    slaTag: "Instant Site Connect",
    highlights: ["5G Jobsite Rapid Deploy", "BIM 360 Synchronization", "Rugged Mobile Device MDM", "Site CCTV Telemetry"],
    challenges: [
      "Delay-prone wired broadband setups at newly opened construction projects delaying on-site operations.",
      "Huge BIM 3D models and CAD blueprints failing to synchronize reliably over poor site connections.",
      "Lost, stolen, or damaged tablets and laptops compromising project schematics and contractor access."
    ],
    solutions: [
      <>{"Plug-and-play 'Site-in-a-Box' 5G "}<Link href="/hybrid-cloud-sd-wan-managed-services" className="contextual-internal-link">{"SD-WAN"}</Link>{" units providing secure, multi-carrier connectivity within 24 hours."}</>,
      "Cloud file optimization and local caching servers ensuring fast rendering of Autodesk and Revit files.",
      <>{"Centralized "}<Link href="/device-lifecycle-managed-services" className="contextual-internal-link">{"Mobile Device Management (MDM)"}</Link>{" with automated remote wipe for lost field hardware."}</>
    ],
    compliance: ["Cyber Essentials Plus", "UK GDPR", "ISO 27001", "BSI PAS 1192 Aligned"],
    keyCapabilities: [
      "Jobsite Rapid Cellular Broadband (5G/LTE)",
      "BIM Cloud Collaboration Architecture",
      <>{"Field Ruggedized "}<Link href="/device-lifecycle-managed-services" className="contextual-internal-link">{"Tablet Management"}</Link></>,
      <>{"Contractor "}<Link href="/zero-trust-security-managed-services" className="contextual-internal-link">{"Zero-Trust Network Access"}</Link></>
    ],
    metrics: [
      { value: "< 24 Hrs", label: "New Site Turn-Up Time" },
      { value: "99.95%", label: "Jobsite Network Reliability" },
      { value: "100%", label: "Remote Data Wipe Guarantee" }
    ]
  },
  {
    id: "non-profit-charities",
    slug: "non-profit-charities",
    category: "NON-PROFIT & THIRD SECTOR",
    name: "Non-Profit & Third Sector",
    seoTitle: "IT Support for Charities & Non-Profits | Devopstrio",
    seoDescription: "Managed IT support for charities and non-profits. Protect donor data, support staff and volunteers, and keep IT costs predictable.",
    tagline: "Maximize non-profit technology grants, protect donor records, and empower volunteers with cost-effective managed IT.",
    heroHeadline: "Managed IT Services for Charities",
    heroSubheadline: "Unlock free and discounted Microsoft 365 cloud grants, protect donor and volunteer data under UK GDPR, and keep remote charity teams fully supported.",
    image: "/webp/assets/Industries/non-profit-third-sector.webp",
    btnText: "Explore Non-Profit IT",
    slaTag: "Non-Profit Grant Optimized",
    highlights: ["M365 Grant Maximization", "Donor Record Encryption", "Volunteer Endpoint Care", "Budget-Friendly Support"],
    challenges: [
      "Tight operational budgets forcing charities to run on insecure consumer-grade technology.",
      "Underutilization of available Microsoft and cloud non-profit grant allocations and free licenses.",
      "High volunteer turnover leading to orphan accounts and data leakage of confidential donor records."
    ],
    solutions: [
      <>{"Grant-optimized licensing architecture securing free "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft 365 Business Premium"}</Link>{" allocations for eligible charities."}</>,
      "Automated volunteer onboarding/offboarding workflows preventing unauthorized data retention.",
      <>{"Enterprise-grade "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"email security"}</Link>{", anti-phishing protection, and multi-factor authentication scaled for non-profit budgets."}</>
    ],
    compliance: ["Charity Commission Guidelines", "Cyber Essentials", "UK GDPR", "PCI-DSS for Donations"],
    keyCapabilities: [
      "Non-Profit Cloud Grant Maximization",
      "Donor CRM Security & UK GDPR Compliance",
      <>{"Flexible "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"Remote Staff & Volunteer Support"}</Link></>,
      <>{"Cost-Controlled "}<Link href="/pricing" className="contextual-internal-link">{"Predictable Monthly Retainers"}</Link></>
    ],
    metrics: [
      { value: "£10K+", label: "Avg Annual Grant Savings" },
      { value: "100%", label: "Donor Record Protection" },
      { value: "< 8 Min", label: "Helpdesk Response Speed" }
    ]
  }
];
