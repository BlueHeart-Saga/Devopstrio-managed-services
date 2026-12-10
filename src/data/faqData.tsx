import Link from "next/link";
import { FAQItem } from "@/types";

export const faqData: FAQItem[] = [
  {
    question: "What differentiates Devopstrio from traditional IT support providers?",
    answer:
      <>{"Unlike basic local IT companies that only fix printers and reset passwords, Devopstrio is an end-to-end technology operations partner. We combine responsive "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"Tier 1–3 helpdesk"}</Link>{" and "}<Link href="/device-lifecycle-managed-services" className="contextual-internal-link">{"device lifecycle management"}</Link>{" with deep "}<Link href="/multi-cloud-managed-services" className="contextual-internal-link">{"multi-cloud engineering"}</Link>{" ("}<Link href="/aws" className="contextual-internal-link">{"AWS"}</Link>{", "}<Link href="/azure" className="contextual-internal-link">{"Azure"}</Link>{", "}<Link href="/gcp" className="contextual-internal-link">{"GCP"}</Link>{"), automated "}<Link href="/devops-managed-services" className="contextual-internal-link">{"DevOps CI/CD"}</Link>{", "}<Link href="/kubernetes-managed-services" className="contextual-internal-link">{"Kubernetes platform operations"}</Link>{", and 24/7 "}<Link href="/detection-response-managed-services" className="contextual-internal-link">{"Managed Detection and Response (MDR)"}</Link>{" SOC services."}</>,
    category: "general",
  },
  {
    question: "How do your Service Level Agreements (SLAs) work?",
    answer:
      <>{"Our "}<Link href="/service-level-agreements" className="contextual-internal-link">{"SLAs"}</Link>{" are backed by contractual financial guarantees. For Critical (P1) business-halting incidents, we guarantee initial response in under 15 minutes 24/7/365, with resolution targets under 2 hours. High-priority (P2) tickets receive response within 1 hour. All "}<Link href="/service-level-agreements" className="contextual-internal-link">{"SLA metrics"}</Link>{" are tracked via our transparent live client dashboard."}</>,
    category: "slas",
  },
  {
    question: "Do we retain owner access and control over our cloud and infrastructure?",
    answer:
      <>{"Yes, 100%. Devopstrio operates under a principle of absolute client sovereignty and zero vendor lock-in. You retain primary root/owner ownership of all cloud subscriptions ("}<Link href="/aws" className="contextual-internal-link">{"AWS accounts"}</Link>{", "}<Link href="/azure" className="contextual-internal-link">{"Azure tenants"}</Link>{", "}<Link href="/gcp" className="contextual-internal-link">{"Google Cloud organizations"}</Link>{", domain registrars, and code repositories). We connect via delegated least-privilege IAM roles or enterprise identity federations."}</>,
    category: "general",
  },
  {
    question: "How long does onboarding typically take?",
    answer:
      <>{"Our proven "}<Link href="/how-we-work" className="contextual-internal-link">{"7-stage onboarding framework"}</Link>{" is typically completed in 1 to 3 weeks depending on the size of your infrastructure. We start with non-intrusive discovery, baseline "}<Link href="/vulnerability-managed-services" className="contextual-internal-link">{"security scanning"}</Link>{", and documentation capture before parallelizing agent deployment and running joint shadowing with your team to ensure zero disruption."}</>,
    category: "onboarding",
  },
  {
    question: "Can Devopstrio co-manage IT alongside our existing in-house team?",
    answer:
      <>{"Yes. Our "}<Link href="/co-managed-it-managed-services" className="contextual-internal-link">{"Co-Managed IT"}</Link>{" model is highly popular among mid-market firms and enterprises. Your in-house staff can focus on strategic company projects while Devopstrio handles "}<Link href="/remote-monitoring-managed-services" className="contextual-internal-link">{"out-of-hours monitoring"}</Link>{", "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"Tier-1 helpdesk"}</Link>{" overflow, "}<Link href="/cloud-infrastructure-managed-services" className="contextual-internal-link">{"cloud infrastructure maintenance"}</Link>{", "}<Link href="/vulnerability-managed-services" className="contextual-internal-link">{"security patching"}</Link>{", and complex escalation support."}</>,
    category: "general",
  },
  {
    question: "How do you help us achieve Cyber Essentials and regulatory compliance?",
    answer:
      <>{"We provide end-to-end certification readiness. Our certified "}<Link href="/cybersecurity-managed-services" className="contextual-internal-link">{"cybersecurity"}</Link>{" practitioners conduct full gap audits across your firewalls, device configurations, multi-factor authentication, and user access. We remediate any identified vulnerabilities, prepare formal "}<Link href="/compliance-and-audits-managed-services" className="contextual-internal-link">{"compliance documentation"}</Link>{", and guide you directly through successful submission for UK "}<Link href="/cyber-essentials-certification-managed-services" className="contextual-internal-link">{"Cyber Essentials"}</Link>{" and "}<Link href="/cyber-essentials-certification-managed-services" className="contextual-internal-link">{"Cyber Essentials Plus"}</Link>{"."}</>,
    category: "security",
  },
  {
    question: "What pricing models do you offer for managed services?",
    answer:
      <>{"We offer transparent, predictable "}<Link href="/pricing" className="contextual-internal-link">{"monthly subscription tiers"}</Link>{" based on users, devices, or "}<Link href="/cloud-infrastructure-managed-services" className="contextual-internal-link">{"cloud infrastructure"}</Link>{" scale. Our agreements can be structured as fully managed fixed-fee operational contracts or flexible retained engineering hours, with no hidden surprise surcharges."}</>,
    category: "pricing",
  },
  {
    question: "Where are your engineering teams and operations centers located?",
    answer:
      <>{"Devopstrio operates a global follow-the-sun model with corporate headquarters in "}<Link href="/locations/managed-it-services-london" className="contextual-internal-link">{"London (UK)"}</Link>{", regional engineering in Tennessee (USA), and dedicated round-the-clock Cloud & SOC operations centers in Bengaluru and Chennai (India). This guarantees true 24/7/365 coverage without handover delays."}</>,
    category: "general",
  },
];
