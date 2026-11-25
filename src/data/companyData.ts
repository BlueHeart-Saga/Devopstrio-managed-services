import { GlobalOffice } from "@/types";
import { siteConfig } from "@/lib/site";

export const companyData = {
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  tagline: siteConfig.tagline,
  heroHeadline: "We Manage Your Technology. You Focus on Growth.",
  heroSubheadline:
    "From core IT support and cloud operations to DevOps, cybersecurity and enterprise technology management, Devopstrio delivers proactive managed services and expert technical support that keep your business secure, reliable and ready to scale.",
  description:
    "Devopstrio is a Managed Services Provider (MSP) and technology operations partner. We deliver 24/7 IT management, multi-cloud operations, DevOps automation, and managed cybersecurity for ambitious SMEs and enterprise organizations worldwide.",
  website: siteConfig.url,
  corporateWebsite: siteConfig.corporateUrl,
  phone: siteConfig.phone,
  phoneDisplay: siteConfig.phoneDisplay,
  whatsapp: siteConfig.whatsapp,
  whatsappUrl: siteConfig.whatsappUrl,
  email: siteConfig.email,
  supportEmail: siteConfig.supportEmail,
  socials: siteConfig.socials,
  stats: [
    { value: "99.9%", label: "Platform Uptime SLA" },
    { value: "< 15m", label: "P1 Incident Response" },
    { value: "24/7/365", label: "Follow-the-Sun Operations" },
    { value: "40%+", label: "Avg. Cloud Cost Reduction" },
  ],
  slas: [
    {
      priority: "P1 - Critical Outage",
      targetResponse: "< 15 Min (Complete) / 30 Min (Business) / 1 Hr (Essentials)",
      targetResolution: "< 2 Hours",
      coverage: "24/7 follow-the-sun (UK, US, India)",
      description: "Complete service outage or severe incident. Response: under 15 min on Complete & Complete + SOC, 30 min on Business, 1 hour on Essentials (business hours).",
    },
    {
      priority: "P2 - High Urgency",
      targetResponse: "< 1 Hour",
      targetResolution: "< 4 Hours",
      coverage: "24/7/365 On-Call Engineers",
      description: "Significant degradation of system performance or loss of essential business workflow with workaround.",
    },
    {
      priority: "P3 - Standard Request",
      targetResponse: "< 4 Hours",
      targetResolution: "Same Business Day",
      coverage: "Standard Operations Hours",
      description: "User provisioning, configuration changes, scheduled maintenance, and standard technical inquiries.",
    },
    {
      priority: "P4 - Low / Informational",
      targetResponse: "< 8 Hours",
      targetResolution: "Scheduled Release Window",
      coverage: "Standard Operations Hours",
      description: "Advisory queries, minor cosmetic requests, and forward planning assessments.",
    },
  ],
  offices: siteConfig.offices as GlobalOffice[],
  certifications: [
    {
      name: "Cyber Essentials UK",
      badge: "Verified Certification",
      description: "UK National Cyber Security Centre accredited framework ensuring defense against 80%+ of common cyber attacks.",
    },
    {
      name: "ISO/IEC 27001 Aligned",
      badge: "Information Security",
      description: "Strict controls governing client data confidentiality, operational integrity, and disaster recovery procedures.",
    },
    {
      name: "Microsoft Solutions Partner",
      badge: "Azure & Modern Work",
      description: "Accredited cloud engineers specializing in Azure infrastructure and Microsoft 365 enterprise security.",
    },
    {
      name: "AWS Certified Partner",
      badge: "Cloud Architecture",
      description: "Specialized AWS DevOps and cloud infrastructure engineers delivering Well-Architected solutions.",
    },
    {
      name: "Google Cloud Partner",
      badge: "Kubernetes & Cloud Ops",
      description: "GCP certified practitioners driving containerized scalability and big-data engineering.",
    },
  ],
};
