import { CaseStudy } from "@/types";

export const caseStudiesData: CaseStudy[] = [
  {
    id: "fintech-cloud-migration",
    title: "Global FinTech Eliminates Downtime & Cuts Cloud Spend by 38%",
    clientIndustry: "Financial Services",
    companySize: "Mid-Market (350+ Users)",
    image: "/assets/industries/Banking-and-Finance.webp",
    challenge:
      "A fast-growing UK fintech was suffering from recurrent weekend deployment failures, unpredictable AWS cloud spend, and stringent FCA compliance audit pressures.",
    solution:
      "Devopstrio deployed a dedicated 24/7 SRE pod, refactored their workloads to automated Kubernetes (EKS) with Terraform IaC, implemented continuous FinOps waste elimination, and introduced automated Zero-Trust vulnerability scanning.",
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
      "Managing dispersed clinical devices and remote laptops across 14 locations led to severe compliance risks, delayed patch cycles, and patient data confidentiality concerns.",
    solution:
      "Devopstrio implemented unified Microsoft Intune device lifecycle management, automated zero-day endpoint patching, 24/7 Managed Detection and Response (MDR), and spearheaded the Cyber Essentials Plus accreditation.",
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
      "Frequent database lockups and slow checkout pipelines caused revenue-threatening crashes during high-traffic promotional campaigns.",
    solution:
      "Devopstrio designed and executed an auto-scaling Azure Kubernetes Service (AKS) architecture, tuned PostgreSQL connection pooling, configured Datadog synthetic tracing, and placed SRE engineers on direct standby during peak windows.",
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
      "Fragmented microservices across multiple clouds led to deployment drift, unpredictable rollout rollbacks, and team on-call burnout.",
    solution:
      "Devopstrio unified multi-region Kubernetes clusters with ArgoCD GitOps, automated canary deployments, and established 24/7 follow-the-sun SRE pod coverage.",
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
      "Devopstrio deployed IEC 62443 air-gapped network segmentation, real-time edge telemetry monitoring, and automated failover for plant control servers.",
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
