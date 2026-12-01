export interface MegaMenuGroup {
  title: string;
  tagline: string;
  items: {
    name: string;
    href: string;
    description: string;
    badge?: string;
  }[];
}

export const managedServicesMegaMenu: MegaMenuGroup[] = [
  {
    title: "IT Management",
    tagline: "End-to-end workplace technology & user support",
    items: [
      {
        name: "Managed IT Services",
        href: "/it-managed-services",
        description: "Full-scale proactive IT operations, maintenance & user management.",
        badge: "Core",
      },
      {
        name: "IT Support Services",
        href: "/it-support-managed-services",
        description: "Responsive 24/7 technical assistance and ticketing with rapid SLAs.",
      },
      {
        name: "Outsourced IT Support",
        href: "/outsourced-it-support-managed-services",
        description: "Complete replacement or augmentation of internal IT departments.",
      },
      {
        name: "Co-Managed IT Services",
        href: "/co-managed-it-managed-services",
        description: "Extra capacity, tooling & out-of-hours cover for your in-house IT team.",
      },
      {
        name: "Remote Monitoring & Management",
        href: "/remote-monitoring-managed-services",
        description: "24/7 device monitoring, automated patching & self-healing fixes.",
      },
      {
        name: "Device Lifecycle Management",
        href: "/device-lifecycle-managed-services",
        description: "Procurement, MDM configuration, patching & secure disposal.",
      },
    ],
  },
  {
    title: "Cloud & Platforms",
    tagline: "Multi-cloud architecture, governance & FinOps",
    items: [
      {
        name: "Managed Cloud Services",
        href: "/multi-cloud",
        description: "Unified operations across AWS, Microsoft Azure & Google Cloud.",
        badge: "Popular",
      },
      {
        name: "Azure Managed Services",
        href: "/azure-managed-services",
        description: "Certified Microsoft Azure administration, governance & optimization.",
      },
      {
        name: "AWS Managed Services",
        href: "/aws-managed-services",
        description: "Enterprise Amazon Web Services scaling, backups & resilience.",
      },
      {
        name: "Google Cloud Managed Services",
        href: "/gcp-managed-services",
        description: "GCP architecture, BigQuery infrastructure & container operations.",
      },
      {
        name: "Microsoft 365 Management",
        href: "/microsoft-365-managed-services",
        description: "Intune, Entra ID, Exchange, SharePoint & Defender security.",
      },
      {
        name: "Managed FinOps",
        href: "/finops-managed-services",
        description: "Cloud cost optimization, waste elimination & budget forecasting.",
        badge: "Save 20–40%",
      },
    ],
  },
  {
    title: "Cybersecurity",
    tagline: "Proactive threat defense, SOC & compliance",
    items: [
      {
        name: "Managed Cybersecurity",
        href: "/cybersecurity-managed-services",
        description: "Comprehensive enterprise security posture & Zero-Trust controls.",
        badge: "Essential",
      },
      {
        name: "Managed Detection & Response",
        href: "/detection-response-managed-services",
        description: "24/7 SOC surveillance, telemetry correlation & instant containment.",
      },
      {
        name: "Cyber Essentials Certification",
        href: "/cyber-essentials-certification-managed-services",
        description: "UK government accredited Cyber Essentials & Plus readiness audit.",
        badge: "UK Accredited",
      },
      {
        name: "Vulnerability Management",
        href: "/vulnerability-managed-services",
        description: "Continuous vulnerability scanning, triage & automated remediation.",
      },
      {
        name: "Security Audit & Assessment",
        href: "/request-it-assessment",
        description: "Independent IT posture review, penetration testing & compliance gaps.",
      },
    ],
  },
  {
    title: "DevOps & SRE",
    tagline: "Platform engineering, CI/CD & 99.99% uptime",
    items: [
      {
        name: "Managed DevOps Services",
        href: "/devops-managed-services",
        description: "Modern GitOps workflows, deployment automation & platform ops.",
        badge: "Flagship",
      },
      {
        name: "Kubernetes Management",
        href: "/kubernetes-managed-services",
        description: "Production EKS, AKS, GKE provisioning, autoscaling & zero downtime.",
      },
      {
        name: "CI/CD Pipeline Management",
        href: "/ci-cd-pipeline-managed-services",
        description: "Automated test & release pipelines for rapid, safe engineering.",
      },
      {
        name: "Infrastructure as Code (IaC)",
        href: "/infrastructure-as-code-managed-services",
        description: "Terraform, OpenTofu, Ansible & CloudFormation automation.",
      },
      {
        name: "SRE & Observability",
        href: "/sre-observability-managed-services",
        description: "Telemetry, SLOs/SLIs, error budgeting & 24/7 incident response.",
      },
    ],
  },
  {
    title: "Infrastructure & Continuity",
    tagline: "Resilient systems, networks & disaster recovery",
    items: [
      {
        name: "Server Management",
        href: "/server-managed-services",
        description: "Linux & Windows fleet provisioning, hardening, patching & metrics.",
      },
      {
        name: "Network Management",
        href: "/network-managed-services",
        description: "SD-WAN, enterprise firewalls, secure VPNs & wireless networks.",
      },
      {
        name: "Database Management",
        href: "/database-managed-services",
        description: "PostgreSQL, MySQL, SQL Server & NoSQL HA tuning and DBA support.",
      },
      {
        name: "Backup & Disaster Recovery",
        href: "/backup-disaster-recovery-managed-services",
        description: "Immutable cloud backups, failover replication & strict RTO/RPO SLAs.",
        badge: "RTO < 1h",
      },
    ],
  },
  {
    title: "AI & Automation Ops",
    tagline: "Next-gen operations for modern AI workloads",
    items: [
      {
        name: "Managed AI Operations",
        href: "/ai-operations-managed-services",
        description: "Operational management for enterprise generative AI & LLM stacks.",
        badge: "New",
      },
      {
        name: "AI Infrastructure Management",
        href: "/ai-operations-managed-services",
        description: "GPU cluster provisioning, vector database scaling & high-throughput IO.",
      },
      {
        name: "AI Model Monitoring",
        href: "/ai-operations-managed-services",
        description: "Drift detection, latency observability & guardrail telemetry.",
      },
    ],
  },
];

