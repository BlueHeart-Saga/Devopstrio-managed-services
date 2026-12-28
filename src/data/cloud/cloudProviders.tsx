import Link from "next/link";
import { CloudProviderInfo } from "./types";

export const cloudProviders: Record<string, CloudProviderInfo> = {
  azure: {
    id: "azure",
    slug: "azure",
    name: "Microsoft Azure",
    fullName: "Microsoft Azure Managed Cloud Practice",
    tagline: "Enterprise Microsoft Azure Architecture, 24/7 Operations & FinOps",
    heroTitle: "Azure Managed Services UK: Built for High Availability",
    servicesDirectoryTitle: "Azure Services Directory",
    servicesDirectoryDescription:
      "Explore our Azure managed services UK range: consulting, security and platform engineering.",
    engagementSubtitle:
      "How our Azure managed services UK team onboards you without disruption.",
    faqTitle: "Azure Managed Services FAQs",
    faqSubtitle:
      "Learn about our Azure cloud services before we work together. Can't find your answer? Our team replies to every question, usually within the hour",
    heroSummary: "Architecture, migration and 24/7 operations by certified engineers.",
    badge: "Microsoft Cloud Partner Ecosystem",
    accentColor: "#0078D4",
    accentGradient: "from-blue-600/20 via-sky-500/10 to-transparent",
    accentBorder: "border-blue-500/30",
    heroHeadline: "Microsoft Azure Cloud Solutions and Practice",
    heroSubheadline:
      "Full-lifecycle Azure cloud architecture, migration roadmaps, landing zones, and enterprise consulting delivered by certified Microsoft engineers.",
    overviewDescription:
      <>{"Devopstrio delivers principal-led Microsoft Azure "}<Link href="/azure-managed-services" className="contextual-internal-link">{"managed services"}</Link>{" for modern enterprises. From multi-region Azure landing zones and Cloud Adoption Framework (CAF) governance to automated FinOps "}<Link href="/azure-cost-optimization-managed-services" className="contextual-internal-link">{"cost optimization"}</Link>{" and "}<Link href="/azure-virtual-desktop-managed-services" className="contextual-internal-link">{"Azure Virtual Desktop"}</Link>{" operations, we keep your Microsoft cloud resilient, compliant, and cost-efficient."}</>,
    marketLeadershipQuote:
      <>{"Devopstrio's Azure practice combines deep Microsoft ecosystem mastery with high-velocity "}<Link href="/azure-devops-managed-services" className="contextual-internal-link">{"DevOps engineering"}</Link>{"—transforming complex cloud estates into high-availability engines."}</>,
    stats: [
      { value: "35%+", label: "Avg. Azure Cost Reduction", disclaimer: "Achieved through FinOps, spot instances, and reservation management." },
      { value: "< 15m", label: "P1 Incident Triage SLA", disclaimer: "Contractually guaranteed under enterprise SRE agreements." },
      { value: "99.99%", label: "Target Availability", disclaimer: "Sustained across managed Azure enterprise landing zones." },
      { value: "24/7/365", label: "Follow-The-Sun SOC/SRE", disclaimer: "Operations across London, US, and APAC delivery hubs." },
    ],
    pillars: [
      {
        title: "Azure Cloud Adoption Framework (CAF)",
        description: "Landing zones, management groups and policy guardrails.",
        logos: ["/assets/tech-logos/Microsoft-Azure.svg"],
      },
      {
        title: "AKS & Cloud-Native Modernization",
        description: <>{"Managed "}<Link href="/azure-kubernetes-managed-services" className="contextual-internal-link">{"Kubernetes clusters"}</Link>{" with "}<Link href="/azure-devops-managed-services" className="contextual-internal-link">{"GitOps"}</Link>{" delivery."}</>,
        logos: ["/assets/tech-logos/Kubernetes.svg"],
      },
      {
        title: "Microsoft Sentinel & Defender for Cloud",
        description: "Threat detection, posture management and compliance.",
        logos: ["/assets/tech-logos/microsoft-defender.svg"],
      },
      {
        title: "Continuous Azure FinOps Optimization",
        description: <><Link href="/azure-cost-optimization-managed-services" className="contextual-internal-link">{"Rightsizing"}</Link>{", reservations and Hybrid Benefit savings, reported in Power BI."}</>,
        logos: ["/assets/tech-logos/powerbi.svg"],
      },
    ],
    faqs: [
      {
        question: "How does Devopstrio manage our existing Azure subscriptions?",
        answer:
          "We operate via Azure Lighthouse or role-based access control (RBAC), ensuring you retain complete root ownership and tenant sovereignty. We never lock you into proprietary portals or mark up Microsoft billing.",
      },
      {
        question: "What SLAs do you provide for Azure managed services?",
        answer:
          "We provide contractual financial-backed SLAs starting at under 15 minutes for Priority 1 critical incidents, with 99.99% target infrastructure availability.",
      },
      {
        question: "Can you assist with migration from on-premises or other clouds to Azure?",
        answer:
          <>{"Yes. Our Azure migration framework leverages Azure Migrate, Database "}<Link href="/azure-cloud-migration-managed-services" className="contextual-internal-link">{"Migration Service"}</Link>{" (DMS), and automated "}<Link href="/infrastructure-as-code-managed-services" className="contextual-internal-link">{"IaC"}</Link>{" to deliver zero-data-loss lift-and-shift or container "}<Link href="/azure-application-modernisation-managed-services" className="contextual-internal-link">{"re-platforming"}</Link>{"."}</>,
      },
    ],
  },

  aws: {
    id: "aws",
    slug: "aws",
    name: "Amazon Web Services",
    fullName: "AWS Managed Cloud Practice & Platform Engineering",
    tagline: "High-Availability AWS Infrastructure, EKS Operations & Cost Governance",
    heroTitle: "AWS Managed Services",
    heroSummary: "Landing zones, migration and 24/7 operations by certified engineers.",
    badge: "AWS Well-Architected Framework",
    accentColor: "#FF9900",
    accentGradient: "from-amber-500/20 via-orange-500/10 to-transparent",
    accentBorder: "border-amber-500/30",
    heroHeadline: "Amazon Web Services (AWS) Cloud Solutions and Practice",
    heroSubheadline:
      "Well-Architected AWS cloud solutions, multi-AZ VPC infrastructure, cloud migrations, and platform engineering for modern enterprises.",
    overviewDescription:
      <>{"Devopstrio manages complex, mission-critical AWS environments for high-growth enterprises and digital natives. We engineer resilient multi-AZ VPC architectures, automate deployments with Terraform and CloudFormation, safeguard environments with "}<Link href="/aws-threat-detection-managed-services" className="contextual-internal-link">{"AWS Security Hub"}</Link>{" and "}<Link href="/aws-threat-detection-managed-services" className="contextual-internal-link">{"GuardDuty"}</Link>{", and drive aggressive cost savings through Compute Optimizer and "}<Link href="/aws-cost-optimization-managed-services" className="contextual-internal-link">{"Savings Plans"}</Link>{"."}</>,
    marketLeadershipQuote:
      "From high-throughput fintech APIs to global media streaming, our AWS certified engineers guarantee 99.99% reliability, rock-solid security, and transparent cloud economics.",
    stats: [
      { value: "20–40%", label: "Typical AWS Bill Optimization", disclaimer: "Based on Devopstrio FinOps assessments, 2025–2026. Savings vary by estate." },
      { value: "< 15m", label: "P1 Incident Triage SLA", disclaimer: "Contractual response for production infrastructure outages." },
      { value: "99.99%", label: "Target Availability", disclaimer: "Multi-AZ and multi-region distributed AWS topologies." },
      { value: "24/7/365", label: "Certified AWS SysOps", disclaimer: "Continuous monitoring via CloudWatch, Prometheus, and Datadog." },
    ],
    pillars: [
      {
        title: "AWS Well-Architected Governance",
        description: "Governance across all six Well-Architected pillars.",
        logos: ["/assets/tech-logos/AWS.svg"],
      },
      {
        title: "Amazon EKS & Serverless Scale",
        description: <><Link href="/aws-kubernetes-managed-services" className="contextual-internal-link">{"EKS"}</Link>{", Lambda and Fargate workloads at scale."}</>,
        logos: ["/assets/tech-logos/Kubernetes.svg"],
      },
      {
        title: "Automated AWS Threat Detection",
        description: <>{"Security Hub, GuardDuty, WAF and "}<Link href="/zero-trust-security-managed-services" className="contextual-internal-link">{"zero-trust"}</Link>{" IAM."}</>,
        logos: ["/assets/tech-logos/AWS.svg"],
      },
      {
        title: "FinOps & Graviton Modernization",
        description: <>{"Graviton migrations and "}<Link href="/aws-cost-optimization-managed-services" className="contextual-internal-link">{"Savings Plans"}</Link>{" management."}</>,
        logos: ["/assets/tech-logos/AWS.svg"],
      },
    ],
    faqs: [
      {
        question: "Do you take over billing or do we keep our direct AWS account?",
        answer:
          "You retain direct billing relationships with AWS, full root ownership, and all AWS enterprise discounts. We manage your infrastructure securely using cross-account AWS IAM roles.",
      },
      {
        question: "How do you handle Amazon EKS Kubernetes version upgrades?",
        answer:
          "We perform rolling zero-downtime cluster upgrades, including control plane, managed node groups, and add-on validation with automated canary deployments.",
      },
      {
        question: "What monitoring tools do you use for AWS?",
        answer:
          <>{"We combine native AWS CloudWatch and AWS X-Ray with modern "}<Link href="/cloud-observability-managed-services" className="contextual-internal-link">{"observability platforms"}</Link>{" like Datadog, Prometheus, Grafana, and "}<Link href="/cloud-observability-managed-services" className="contextual-internal-link">{"OpenTelemetry"}</Link>{"."}</>,
      },
    ],
  },

  gcp: {
    id: "gcp",
    slug: "gcp",
    name: "Google Cloud Platform",
    fullName: "Google Cloud Platform Managed Services & BigQuery Operations",
    tagline: "Enterprise GCP Architecture, Google Kubernetes Engine (GKE) & Data Infrastructure",
    heroTitle: "Google Cloud Managed Services",
    heroSummary: "GKE, data platforms and 24/7 operations by certified engineers.",
    badge: "Google Cloud Certified Engineering",
    accentColor: "#4285F4",
    accentGradient: "from-blue-600/20 via-emerald-500/10 to-transparent",
    accentBorder: "border-blue-500/30",
    heroHeadline: "Google Cloud Platform (GCP) Solutions and Practice",
    heroSubheadline:
      "Enterprise Google Cloud Platform architecture, Anthos hybrid configurations, BigQuery data platforms, and Well-Architected consulting.",
    overviewDescription:
      <>{"Devopstrio provides comprehensive "}<Link href="/gcp-managed-services" className="contextual-internal-link">{"managed operations"}</Link>{" for Google Cloud Platform. As Kubernetes and cloud-native pioneers, we specialize in scaling GKE clusters with Autopilot, optimizing high-throughput "}<Link href="/gcp-bigquery-managed-services" className="contextual-internal-link">{"BigQuery data warehouses"}</Link>{", securing cloud perimeters with Cloud Armor and SCC, and driving maximum efficiency with "}<Link href="/gcp-cost-optimization-managed-services" className="contextual-internal-link">{"Committed Use Discounts"}</Link>{"."}</>,
    marketLeadershipQuote:
      "Harness the power of Google Cloud's world-class network, data engines, and AI infrastructure with a dedicated team of certified Google Cloud SREs.",
    stats: [
      { value: "40%+", label: "GKE Resource Efficiency", disclaimer: "Delivered via Autopilot tuning, vertical pod autoscaling, and spot nodes." },
      { value: "< 15m", label: "P1 Incident Triage SLA", disclaimer: "Rigorous contractual commitment for production services." },
      { value: "99.99%", label: "Platform Target Uptime", disclaimer: "Measured across Google Cloud VPC networks and distributed clusters." },
      { value: "24/7/365", label: "Google Cloud SRE Coverage", disclaimer: "Global multi-region surveillance and telemetry monitoring." },
    ],
    pillars: [
      {
        title: "GKE Autopilot & Platform Engineering",
        description: <>{"Managed "}<Link href="/gcp-kubernetes-managed-services" className="contextual-internal-link">{"GKE clusters"}</Link>{", service mesh and "}<Link href="/gcp-devops-managed-services" className="contextual-internal-link">{"GitOps"}</Link>{"."}</>,
        logos: ["/assets/tech-logos/Kubernetes.svg"],
      },
      {
        title: "BigQuery & Data Lakehouse Ops",
        description: "Tuned, cost-controlled analytics pipelines.",
        logos: ["/assets/tech-logos/Google_Cloud.svg"],
      },
      {
        title: "Google Security Command Center",
        description: "Asset discovery, vulnerability and data protection.",
        logos: ["/assets/tech-logos/Google_Cloud.svg"],
      },
      {
        title: "GCP FinOps & CUD Management",
        description: "Committed-use discounts without performance loss.",
        logos: ["/assets/tech-logos/Google_Cloud.svg"],
      },
    ],
    faqs: [
      {
        question: "Can Devopstrio manage both Google Cloud standard VMs and GKE clusters?",
        answer:
          <>{"Yes. We support hybrid GCP architectures including "}<Link href="/gcp-infrastructure-managed-services" className="contextual-internal-link">{"Compute Engine VM fleets"}</Link>{", "}<Link href="/gcp-database-managed-services" className="contextual-internal-link">{"Cloud SQL databases"}</Link>{", Serverless Cloud Run services, and "}<Link href="/gcp-kubernetes-managed-services" className="contextual-internal-link">{"GKE clusters"}</Link>{"."}</>,
      },
      {
        question: "How do you help optimize BigQuery costs?",
        answer:
          "We analyze query execution plans, implement partition and cluster strategies, enforce slot reservations, and set automated billing alert thresholds.",
      },
      {
        question: "How is access granted to our GCP project?",
        answer:
          "We integrate through Google Cloud IAM service accounts and Google Workspace identity with least-privilege role assignments and audit logging.",
      },
    ],
  },

  "hybrid-cloud": {
    id: "hybrid-cloud",
    slug: "hybrid-cloud",
    name: "Hybrid Cloud",
    fullName: "Hybrid Cloud Managed Services & Edge Operations",
    tagline: "Unified Operations Across On-Premises Data Centres, Private Cloud & Public Hyperscalers",
    heroTitle: "Hybrid Cloud Managed Services",
    heroSummary: "On-premises and cloud, run as one secure estate.",
    badge: "Enterprise Hybrid Infrastructure",
    accentColor: "#9333EA",
    accentGradient: "from-purple-600/20 via-pink-500/10 to-transparent",
    accentBorder: "border-purple-500/30",
    heroHeadline: "Enterprise Hybrid Cloud Infrastructure Solutions",
    heroSubheadline:
      "Bridge on-premises data centers, VMware private clouds, and public clouds into unified, secure, high-performance hybrid infrastructure.",
    overviewDescription:
      <>{"Modern enterprises rarely exist entirely in one location. Devopstrio's Hybrid Cloud Managed Services unite legacy on-premises data centres, colocation facilities, and public clouds into an integrated, secure operational fabric. Utilizing "}<Link href="/azure-arc-managed-services" className="contextual-internal-link">{"Azure Arc"}</Link>{", "}<Link href="/aws-outposts-operations-managed-services" className="contextual-internal-link">{"AWS Outposts"}</Link>{", SD-WAN, and high-speed "}<Link href="/hybrid-cloud-interconnect-managed-services" className="contextual-internal-link">{"dedicated interconnects"}</Link>{", we eliminate data silos and operational fragmentation."}</>,
    marketLeadershipQuote:
      "Bridge legacy investments with modern cloud agility. Devopstrio unifies on-premises infrastructure and hyperscale cloud into one manageable, high-performance ecosystem.",
    stats: [
      { value: "100%", label: "Single-Pane Governance", disclaimer: "Unified telemetry and policy enforcement across on-prem and cloud." },
      { value: "< 15m", label: "Critical Incident Triage", disclaimer: "Contractual SLA across all hybrid network and compute nodes." },
      { value: "< 1h", label: "Hybrid DR Recovery Target", disclaimer: "Immutable cloud replication for on-premises server workloads." },
      { value: "24/7/365", label: "End-to-End Monitoring", disclaimer: "Proactive telemetry covering edge networks, private nodes, and public clouds." },
    ],
    pillars: [
      {
        title: "Unified Hybrid Control Plane",
        description: "Run on-premises servers as cloud resources.",
        logos: ["/assets/tech-logos/Microsoft-Azure.svg","/assets/tech-logos/Google_Cloud.svg"],
      },
      {
        title: "Dedicated Interconnect & SD-WAN",
        description: <>{"ExpressRoute, "}<Link href="/hybrid-cloud-interconnect-managed-services" className="contextual-internal-link">{"Direct Connect"}</Link>{" and resilient VPNs."}</>,
        logos: ["/assets/tech-logos/Microsoft-Azure.svg","/assets/tech-logos/AWS.svg"],
      },
      {
        title: "Hybrid Backup & Ransomware Defense",
        description: <><Link href="/hybrid-cloud-backup-disaster-recovery-managed-services" className="contextual-internal-link">{"Immutable backups"}</Link>{" with automated failover."}</>,
        logos: ["/assets/tech-logos/Microsoft-Azure.svg"],
      },
      {
        title: "Phased Modernization & Migration",
        description: "Move off ageing hardware without disruption.",
        logos: ["/assets/tech-logos/Microsoft-Azure.svg","/assets/tech-logos/AWS.svg","/assets/tech-logos/Google_Cloud.svg"],
      },
    ],
    faqs: [
      {
        question: "What on-premises virtualization technologies do you support?",
        answer:
          "We manage VMware vSphere/ESXi, Microsoft Hyper-V, Nutanix, and bare-metal Linux/Windows server fleets alongside cloud providers.",
      },
      {
        question: "How do you ensure security between on-premises and the cloud?",
        answer:
          <>{"We enforce encrypted transit via IPsec/MACsec, microsegmented firewall zones, "}<Link href="/hybrid-cloud-identity-managed-services" className="contextual-internal-link">{"centralized identity"}</Link>{" synchronization (Entra ID Connect), and unified SOC monitoring."}</>,
      },
      {
        question: "Can we use Azure Arc or AWS Outposts with your service?",
        answer:
          <>{"Yes. We specialize in "}<Link href="/azure-arc-managed-services" className="contextual-internal-link">{"Azure Arc-enabled servers"}</Link>{" and "}<Link href="/kubernetes-managed-services" className="contextual-internal-link">{"Kubernetes"}</Link>{", as well as "}<Link href="/aws-outposts-operations-managed-services" className="contextual-internal-link">{"AWS Outposts"}</Link>{" deployments for low-latency on-premises requirements."}</>,
      },
    ],
  },

  "multi-cloud": {
    id: "multi-cloud",
    slug: "multi-cloud",
    name: "Multi-Cloud",
    fullName: "Multi-Cloud Managed Services & Unified Governance",
    tagline: "Centralized Management, FinOps & Security Across Azure, AWS and Google Cloud",
    heroTitle: "Multi-Cloud Managed Services",
    heroSummary: "Azure, AWS and Google Cloud under one team and one SLA.",
    badge: "Cloud-Agnostic Enterprise Architecture",
    accentColor: "#06B6D4",
    accentGradient: "from-cyan-600/20 via-indigo-500/10 to-transparent",
    accentBorder: "border-cyan-500/30",
    heroHeadline: "Enterprise Multi-Cloud Infrastructure and Architecture",
    heroSubheadline:
      "Unified multi-cloud architecture, cross-cloud governance, and automated FinOps across Microsoft Azure, AWS, and Google Cloud estates.",
    overviewDescription:
      <>{"Enterprise growth often results in multi-cloud estates with disparate tools, divergent security baselines, and runaway expenses. Devopstrio provides a consolidated "}<Link href="/multi-cloud-managed-services" className="contextual-internal-link">{"Multi-Cloud Managed Service"}</Link>{" that unifies operations across Microsoft Azure, AWS, and Google Cloud. We deliver "}<Link href="/multi-cloud-observability-managed-services" className="contextual-internal-link">{"centralized observability"}</Link>{", cross-cloud FinOps governance, and consistent "}<Link href="/zero-trust-security-managed-services" className="contextual-internal-link">{"Zero-Trust security"}</Link>{"."}</>,
    marketLeadershipQuote:
      "One accountable partner, one unified SLA, total operational visibility across every cloud your enterprise relies on.",
    stats: [
      { value: "35%+", label: "Cross-Cloud Cost Reduction", disclaimer: "Through unified FinOps commitment planning and cross-cloud arbitrage." },
      { value: "100%", label: "Consistent Security Baseline", disclaimer: "Unified CSPM policies applied universally across all providers." },
      { value: "< 15m", label: "Multi-Cloud Incident SLA", disclaimer: "Single escalation point regardless of which cloud experiences an outage." },
      { value: "24/7/365", label: "Consolidated SRE Operations", disclaimer: "Single pane of glass observability with Datadog and OpenTelemetry." },
    ],
    pillars: [
      {
        title: "Cross-Cloud FinOps & Arbitrage",
        description: "One view of spend and commitments across clouds.",
        logos: ["/assets/tech-logos/Microsoft-Azure.svg","/assets/tech-logos/AWS.svg","/assets/tech-logos/Google_Cloud.svg"],
      },
      {
        title: "Unified Observability & SRE",
        description: "Every cloud's telemetry in one incident queue.",
        logos: ["/assets/tech-logos/Microsoft-Azure.svg","/assets/tech-logos/AWS.svg","/assets/tech-logos/Google_Cloud.svg"],
      },
      {
        title: "Cross-Cloud Security & CSPM",
        description: <>{"Consistent compliance and "}<Link href="/zero-trust-security-managed-services" className="contextual-internal-link">{"zero-trust access"}</Link>{"."}</>,
        logos: ["/assets/tech-logos/Microsoft-Azure.svg","/assets/tech-logos/AWS.svg","/assets/tech-logos/Google_Cloud.svg"],
      },
      {
        title: "Cloud-Agnostic Platform Engineering",
        description: <>{"Portable "}<Link href="/infrastructure-as-code-managed-services" className="contextual-internal-link">{"Terraform"}</Link>{", "}<Link href="/multi-cloud-kubernetes-managed-services" className="contextual-internal-link">{"Kubernetes"}</Link>{" and "}<Link href="/ci-cd-pipeline-managed-services" className="contextual-internal-link">{"CI/CD"}</Link>{"."}</>,
        logos: ["/assets/tech-logos/Kubernetes.svg"],
      },
    ],
    faqs: [
      {
        question: "Why should we use a multi-cloud managed service instead of separate vendor teams?",
        answer:
          "Managing multiple cloud silos leads to inconsistent security policies, duplicated tool costs, and finger-pointing during cross-cloud outages. We provide a single accountable team with unified SLAs across your entire estate.",
      },
      {
        question: "How do you handle cross-cloud networking and data transfer costs?",
        answer:
          <>{"We architect efficient cross-cloud network topologies using transit gateways, "}<Link href="/hybrid-cloud-interconnect-managed-services" className="contextual-internal-link">{"cloud interconnects"}</Link>{", and data caching strategies to minimize egress fees."}</>,
      },
      {
        question: "Can you help migrate workloads between clouds if needed?",
        answer:
          <>{"Yes. We design containerized, portable cloud-native architectures that facilitate seamless migration and "}<Link href="/draas-managed-services" className="contextual-internal-link">{"disaster recovery"}</Link>{" between "}<Link href="/azure" className="contextual-internal-link">{"Azure"}</Link>{", "}<Link href="/aws" className="contextual-internal-link">{"AWS"}</Link>{", and GCP."}</>,
      },
    ],
  },
};
