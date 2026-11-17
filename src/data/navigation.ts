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
        href: "/managed-services/managed-it-services",
        description: "Full-scale proactive IT operations, maintenance & user management.",
        badge: "Core",
      },
      {
        name: "IT Support Services",
        href: "/managed-services/it-support-services",
        description: "Responsive 24/7 technical assistance and ticketing with rapid SLAs.",
      },
      {
        name: "Outsourced IT Support",
        href: "/managed-services/outsourced-it-support",
        description: "Complete replacement or augmentation of internal IT departments.",
      },
      {
        name: "IT Helpdesk Support",
        href: "/managed-services/it-helpdesk-support",
        description: "Multi-tier L1-L3 remote user troubleshooting & ticket resolution.",
      },
      {
        name: "Device Lifecycle Management",
        href: "/managed-services/device-lifecycle-management",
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
        href: "/managed-services/managed-cloud",
        description: "Unified operations across AWS, Microsoft Azure & Google Cloud.",
        badge: "Popular",
      },
      {
        name: "Azure Managed Services",
        href: "/managed-services/azure-managed-services",
        description: "Certified Microsoft Azure administration, governance & optimization.",
      },
      {
        name: "AWS Managed Services",
        href: "/managed-services/aws-managed-services",
        description: "Enterprise Amazon Web Services scaling, backups & resilience.",
      },
      {
        name: "Google Cloud Managed Services",
        href: "/managed-services/google-cloud-managed-services",
        description: "GCP architecture, BigQuery infrastructure & container operations.",
      },
      {
        name: "Microsoft 365 Management",
        href: "/managed-services/microsoft-365-management",
        description: "Intune, Entra ID, Exchange, SharePoint & Defender security.",
      },
      {
        name: "Managed FinOps",
        href: "/managed-services/managed-finops",
        description: "Cloud cost optimization, waste elimination & budget forecasting.",
        badge: "Save 30%+",
      },
    ],
  },
  {
    title: "Cybersecurity",
    tagline: "Proactive threat defense, SOC & compliance",
    items: [
      {
        name: "Managed Cybersecurity",
        href: "/managed-services/managed-cybersecurity",
        description: "Comprehensive enterprise security posture & Zero-Trust controls.",
        badge: "Essential",
      },
      {
        name: "Managed Detection & Response",
        href: "/managed-services/managed-detection-response",
        description: "24/7 SOC surveillance, telemetry correlation & instant containment.",
      },
      {
        name: "Cyber Essentials Certification",
        href: "/managed-services/cyber-essentials-certification",
        description: "UK government accredited Cyber Essentials & Plus readiness audit.",
        badge: "UK Accredited",
      },
      {
        name: "Vulnerability Management",
        href: "/managed-services/vulnerability-management",
        description: "Continuous vulnerability scanning, triage & automated remediation.",
      },
      {
        name: "Security Audit & Assessment",
        href: "/consulting/cybersecurity-audit",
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
        href: "/managed-services/managed-devops",
        description: "Modern GitOps workflows, deployment automation & platform ops.",
        badge: "Flagship",
      },
      {
        name: "Kubernetes Management",
        href: "/managed-services/kubernetes-management",
        description: "Production EKS, AKS, GKE provisioning, autoscaling & zero downtime.",
      },
      {
        name: "CI/CD Pipeline Management",
        href: "/managed-services/cicd-pipeline-management",
        description: "Automated test & release pipelines for rapid, safe engineering.",
      },
      {
        name: "Infrastructure as Code (IaC)",
        href: "/managed-services/infrastructure-as-code",
        description: "Terraform, OpenTofu, Ansible & CloudFormation automation.",
      },
      {
        name: "SRE & Observability",
        href: "/managed-services/sre-observability",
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
        href: "/managed-services/server-management",
        description: "Linux & Windows fleet provisioning, hardening, patching & metrics.",
      },
      {
        name: "Network Management",
        href: "/managed-services/network-management",
        description: "SD-WAN, enterprise firewalls, secure VPNs & wireless networks.",
      },
      {
        name: "Database Management",
        href: "/managed-services/database-management",
        description: "PostgreSQL, MySQL, SQL Server & NoSQL HA tuning and DBA support.",
      },
      {
        name: "Backup & Disaster Recovery",
        href: "/managed-services/backup-disaster-recovery",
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
        href: "/managed-services/managed-ai-operations",
        description: "Operational management for enterprise generative AI & LLM stacks.",
        badge: "New",
      },
      {
        name: "AI Infrastructure Management",
        href: "/managed-services/ai-infrastructure",
        description: "GPU cluster provisioning, vector database scaling & high-throughput IO.",
      },
      {
        name: "AI Model Monitoring",
        href: "/managed-services/ai-model-monitoring",
        description: "Drift detection, latency observability & guardrail telemetry.",
      },
    ],
  },
];

