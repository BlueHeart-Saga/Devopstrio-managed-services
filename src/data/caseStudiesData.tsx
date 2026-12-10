import Link from "next/link";
import { CaseStudy } from "@/types";

export const caseStudiesData: CaseStudy[] = [
  {
    id: "fintech-cloud-migration",
    title: "Global FinTech Eliminates Downtime & Cuts Cloud Spend by 38%",
    clientIndustry: "Financial Services",
    companySize: "Mid-Market (350+ Users)",
    image: "/assets/industries/Banking-and-Finance.webp",
    challenge:
      <>{"A fast-growing UK fintech was suffering from recurrent weekend deployment failures, unpredictable "}<Link href="/aws-cost-optimization-managed-services" className="contextual-internal-link">{"AWS cloud spend"}</Link>{", and stringent FCA "}<Link href="/compliance-and-audits-managed-services" className="contextual-internal-link">{"compliance audit"}</Link>{" pressures."}</>,
    solution:
      <>{"Devopstrio deployed a dedicated 24/7 "}<Link href="/sre-observability-managed-services" className="contextual-internal-link">{"SRE pod"}</Link>{", refactored their workloads to automated "}<Link href="/aws-kubernetes-managed-services" className="contextual-internal-link">{"Kubernetes (EKS)"}</Link>{" with "}<Link href="/infrastructure-as-code-managed-services" className="contextual-internal-link">{"Terraform IaC"}</Link>{", implemented continuous "}<Link href="/finops-managed-services" className="contextual-internal-link">{"FinOps waste elimination"}</Link>{", and introduced automated "}<Link href="/zero-trust-security-managed-services" className="contextual-internal-link">{"Zero-Trust"}</Link>{" "}<Link href="/vulnerability-managed-services" className="contextual-internal-link">{"vulnerability scanning"}</Link>{"."}</>,
    results: [
      { metric: "99.995%", label: "Production Uptime Maintained" },
      { metric: "38%", label: "Cloud Run-Rate Reduction" },
      { metric: "< 8m", label: "Average Incident Resolution" },
      { metric: "100%", label: "FCA Security Compliance Pass" },
    ],
    quote: {
      text: "Devopstrio didn't just give us IT support; they transformed our entire cloud engineering posture. Their proactive follow-the-sun monitoring catches anomalies before our customers ever notice.",
      author: "Chief Technology Officer",
      role: "Tier-1 London Payments Gateway",
    },
  },
  {
    id: "healthcare-managed-it",
    title: "Healthcare Provider Secures 1,200 Endpoints & Achieves Cyber Essentials Plus",
    clientIndustry: "Healthcare & Life Sciences",
    companySize: "Enterprise (1,200+ Devices)",
    image: "/assets/industries/Healthcare-and-Life-Sciences.webp",
    challenge:
      <>{"Managing dispersed clinical devices and remote laptops across 14 locations led to severe compliance risks, "}<Link href="/vulnerability-managed-services" className="contextual-internal-link">{"delayed patch cycles"}</Link>{", and patient data confidentiality concerns."}</>,
    solution:
      <>{"Devopstrio implemented unified Microsoft Intune "}<Link href="/device-lifecycle-managed-services" className="contextual-internal-link">{"device lifecycle management"}</Link>{", automated zero-day "}<Link href="/endpoint-security-managed-services" className="contextual-internal-link">{"endpoint patching"}</Link>{", 24/7 "}<Link href="/detection-response-managed-services" className="contextual-internal-link">{"Managed Detection and Response (MDR)"}</Link>{", and spearheaded the "}<Link href="/cyber-essentials-certification-managed-services" className="contextual-internal-link">{"Cyber Essentials Plus accreditation"}</Link>{"."}</>,
    results: [
      { metric: "1,200+", label: "Endpoints Protected & Standardized" },
      { metric: "100%", label: "Zero-Day Patching within 24h" },
      { metric: "Cyber Essentials+", label: "First-Time Full Accreditation" },
      { metric: "92%", label: "Reduction in Helpdesk Wait Time" },
    ],
    quote: {
      text: "With clinical operations running around the clock, downtime is not an option. Devopstrio's responsive helpdesk and ironclad security gave our executives and patients total confidence.",
      author: "Director of Digital Operations",
      role: "Private Healthcare Network",
    },
  },
  {
    id: "ecommerce-kubernetes-devops",
    title: "High-Volume E-Commerce Platform Scales for Black Friday with Zero Incidents",
    clientIndustry: "Retail & E-commerce",
    companySize: "SME to Scaleup",
    image: "/assets/industries/Retail-and-E-Commerce.webp",
    challenge:
      <>{"Frequent "}<Link href="/database-managed-services" className="contextual-internal-link">{"database lockups"}</Link>{" and slow checkout pipelines caused revenue-threatening crashes during high-traffic promotional campaigns."}</>,
    solution:
      <>{"Devopstrio designed and executed an auto-scaling "}<Link href="/azure-kubernetes-managed-services" className="contextual-internal-link">{"Azure Kubernetes Service (AKS)"}</Link>{" architecture, tuned "}<Link href="/database-managed-services" className="contextual-internal-link">{"PostgreSQL connection pooling"}</Link>{", configured "}<Link href="/cloud-observability-managed-services" className="contextual-internal-link">{"Datadog synthetic tracing"}</Link>{", and placed "}<Link href="/sre-observability-managed-services" className="contextual-internal-link">{"SRE engineers"}</Link>{" on direct standby during peak windows."}</>,
    results: [
      { metric: "3.4x", label: "Peak Traffic Handled Without Latency" },
      { metric: "0", label: "Checkout Failures Recorded" },
      { metric: "450ms", label: "Average Page Load Globally" },
      { metric: "15 min", label: "Guaranteed P1 Escalation SLA" },
    ],
    quote: {
      text: "Black Friday used to be our most stressful week of the year. With Devopstrio managing our cloud infrastructure, it became our smoothest and most profitable launch to date.",
      author: "Head of E-Commerce",
      role: "Luxury Retail Brand",
    },
  },
  {
    id: "saas-multicloud-sre",
    title: "Cloud-Native SaaS Achieves 99.999% Availability & GitOps Automation",
    clientIndustry: "Technology & SaaS",
    companySize: "Scaleup (150+ Engineers)",
    image: "/assets/industries/Telecommunications.webp",
    challenge:
      <>{"Fragmented microservices across "}<Link href="/multi-cloud-managed-services" className="contextual-internal-link">{"multiple clouds"}</Link>{" led to deployment drift, unpredictable rollout rollbacks, and team on-call burnout."}</>,
    solution:
      <>{"Devopstrio unified multi-region "}<Link href="/kubernetes-managed-services" className="contextual-internal-link">{"Kubernetes clusters"}</Link>{" with ArgoCD GitOps, automated canary deployments, and established 24/7 follow-the-sun "}<Link href="/sre-observability-managed-services" className="contextual-internal-link">{"SRE pod"}</Link>{" coverage."}</>,
    results: [
      { metric: "99.999%", label: "Production Uptime Guarantee" },
      { metric: "4x", label: "Faster Deployment Frequency" },
      { metric: "< 5m", label: "Rollback Recovery Window" },
      { metric: "Zero", label: "Outages in 18 Months" },
    ],
    quote: {
      text: "Devopstrio provided the elite SRE engineering muscle our internal product teams needed to scale internationally without losing sleep.",
      author: "VP of Engineering",
      role: "Global Enterprise SaaS",
    },
  },
  {
    id: "manufacturing-iot-resilience",
    title: "Manufacturer Secures Smart Factories & Prevents Assembly Line Downtime",
    clientIndustry: "Manufacturing & OT",
    companySize: "Enterprise (8 Facilities)",
    image: "/assets/industries/Manufacturing.webp",
    challenge:
      "Vulnerable legacy operational technology (OT) equipment connected to IT networks created critical cyber risks and unplanned factory downtime.",
    solution:
      <>{"Devopstrio deployed IEC 62443 air-gapped "}<Link href="/network-managed-services" className="contextual-internal-link">{"network segmentation"}</Link>{", real-time "}<Link href="/remote-monitoring-managed-services" className="contextual-internal-link">{"edge telemetry monitoring"}</Link>{", and automated failover for "}<Link href="/server-managed-services" className="contextual-internal-link">{"plant control servers"}</Link>{"."}</>,
    results: [
      { metric: "99.98%", label: "Factory Network Availability" },
      { metric: "100%", label: "OT Threat Surface Isolation" },
      { metric: "£420k", label: "Annual Downtime Loss Prevented" },
      { metric: "24/7", label: "Proactive OT Security Monitoring" },
    ],
    quote: {
      text: "Bridging IT and OT safely was our biggest operational hurdle. Devopstrio solved it with zero disruption to our factory floors.",
      author: "Chief Operating Officer",
      role: "Advanced Manufacturing Group",
    },
  },
];