export const consultingLinks = [
  {
    name: "Cloud Strategy & Architecture",
    href: "/multi-cloud",
    description: "Multi-cloud roadmaps, modernization & cloud migration planning.",
  },
  {
    name: "IT Infrastructure Assessment",
    href: "/request-it-assessment",
    description: "Holistic health audit of your servers, networks & endpoints.",
  },
  {
    name: "DevOps Transformation",
    href: "/devops-managed-services",
    description: "Accelerate software delivery with modern engineering culture & tooling.",
  },
  {
    name: "Cybersecurity & Risk Audit",
    href: "/request-it-assessment",
    description: "Identify compliance gaps, threat vulnerabilities & defense roadmap.",
  },
  {
    name: "Cloud Cost Optimization (FinOps)",
    href: "/finops-managed-services",
    description: "Pinpoint architectural waste and renegotiate cloud commitments.",
  },
  {
    name: "Virtual CIO (vCIO) & Strategy",
    href: "/request-consultation",
    description: "Executive technology leadership and digital transformation guidance.",
  },
];

export const supportLinks = [
  {
    name: "Technical Support Overview",
    href: "/it-support-managed-services",
    description: "Overview of tier 1 through tier 4 managed technical support services.",
  },
  {
    name: "24/7 Remote Technical Support",
    href: "/it-support-managed-services",
    description: "Immediate global remote support via encrypted agent connections.",
  },
  {
    name: "Onsite Technical Support",
    href: "/outsourced-it-support-managed-services",
    description: "Scheduled and emergency field engineers across London and regional UK.",
  },
  {
    name: "Incident & Outage Management",
    href: "/sre-observability-managed-services",
    description: "Structured P1-P4 triage, root-cause analysis & blameless postmortems.",
  },
  {
    name: "Patching & Fleet Maintenance",
    href: "/server-managed-services",
    description: "Automated out-of-hours operating system & third-party vulnerability patching.",
  },
];

export const industryLinks = [
  { name: "Banking & Financial Services", href: "/industries/financial-services", desc: "FCA, PCI-DSS compliance & 24/7 SOC defense." },
  { name: "Legal & Professional Services", href: "/industries/professional-services", desc: "Confidential client data protection & 99.99% uptime." },
  { name: "Public Sector & Government", href: "/industries/public-sector", desc: "Sovereign UK data residency & G-Cloud alignment." },
  { name: "Non-Profit & Third Sector", href: "/industries/non-profit-charities", desc: "M365 non-profit grant optimization & donor defense." },
  { name: "Education & Academia", href: "/industries/education", desc: "Campus networks, student device MDM & safe access." },
  { name: "Healthcare & Life Sciences", href: "/industries/healthcare", desc: "Patient data protection, NHS DSPT & UK GDPR." },
  { name: "Technology & SaaS", href: "/industries/technology-software", desc: "Scalable cloud-native platforms & DevSecOps." },
  { name: "Retail & E-Commerce", href: "/industries/retail-ecommerce", desc: "Zero downtime during peak seasonal sales." },
  { name: "Media, Entertainment & Creative", href: "/industries/media-entertainment", desc: "Ultra-fast media pipelines & remote editing rigs." },
  { name: "Manufacturing & Industrial", href: "/industries/manufacturing", desc: "Industrial IoT & shop-floor network continuity." },
  { name: "Logistics & Supply Chain", href: "/industries/logistics-transportation", desc: "Depot SD-WAN failover & real-time fleet telemetry." },
  { name: "Energy, Utilities & Cleantech", href: "/industries/energy-utilities", desc: "Critical national infrastructure resilience & SCADA." },
  { name: "Construction & Real Estate", href: "/industries/construction-engineering", desc: "Rapid 5G jobsite connectivity & BIM cloud collaboration." },
];

export const solutionsBySizeLinks = [
  { name: "Startups", href: "/service-finder?tier=startup", desc: "Lean, secure cloud foundations without heavy overhead." },
  { name: "SMEs", href: "/service-finder?tier=sme", desc: "Complete outsourced IT & cloud management for growing teams." },
  { name: "Mid-Market", href: "/service-finder?tier=mid-market", desc: "Co-managed IT augmenting your internal technical team." },
  { name: "Enterprise", href: "/service-finder?tier=enterprise", desc: "Dedicated global SRE pods, multi-cloud & 24/7 SOC." },
];
