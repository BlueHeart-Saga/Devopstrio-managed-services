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
  },
  {
    id: "public-sector",
    slug: "public-sector",
    category: "PUBLIC SECTOR & GOVERNMENT",
    name: "Public Sector & Government",
    seoTitle: "Public Sector & Government Managed IT Services | Devopstrio",
    seoDescription: "Crown Commercial Service aligned cloud and managed IT services for UK public sector bodies. Sovereign UK data residency, official-sensitive frameworks, and 24/7 SOC defense.",
    tagline: "Sovereign UK cloud architectures, G-Cloud alignment, and certified cyber defense for government bodies and local authorities.",
    heroHeadline: "Sovereign Cloud & Managed IT for UK Public Sector",
    heroSubheadline: "Deliver citizen-first public services with sovereign UK data governance, OFFICIAL-SENSITIVE compliance, and proactive 24/7 UK-based security operations.",
    image: "/assets/industries/Government-and-Public-Sector.webp",
    btnText: "Explore Public Sector IT",
    slaTag: "UK Sovereign Data",
    highlights: ["UK Sovereign Cloud", "Cyber Essentials Plus", "Crown Commercial Aligned", "24/7 UK-Based SOC"],
    challenges: [
      "Strict data sovereignty mandates requiring all citizen information to reside and be managed exclusively within the UK.",
      "Legacy on-premises systems hindering digital transformation and citizen service delivery.",
      "Sophisticated nation-state cyber threats targeting local authority and governmental networks."
    ],
    solutions: [
      "Sovereign UK data center hosting with automated multi-region backup across UK South and UK West.",
      "Modernization of legacy civil service workloads into containerized, secure digital platforms.",
      "Continuous 24/7 UK-based SOC monitoring, zero-trust access control, and proactive threat hunting."
    ],
    compliance: ["Cyber Essentials Plus", "UK GDPR", "ISO 27001", "NCSC CAF Aligned"],
    keyCapabilities: [
      "UK Sovereign Data Residency",
      "G-Cloud Aligned Deployments",
      "Citizen Portal High Availability",
      "Zero-Trust Public Network Segregation"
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
    heroHeadline: "High-Throughput IT & Cloud Infrastructure for Media Studios",
    heroSubheadline: "Accelerate post-production, enable remote 4K/8K editing rigs, and eliminate ingest bottlenecks with dedicated media cloud engineering.",
    image: "/assets/industries/Media-and-Entertainment.webp",
    btnText: "Explore Media Solutions",
    slaTag: "Zero Ingest Latency",
    highlights: ["4K/8K Remote Rigs", "Multi-Petabyte Storage", "Cloud Render Bursting", "TPN Security Aligned"],
    challenges: [
      "Terabyte-scale raw video files overwhelming local networks and slowing down collaborative editing workflows.",
      "Creative talent distributed across global time zones needing low-latency remote access to editing workstations.",
      "Content piracy risks and intellectual property leaks during pre-release production stages."
    ],
    solutions: [
      "Dedicated ultra-high-speed NVMe shared storage architectures with automated cold-tier archiving.",
      "Zero-latency virtual creative desktop instances with dedicated GPU passthrough for editors and animators.",
      "Air-gapped production zones, watermarking guardrails, and encrypted transport aligned with TPN guidelines."
    ],
    compliance: ["TPN Aligned", "UK GDPR", "Cyber Essentials Plus", "ISO 27001"],
    keyCapabilities: [
      "High-Bandwidth Media Asset Management",
      "GPU Cloud Workstations for Remote Editors",
      "Elastic Render-Farm Bursting",
      "Production Network Security Isolation"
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
    seoTitle: "Energy & Utilities Managed IT Services | Devopstrio",
    seoDescription: "High-resilience cloud infrastructure and IT management for energy providers, renewable grids, and utilities. SCADA telemetry monitoring and 24/7 disaster recovery.",
    tagline: "Mission-critical IT resilience, field IoT telemetry, and regulatory compliance for modern energy and utilities grids.",
    heroHeadline: "Resilient Cloud Operations & Field Telemetry for Energy Grids",
    heroSubheadline: "Safeguard distributed grid telemetry, ensure continuous billing operations, and defend critical utility systems with 24/7 proactive engineering.",
    image: "/assets/industries/glassic-energy.jpg",
    btnText: "Explore Energy IT",
    slaTag: "Critical Infrastructure SLA",
    highlights: ["SCADA/IoT Telemetry", "Dual-Zone Active-Active", "Continuous Billing Ops", "NIS Directive Aligned"],
    challenges: [
      "Critical National Infrastructure mandates requiring permanent resilience against severe cyber attacks.",
      "Connecting thousands of distributed renewable assets (solar, wind, storage) across remote geographic regions.",
      "Legacy utility billing systems struggling to process high-frequency smart meter telemetry feeds."
    ],
    solutions: [
      "Air-gapped operational technology (OT) monitoring with unidirectional security gateways.",
      "Resilient edge IoT collectors feeding scalable cloud analytics pipelines for real-time grid balancing.",
      "Automated active-active multi-region cloud disaster recovery ensuring zero downtime for customer portals."
    ],
    compliance: ["NIS Directive Aligned", "ISO 27001", "Cyber Essentials Plus", "UK GDPR"],
    keyCapabilities: [
      "Critical National Infrastructure Hardening",
      "Real-Time Smart Meter Data Pipelines",
      "Multi-Region Active-Active Cloud Architecture",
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
    heroHeadline: "Rapid Site Connectivity & Collaborative IT for Construction",
    heroSubheadline: "Connect temporary sites in hours with cellular 5G SD-WAN, synchronize multi-gigabyte BIM files seamlessly, and manage field tablets effortlessly.",
    image: "/assets/industries/glassic-manufacturing.jpg",
    btnText: "Explore Construction IT",
    slaTag: "Instant Site Connect",
    highlights: ["5G Jobsite Rapid Deploy", "BIM 360 Synchronization", "Rugged Mobile Device MDM", "Site CCTV Telemetry"],
    challenges: [
      "Delay-prone wired broadband setups at newly opened construction projects delaying on-site operations.",
      "Huge BIM 3D models and CAD blueprints failing to synchronize reliably over poor site connections.",
      "Lost, stolen, or damaged tablets and laptops compromising project schematics and contractor access."
    ],
    solutions: [
      "Plug-and-play 'Site-in-a-Box' 5G SD-WAN units providing secure, multi-carrier connectivity within 24 hours.",
      "Cloud file optimization and local caching servers ensuring fast rendering of Autodesk and Revit files.",
      "Centralized Mobile Device Management (MDM) with automated remote wipe for lost field hardware."
    ],
    compliance: ["Cyber Essentials Plus", "UK GDPR", "ISO 27001", "BSI PAS 1192 Aligned"],
    keyCapabilities: [
      "Jobsite Rapid Cellular Broadband (5G/LTE)",
      "BIM Cloud Collaboration Architecture",
      "Field Ruggedized Tablet Management",
      "Contractor Zero-Trust Network Access"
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
    seoTitle: "Charity & Non-Profit Managed IT Support | Devopstrio",
    seoDescription: "Cost-optimized managed IT services and cloud solutions for UK charities, social enterprises, and non-profits. Maximizing Microsoft grant funding and donor security.",
    tagline: "Maximize non-profit technology grants, protect donor records, and empower volunteers with cost-effective managed IT.",
    heroHeadline: "Affordable, Secure Managed IT for Charities & Non-Profits",
    heroSubheadline: "Unlock free and discounted Microsoft 365 cloud grants, protect donor and volunteer data under UK GDPR, and keep remote charity teams fully supported.",
    image: "/assets/industries/glassic-education.jpg",
    btnText: "Explore Non-Profit IT",
    slaTag: "Non-Profit Grant Optimized",
    highlights: ["M365 Grant Maximization", "Donor Record Encryption", "Volunteer Endpoint Care", "Budget-Friendly Support"],
    challenges: [
      "Tight operational budgets forcing charities to run on insecure consumer-grade technology.",
      "Underutilization of available Microsoft and cloud non-profit grant allocations and free licenses.",
      "High volunteer turnover leading to orphan accounts and data leakage of confidential donor records."
    ],
    solutions: [
      "Grant-optimized licensing architecture securing free Microsoft 365 Business Premium allocations for eligible charities.",
      "Automated volunteer onboarding/offboarding workflows preventing unauthorized data retention.",
      "Enterprise-grade email security, anti-phishing protection, and multi-factor authentication scaled for non-profit budgets."
    ],
    compliance: ["Charity Commission Guidelines", "Cyber Essentials", "UK GDPR", "PCI-DSS for Donations"],
    keyCapabilities: [
      "Non-Profit Cloud Grant Maximization",
      "Donor CRM Security & UK GDPR Compliance",
      "Flexible Remote Staff & Volunteer Support",
      "Cost-Controlled Predictable Monthly Retainers"
    ],
    metrics: [
      { value: "£10K+", label: "Avg Annual Grant Savings" },
      { value: "100%", label: "Donor Record Protection" },
      { value: "< 8 Min", label: "Helpdesk Response Speed" }
    ]
  }
];