export const consultingLinks = [
  {
    name: "Cloud Strategy & Architecture",
    href: "/consulting/cloud-strategy-architecture",
    description: "Multi-cloud roadmaps, modernization & cloud migration planning.",
  },
  {
    name: "IT Infrastructure Assessment",
    href: "/consulting/it-infrastructure-assessment",
    description: "Holistic health audit of your servers, networks & endpoints.",
  },
  {
    name: "DevOps Transformation",
    href: "/consulting/devops-transformation",
    description: "Accelerate software delivery with modern engineering culture & tooling.",
  },
  {
    name: "Cybersecurity & Risk Audit",
    href: "/consulting/cybersecurity-audit",
    description: "Identify compliance gaps, threat vulnerabilities & defense roadmap.",
  },
  {
    name: "Cloud Cost Optimization (FinOps)",
    href: "/consulting/cloud-cost-optimization",
    description: "Pinpoint architectural waste and renegotiate cloud commitments.",
  },
  {
    name: "Virtual CIO (vCIO) & Strategy",
    href: "/consulting/it-strategy-advisory",
    description: "Executive technology leadership and digital transformation guidance.",
  },
];

export const supportLinks = [
  {
    name: "Technical Support Overview",
    href: "/technical-support",
    description: "Overview of tier 1 through tier 4 managed technical support services.",
  },
  {
    name: "24/7 Remote Technical Support",
    href: "/technical-support/remote-support",
    description: "Immediate global remote support via encrypted agent connections.",
  },
  {
    name: "Onsite Technical Support",
    href: "/technical-support/onsite-support",
    description: "Scheduled and emergency field engineers across London and regional UK.",
  },
  {
    name: "Incident & Outage Management",
    href: "/technical-support/incident-management",
    description: "Structured P1-P4 triage, root-cause analysis & blameless postmortems.",
  },
  {
    name: "Patching & Fleet Maintenance",
    href: "/technical-support/maintenance-patching",
    description: "Automated out-of-hours operating system & third-party vulnerability patching.",
  },
];

export const industryLinks = [
  { name: "Financial Services", href: "/industries/financial-services", desc: "FCA, PCI-DSS compliance & high security." },
  { name: "Healthcare & Life Sciences", href: "/industries/healthcare", desc: "Patient data protection, HIPAA & NHS DSPT." },
  { name: "Retail & E-commerce", href: "/industries/retail-ecommerce", desc: "Zero downtime during peak sales seasons." },
  { name: "Manufacturing & Logistics", href: "/industries/manufacturing", desc: "Industrial IoT & supply chain network uptime." },
  { name: "Professional Services", href: "/industries/professional-services", desc: "Legal & accounting confidential data protection." },
  { name: "Technology & SaaS", href: "/industries/technology-software", desc: "Scalable cloud-native platforms & DevSecOps." },
  { name: "Logistics & Supply Chain", href: "/industries/logistics-transportation", desc: "Warehouse networks & real-time dispatch uptime." },
  { name: "Education & Academia", href: "/industries/education", desc: "Campus networks, student device MDM & safe access." },
];

export const solutionsBySizeLinks = [
  { name: "Startups", href: "/solutions-by-business-size/startups", desc: "Lean, secure cloud foundations without heavy overhead." },
  { name: "SMEs", href: "/solutions-by-business-size/smes", desc: "Complete outsourced IT & cloud management for growing teams." },
  { name: "Mid-Market", href: "/solutions-by-business-size/mid-market", desc: "Co-managed IT augmenting your internal technical team." },
  { name: "Enterprise", href: "/solutions-by-business-size/enterprise", desc: "Dedicated global SRE pods, multi-cloud & 24/7 SOC." },
];
