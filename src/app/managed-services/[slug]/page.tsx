import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { servicesData } from "@/data/servicesData";

// Reusable Service Detail Page Components
import { ServiceHero } from "@/components/services/detail/ServiceHero";
import { ServiceOverview } from "@/components/services/detail/ServiceOverview";
import { ServiceCapabilities } from "@/components/services/detail/ServiceCapabilities";
import { ServiceInclusions } from "@/components/services/detail/ServiceInclusions";
import { ServiceLifecycle } from "@/components/services/detail/ServiceLifecycle";
import { ServiceTechStack } from "@/components/services/detail/ServiceTechStack";
import { ServiceBenefits } from "@/components/services/detail/ServiceBenefits";
import { ServiceIndustries } from "@/components/services/detail/ServiceIndustries";
import { ServiceCaseStudy } from "@/components/services/detail/ServiceCaseStudy";
import { ServiceFaq } from "@/components/services/detail/ServiceFaq";
import { ServiceRelated } from "@/components/services/detail/ServiceRelated";
import { ServiceCta } from "@/components/services/detail/ServiceCta";
import { ServiceStickyCta } from "@/components/services/detail/ServiceStickyCta";

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

const CATEGORY_NAMES: Record<string, string> = {
  "it-management": "Managed IT & Workplace",
  "cloud": "Cloud & FinOps",
  "cybersecurity": "Cybersecurity & SOC",
  "devops": "DevOps & Platform Engineering",
  "infrastructure": "Infrastructure & Business Continuity",
  "ai-ops": "AI & Automation Operations",
};

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found | Devopstrio Managed Services",
    };
  }

  const title = slug === "managed-it-services"
    ? "Managed IT Services for Modern Businesses | Devopstrio"
    : `${service.title} | Devopstrio Managed Services`;

  const description = slug === "managed-it-services"
    ? "Proactive managed IT services, 24/7 technical helpdesk, Microsoft Intune endpoint management, and seamless onboarding backed by London-based principal engineers."
    : service.shortDescription;

  return {
    title,
    description,
    alternates: {
      canonical: `/managed-services/${service.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://msp.devopstrio.co.uk/managed-services/${service.slug}`,
      type: "website",
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const categoryName = CATEGORY_NAMES[service.category] || "Managed Services";
  const categoryHref = `/managed-services#${service.category}`;

  // Structured Schema.org JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.title,
    "description": service.shortDescription,
    "provider": {
      "@type": "Organization",
      "name": "Devopstrio",
      "url": "https://msp.devopstrio.co.uk",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "128 City Road",
        "addressLocality": "London",
        "postalCode": "EC1V 2NX",
        "addressCountry": "GB",
      },
    },
    "serviceType": categoryName,
    "areaServed": ["United Kingdom", "United States", "India", "Global"],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Devopstrio Managed Services",
      "itemListElement": service.scopeOfServices.map((scope) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": scope.title,
          "description": scope.description,
        },
      })),
    },
  };

  // Related Services in Category
  const relatedServices = servicesData
    .filter((s) => s.slug !== service.slug)
    .sort((a, b) => (a.category === service.category ? -1 : 1))
    .slice(0, 3)
    .map((s) => ({
      slug: s.slug,
      title: s.title,
      description: s.shortDescription,
      badge: s.badge,
      categoryName: CATEGORY_NAMES[s.category] || "Managed Service",
    }));

  // =========================================================================
  // SPECIFIC DATA FOR MANAGED IT SERVICES (MASTER DETAIL TEMPLATE)
  // =========================================================================
  const isManagedIt = slug === "managed-it-services";

  const heroHeadline = isManagedIt
    ? "Managed IT Services for Modern Businesses"
    : service.heroHeadline;

  const heroSubheadline = isManagedIt
    ? "Proactive IT management, secure workplace operations, and reliable 24/7 technical support backed by London-based principal engineers."
    : service.heroSubheadline;

  const overviewParagraphs = isManagedIt
    ? [
        "In modern hybrid organizations, technology should be an invisible accelerator—not a daily source of employee friction. Traditional MSP helpdesks rely on junior gatekeepers, rigid ticket queues, and slow response scripts. When a laptop fails or permissions stall, business momentum grinds to a halt.",
        "Devopstrio delivers an integrated Managed IT partnership. We standardize your workstation fleet, deploy automated mobile device management (Intune & Jamf), enforce enterprise identity security (Microsoft Entra ID), and embed senior engineers directly into your ongoing operations with guaranteed under-15-minute response times for critical incidents.",
      ]
    : [service.devopstrioSolution];

  const challenges = isManagedIt
    ? [
        "Recurring workstation crashes, slow networks, and lost employee productivity.",
        "Slow, unresponsive helpdesks leaving critical business tickets unresolved for days.",
        "Disorganized hybrid onboarding where remote new hires wait a week for working laptops.",
        "Fragmented software licenses, unpatched operating systems, and shadow IT security risks.",
      ]
    : service.businessChallenges;

  const capabilities = isManagedIt
    ? [
        {
          number: "01",
          title: "24/7 Multi-Tier Helpdesk & End-User Support",
          description: "Rapid technical assistance across phone, email, and direct Slack/Teams integration. Instant triage by certified senior engineers without bureaucratic ticket queues.",
          deliverables: ["Direct Slack / Teams ticketing channels", "Remote desktop diagnostics & resolution", "Guaranteed < 15-min critical incident response"],
          iconType: "helpdesk" as const,
        },
        {
          number: "02",
          title: "Endpoint Management & Automated MDM",
          description: "Zero-touch provisioning and configuration across Windows and macOS fleets using Microsoft Intune and Jamf Pro. Standardized security and continuous compliance.",
          deliverables: ["Windows Autopilot & Apple Business Manager", "Full-disk encryption (BitLocker / FileVault)", "Automated configuration profiles & compliance"],
          iconType: "endpoint" as const,
        },
        {
          number: "03",
          title: "Identity & Microsoft 365 Governance",
          description: "Enterprise-grade identity administration with Microsoft Entra ID and Okta. Centralized user lifecycle management, role-based access, and Multi-Factor Authentication.",
          deliverables: ["Zero-Trust Conditional Access policies", "Automated employee onboarding & offboarding", "Single Sign-On (SSO) across enterprise SaaS"],
          iconType: "identity" as const,
        },
        {
          number: "04",
          title: "Silent Patch Automation & Vulnerability Hardening",
          description: "Automated, out-of-hours operating system and third-party software updates. Rigorously tested rollout rings prevent zero-day exploits without interrupting employee workday.",
          deliverables: ["Silent out-of-hours patch deployments", "Third-party application updates (Zoom, Chrome, Slack)", "Automated rollback protections"],
          iconType: "patching" as const,
        },
        {
          number: "05",
          title: "Hardware Lifecycle & Global Device Logistics",
          description: "End-to-end device procurement, asset tagging, secure courier dispatch, loaner pool management, and WEEE-compliant certified data destruction.",
          deliverables: ["Pre-enrolled corporate hardware delivery", "Global hardware refresh roadmaps", "Certified secure disposal & sanitization"],
          iconType: "lifecycle" as const,
        },
        {
          number: "06",
          title: "Managed Workplace Endpoint Security",
          description: "Advanced Endpoint Detection and Response (EDR) powered by SentinelOne and CrowdStrike. 24/7 behavioral telemetry to quarantine malware and ransomware instantly.",
          deliverables: ["24/7 automated threat isolation", "USB and external device restrictions", "Cyber Essentials & ISO 27001 hardening"],
          iconType: "security" as const,
        },
      ]
    : service.scopeOfServices.map((s, idx) => ({
        number: `0${idx + 1}`,
        title: s.title,
        description: s.description,
        deliverables: ["Senior-led operational delivery", "24/7 proactive monitoring telemetry", "Standardized enterprise documentation"],
        iconType: "default" as const,
      }));

  const inclusions = isManagedIt
    ? [
        {
          title: "Device & Endpoint Management",
          description: "Comprehensive management of Windows, macOS, and mobile fleets.",
          items: [
            "Microsoft Intune & Jamf MDM policy configuration",
            "Full-disk encryption enforcement (BitLocker & FileVault)",
            "Automated zero-touch device enrollment (Autopilot)",
            "Continuous endpoint health and telemetry monitoring",
            "Remote emergency device locking and cryptographic wipe",
          ],
        },
        {
          title: "Helpdesk & Operational Support",
          description: "Direct, multi-channel technical assistance for your global workforce.",
          items: [
            "24/7/365 follow-the-sun engineer coverage across UK, USA, India",
            "Direct Slack and Microsoft Teams helpdesk channels",
            "Contractual under-15-minute P1 critical triage SLA",
            "Scheduled on-site dispatch across London and regional hubs",
            "Dedicated senior escalation engineers (no junior triagers)",
          ],
        },
        {
          title: "Cloud Identity & vCIO Governance",
          description: "Strategic roadmapping, license management, and identity security.",
          items: [
            "Microsoft 365 and Google Workspace administration",
            "Microsoft Entra ID Conditional Access and MFA policies",
            "Quarterly vCIO business reviews (QBRs) and IT roadmaps",
            "SaaS software license auditing and cost optimization",
            "Cyber Essentials and ISO 27001 compliance alignment",
          ],
        },
      ]
    : [
        {
          title: "Core Service Delivery",
          description: "Operational scope delivered under our enterprise managed agreement.",
          items: service.scopeOfServices.slice(0, 3).map((s) => s.title),
        },
        {
          title: "Monitoring & Governance",
          description: "Continuous telemetry, SLA compliance, and health monitoring.",
          items: service.keyCapabilities.slice(0, 4),
        },
        {
          title: "Support & Escalation",
          description: "Multi-tier assistance backed by certified cloud architects.",
          items: [
            "24/7 Follow-the-sun operations coverage",
            "Under 15-minute response on P1 incidents",
            "Dedicated Slack/Teams communication channels",
          ],
        },
      ];

  const lifecycleSteps = isManagedIt
    ? [
        {
          step: "01",
          title: "Discover & Inventory",
          description: "Comprehensive discovery audit of all existing laptops, desktops, network hardware, licenses, and SaaS tools across all employee locations.",
          outcome: "Consolidated Asset & Topology Inventory",
        },
        {
          step: "02",
          title: "Assess & Benchmark",
          description: "Identification of unpatched software, security misconfigurations, out-of-warranty hardware, and compliance vulnerabilities.",
          outcome: "Workplace Security & Health Scorecard",
        },
        {
          step: "03",
          title: "Plan & Governance",
          description: "Formulation of standard device profiles, escalation paths, communication protocols, and customized contractual SLAs.",
          outcome: "Tailored Service Level Agreement (SLA)",
        },
        {
          step: "04",
          title: "Implement & Onboard",
          description: "Silent MDM enrollment, Entra ID SSO integration, security baseline deployment, and onboarding of staff into dedicated support channels.",
          outcome: "Standardized Production Environment",
        },
        {
          step: "05",
          title: "24/7 Monitor & Support",
          description: "Active follow-the-sun monitoring, automated health alerts, silent patching, and instant access to our senior engineering desk.",
          outcome: "99.99% Infrastructure Uptime & <15m Triage",
        },
        {
          step: "06",
          title: "Optimize & Evolve",
          description: "Quarterly vCIO strategic technology reviews, hardware refresh management, license rightsizing, and continuous efficiency gains.",
          outcome: "Annual IT Roadmap & Budget Forecast",
        },
      ]
    : [
        {
          step: "01",
          title: "Discover & Audit",
          description: "Complete architecture and workload analysis to understand your technical baseline.",
          outcome: "Architecture Baseline Document",
        },
        {
          step: "02",
          title: "Assess & Plan",
          description: "Identify operational risks, cost waste, and define contractual SLAs.",
          outcome: "Service Design & SLA Contract",
        },
        {
          step: "03",
          title: "Onboard & Stabilize",
          description: "Integrate monitoring telemetry, configure automation, and establish communication channels.",
          outcome: "Operational Handoff & Runbooks",
        },
        {
          step: "04",
          title: "24/7 Monitor & Operate",
          description: "Continuous follow-the-sun engineering coverage across London, USA, and India.",
          outcome: "Guaranteed SLA Uptime & Rapid Triage",
        },
        {
          step: "05",
          title: "Continuous Optimization",
          description: "Regular architecture audits, performance tuning, and FinOps cost rightsizing.",
          outcome: "Quarterly Operations Report",
        },
        {
          step: "06",
          title: "Strategic Evolution",
          description: "Proactive technology roadmap reviews to keep your business ahead of technical debt.",
          outcome: "vCIO Strategic Advisory",
        },
      ];

  const techGroups = isManagedIt
    ? [
        {
          groupName: "Endpoint MDM",
          technologies: ["Microsoft Intune", "Jamf Pro", "Apple Business Manager", "Windows Autopilot"],
        },
        {
          groupName: "Identity & Access",
          technologies: ["Microsoft Entra ID", "Okta", "Google Workspace", "Azure AD Connect"],
        },
        {
          groupName: "Security & Patching",
          technologies: ["SentinelOne EDR", "CrowdStrike Falcon", "BitLocker", "FileVault", "NinjaOne"],
        },
        {
          groupName: "Collaboration & Tools",
          technologies: ["Microsoft 365", "Microsoft Teams", "Slack Enterprise", "Cisco Meraki"],
        },
      ]
    : [
        {
          groupName: "Core Technologies",
          technologies: service.technologies,
        },
      ];

  const benefits = isManagedIt
    ? [
        {
          metric: "< 15 min",
          label: "P1 Incident Triage",
          description: "Direct connection to senior engineers for critical outages backed by financial service credits.",
        },
        {
          metric: "99.99%",
          label: "Platform SLA Uptime",
          description: "Continuous health telemetry that remediates software glitches before staff notice.",
        },
        {
          metric: "100%",
          label: "Client Sovereignty",
          description: "You retain root ownership of all hardware, cloud licenses, and directories with zero lock-in.",
        },
        {
          metric: "24/7/365",
          label: "Follow-The-Sun SRE",
          description: "Seamless global shifts across London, USA, and India with zero overnight coverage gaps.",
        },
      ]
    : service.businessBenefits.map((b) => ({
        metric: b.metric,
        label: b.label,
        description: b.description,
      }));

  const industries = [
    {
      name: "Financial Services & FinTech",
      slug: "financial-services",
      description: "High-security workstation baselines, BitLocker encryption, audit logging, and Cyber Essentials regulatory alignment.",
      complianceTags: ["FCA Aligned", "Cyber Essentials", "ISO 27001"],
      iconType: "finance" as const,
    },
    {
      name: "Healthcare & Life Sciences",
      slug: "healthcare",
      description: "Strict patient data privacy, secure clinic endpoints, encrypted storage, and robust NHS/HIPAA governance.",
      complianceTags: ["Data Privacy", "HIPAA Aligned", "GDPR"],
      iconType: "healthcare" as const,
    },
    {
      name: "Legal & Professional Services",
      slug: "professional-services",
      description: "Uninterrupted document workflows, client data confidentiality, and round-the-clock partner assistance.",
      complianceTags: ["Confidentiality", "Zero-Downtime", "24/7 Dispatch"],
      iconType: "legal" as const,
    },
    {
      name: "High-Growth Tech & SaaS",
      slug: "technology-software",
      description: "Zero-touch global laptop delivery for remote international hires, automated MDM provisioning, and Google/M365 SSO.",
      complianceTags: ["Zero-Touch MDM", "Automated SSO", "Fast Scaling"],
      iconType: "tech" as const,
    },
  ];

  const caseStudyData = {
    industry: "Global Fintech & Wealth Management",
    clientProfile: "Series B Scale-Up (250 Global Workstations across London & New York)",
    challenge: "The client was struggling with slow, inconsistent laptop setups taking up to 7 days per new hire, unpatched remote workstations, and an unresponsive ticketing helpdesk that caused frequent executive downtime.",
    solution: "Devopstrio deployed standardized Microsoft Intune and Apple Business Manager MDM, enforced Entra ID single sign-on with Conditional Access, and embedded our 24/7 follow-the-sun helpdesk directly into the client's internal Slack channels.",
    outcomes: [
      {
        stat: "< 15 Min",
        label: "P1 critical incident triage time achieved across all global offices",
      },
      {
        stat: "Zero-Touch",
        label: "Laptops ship directly to new hire doorsteps, auto-configuring on first login",
      },
      {
        stat: "100%",
        label: "Workstation compliance with full-disk encryption and automated security patching",
      },
    ],
    testimonialQuote: "Devopstrio transformed our IT from a daily source of executive frustration into an invisible, effortless engine for our global expansion.",
    testimonialAuthor: "VP of Operations, Global Wealth Management Client",
  };

  const faqs = isManagedIt
    ? [
        {
          question: "How does Devopstrio manage our hardware and devices?",
          answer: "We deploy cloud-based mobile device management (MDM) using Microsoft Intune for Windows and Jamf Pro for macOS. This allows us to securely configure laptops before they reach employees, enforce full-disk encryption (BitLocker/FileVault), and remotely wipe compromised or stolen hardware.",
        },
        {
          question: "Can our staff contact IT support outside UK business hours?",
          answer: "Yes. Devopstrio operates genuine 24/7/365 follow-the-sun global operations centers in London, the USA, and India. Your employees receive immediate assistance regardless of time zone or weekend hours.",
        },
        {
          question: "What response time is contractually guaranteed?",
          answer: "Our enterprise SLA guarantees under 15-minute response for P1 critical incidents. Routine service requests are managed under strict, transparent tier targets backed by contractual financial service credits.",
        },
        {
          question: "How are new employees onboarded with laptops and access?",
          answer: "We configure Windows Autopilot and Apple Business Manager. New laptops ship directly from distributors to employee doorsteps. Upon first login with their corporate credentials, all approved applications, security policies, and email accounts install automatically in minutes.",
        },
        {
          question: "Do you support Bring Your Own Device (BYOD) and mobile phones?",
          answer: "Yes. We configure Mobile Application Management (MAM) policies in Microsoft Intune, protecting corporate email, Teams, and documents inside an encrypted sandbox without tracking personal photos or personal apps.",
        },
        {
          question: "Do you replace our internal IT team or work alongside them?",
          answer: "We operate both models: as a fully outsourced IT department for growing businesses without internal staff, or as a co-managed partner supporting your internal IT director with 24/7 NOC monitoring, escalation engineering, and vacation coverage.",
        },
      ]
    : service.faqs;

  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-rose-500 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* SECTION 01: SERVICE HERO (With LightTunnel WebGL & Breadcrumbs) */}
      <ServiceHero
        slug={service.slug}
        categoryName={categoryName}
        categoryHref={categoryHref}
        title={service.title}
        headline={heroHeadline}
        subheadline={heroSubheadline}
        badge={service.badge || "Core Enterprise Service"}
      />

      {/* SECTION 02: INTRODUCTION & PROBLEM/SOLUTION COMPARISON */}
      <ServiceOverview
        serviceTitle={service.title}
        overviewParagraphs={overviewParagraphs}
        challenges={challenges}
        solutionHeading={isManagedIt ? "The Devopstrio Managed Partnership" : "The Devopstrio Solution"}
        solutionDescription={isManagedIt ? "Devopstrio provides proactive, senior-led workplace stewardship. We eliminate recurring IT friction by standardizing your fleet, automating patch management, and embedding senior engineers directly into your ongoing workflow." : service.devopstrioSolution}
        differentiatorBullets={isManagedIt ? [
          "Direct Slack & Microsoft Teams support integration (no slow ticketing portals)",
          "Zero-touch employee laptop onboarding delivered straight to employee doorsteps",
          "Continuous health telemetry preventing workstation crashes before users notice",
          "Contractual financial-backed SLAs with under 15-minute P1 critical triage",
        ] : service.keyCapabilities.slice(0, 4)}
      />

      {/* SECTION 03: OUR SERVICE CAPABILITIES (6 Technical Workstreams) */}
      <ServiceCapabilities
        eyebrow="Specialized Capabilities"
        heading={`Core Technical Workstreams in ${service.title}`}
        subheading="Comprehensive, proactive operational responsibilities handled continuously under your service level agreement."
        capabilities={capabilities}
      />

      {/* SECTION 04: WHAT'S INCLUDED IN OUR SERVICE (Contractual Scope) */}
      <ServiceInclusions
        heading={`What's Included in Our ${service.title}`}
        subheading="Transparent contractual scope, operational coverage, and deliverables provided under our enterprise SLA."
        categories={inclusions}
      />

      {/* SECTION 05: HOW OUR SERVICE WORKS (6-Stage Delivery Lifecycle) */}
      <ServiceLifecycle
        heading="How Our Managed Service Works"
        subheading="A structured, phased onboarding and operational methodology engineered for seamless enterprise continuity."
        steps={lifecycleSteps}
      />

      {/* SECTION 06: TECHNOLOGY & PLATFORM ECOSYSTEM */}
      <ServiceTechStack
        heading="Integrated Technology & Software Ecosystem"
        subheading="We leverage industry-standard platforms with zero proprietary lock-in, ensuring you retain 100% root sovereignty over all accounts."
        techGroups={techGroups}
      />

      {/* SECTION 07: BUSINESS BENEFITS & VERIFIED OUTCOMES */}
      <ServiceBenefits
        heading="Measurable Business Outcomes & Operational Value"
        subheading="Proven results delivered to our enterprise clients through proactive stewardship, strict SLAs, and senior-led technical operations."
        benefits={benefits}
      />

      {/* SECTION 08: INDUSTRY APPLICATIONS */}
      <ServiceIndustries
        heading="Tailored for Regulated & High-Growth Industries"
        subheading="Every sector requires distinct security baselines, regulatory compliance, and workplace operational workflows."
        industries={industries}
      />

      {/* SECTION 09: CASE STUDY & REAL-WORLD TRANSFORMATION */}
      <ServiceCaseStudy caseStudy={caseStudyData} />

      {/* SECTION 10: HIGH-INTENT OPERATIONAL FAQS */}
      <ServiceFaq serviceTitle={service.title} faqs={faqs} />

      {/* SECTION 11: RELATED MANAGED SERVICES (Cross-Linking) */}
      <ServiceRelated
        heading="Related Managed Services"
        relatedServices={relatedServices}
      />

      {/* SECTION 12: FINAL CONVERSION SECTION */}
      <ServiceCta serviceTitle={service.title} />

      {/* STICKY DESKTOP CONSULTATION CARD */}
      <ServiceStickyCta serviceTitle={service.title} />
    </div>
  );
}
