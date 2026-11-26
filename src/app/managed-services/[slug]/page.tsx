import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { servicesData } from "@/data/servicesData";
import { REDIRECTING_SERVICE_SLUGS } from "@/data/redirectingServiceSlugs";
import { CloudHubSections } from "@/components/cloud/CloudHubSections";
import { CloudChooserStrip } from "@/components/cloud/CloudChooserStrip";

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
import { AzureSubServicesShowcase } from "@/components/services/detail/AzureSubServicesShowcase";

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

  const title = service.seoTitle || `${service.title} | Devopstrio Managed Services`;
  const description = service.seoDescription || service.shortDescription;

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

  const faqs = service.faqs || [];

  // Structured Schema.org JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `https://msp.devopstrio.co.uk/managed-services/${service.slug}#service`,
        "name": service.title,
        "description": service.shortDescription,
        "provider": {
          "@id": "https://devopstrio.co.uk/#organization"
        },
        "serviceType": categoryName,
        "areaServed": ["United Kingdom", "United States", "India", "Global"],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Devopstrio Managed Services",
          "itemListElement": (service.scopeOfServices || []).map((scope) => ({
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": scope.title,
              "description": scope.description,
            },
          })),
        },
      },
      ...(faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `https://msp.devopstrio.co.uk/managed-services/${service.slug}#faqs`,
              "mainEntity": faqs.map((faq) => ({
                "@type": "Question",
                "name": faq.question,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": faq.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  // Related services: the service's own relatedServices list first, topped up
  // with same-category services. Legacy slugs that 301 elsewhere are skipped.
  const candidates = servicesData.filter(
    (s) => s.slug !== service.slug && !REDIRECTING_SERVICE_SLUGS.has(s.slug)
  );
  const curated = (service.relatedServices ?? [])
    .map((slug) => candidates.find((s) => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const relatedServices = [
    ...curated,
    ...candidates
      .filter((s) => !curated.includes(s))
      .sort((a, b) => (a.category === service.category ? -1 : 1)),
  ]
    .slice(0, 3)
    .map((s) => ({
      slug: s.slug,
      title: s.title,
      description: s.shortDescription,
      badge: s.badge,
      categoryName: CATEGORY_NAMES[s.category] || "Managed Service",
    }));

  // =========================================================================
  // 100% PURE DATA-DRIVEN ARCHITECTURE (Consumes ServiceItem with Fallbacks)
  // =========================================================================
  const heroHeadline = service.heroHeadline;
  const heroSubheadline = service.heroSubheadline;

  const rawClaims = service.claims || [
    {
      value: "< 15 min",
      label: "P1 Incident Triage SLA",
      classification: "contractual" as const,
      disclaimer: "Contractual commitment under signed Enterprise SLA agreement.",
      approved: true,
    },
    {
      value: "99.99%",
      label: "Target Platform Availability",
      classification: "contractual" as const,
      disclaimer: "Target platform availability under enterprise management.",
      approved: true,
    },
    {
      value: "24/7/365",
      label: "Follow-The-Sun Engineering",
      classification: "operational" as const,
      disclaimer: "Multi-region SRE operations across London, US, and India.",
      approved: true,
    },
    {
      value: "100%",
      label: "Client Root Sovereignty",
      classification: "operational" as const,
      disclaimer: "Client retains exclusive root ownership of all licenses, tenants, and infrastructure.",
      approved: true,
    },
  ];
  // P0 Content Governance: Only approved claims are allowed to render in production
  const claims = rawClaims.filter((c) => c.approved);

  const overviewParagraphs = service.overviewParagraphs || [service.devopstrioSolution];
  const challenges = service.challenges || service.businessChallenges || [];
  const solutionHeading = service.solutionHeading || "The Devopstrio Solution";
  const solutionDescription = service.solutionDescription || service.devopstrioSolution;
  const differentiatorBullets =
    service.differentiatorBullets || (service.keyCapabilities ? service.keyCapabilities.slice(0, 4) : []);

  const capabilities =
    service.capabilities ||
    (service.scopeOfServices || []).map((s, idx) => ({
      number: `0${idx + 1}`,
      title: s.title,
      description: s.description,
      deliverables: [
        "Senior-led operational delivery",
        "24/7 proactive monitoring telemetry",
        "Standardized enterprise documentation",
      ],
      iconType: "default" as const,
    }));

  const inclusions = service.inclusions || [
    {
      title: "Core Service Delivery",
      description: "Operational scope delivered under our enterprise managed agreement.",
      items: (service.scopeOfServices || []).slice(0, 3).map((s) => s.title),
    },
    {
      title: "Monitoring & Governance",
      description: "Continuous telemetry, SLA compliance, and health monitoring.",
      items: (service.keyCapabilities || []).slice(0, 4),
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

  const lifecycleSteps = service.lifecycleSteps || [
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
      outcome: "Guaranteed SLA Target & Rapid Triage",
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

  const techGroups = service.techGroups || [
    {
      groupName: "Core Technologies",
      technologies: service.technologies || [],
    },
  ];

  const benefits =
    service.benefits ||
    (service.businessBenefits || []).map((b) => ({
      metric: b.metric,
      label: b.label,
      description: b.description,
      classification: "operational" as const,
    }));

  const defaultIndustries = [
    {
      name: "Financial Services & FinTech",
      slug: "financial-services",
      description:
        "High-security workstation baselines, BitLocker encryption, audit logging, and Cyber Essentials regulatory alignment.",
      complianceTags: ["FCA Aligned", "Cyber Essentials", "ISO 27001"],
      iconType: "finance" as const,
    },
    {
      name: "Healthcare & Life Sciences",
      slug: "healthcare",
      description:
        "Strict patient data privacy, secure clinic endpoints, encrypted storage, and robust NHS DSPT and UK GDPR governance.",
      complianceTags: ["Data Privacy", "NHS DSPT", "UK GDPR"],
      iconType: "healthcare" as const,
    },
    {
      name: "Legal & Professional Services",
      slug: "professional-services",
      description:
        "Uninterrupted document workflows, client data confidentiality, and round-the-clock partner assistance.",
      complianceTags: ["Confidentiality", "Zero-Downtime", "24/7 Dispatch"],
      iconType: "legal" as const,
    },
    {
      name: "High-Growth Tech & SaaS",
      slug: "technology-software",
      description:
        "Zero-touch global laptop delivery for remote international hires, automated MDM provisioning, and Google/M365 SSO.",
      complianceTags: ["Zero-Touch MDM", "Automated SSO", "Fast Scaling"],
      iconType: "tech" as const,
    },
  ];

  const industries = service.industries || defaultIndustries;

  const defaultCaseStudy = {
    type: "representative" as const,
    industry: "Enterprise Operations",
    clientProfile: "Representative Operational Blueprint (Multi-Region Enterprise Deployment)",
    challenge:
      "The organization suffered from fragmented operations, inconsistent environment baselines, and frequent service delays.",
    solution:
      "Devopstrio deployed standardized automation pipelines, 24/7 follow-the-sun monitoring, and proactive engineering stewardship.",
    outcomes: [
      {
        stat: "< 15 Min",
        label: "P1 critical incident triage target under signed enterprise SLA terms",
      },
      {
        stat: "99.99%",
        label: "Target platform availability achieved across managed infrastructure",
      },
      {
        stat: "100%",
        label: "Operational sovereignty with full client access and transparent logging",
      },
    ],
    authorizationVerified: false,
  };

  const caseStudyData = service.caseStudy || defaultCaseStudy;

  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-rose-500 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* SECTION 01: SERVICE HERO (With LightTunnel WebGL & Breadcrumbs) */}
      <ServiceHero
        slug={service.slug}
        currentPath={`/managed-services/${service.slug}`}
        title={service.title}
        headline={heroHeadline}
        subheadline={heroSubheadline}
        badge={service.badge || "Core Enterprise Service"}
        claims={claims}
        heroCtas={service.heroCtas}
      />

      {/* SECTION 02: INTRODUCTION & PROBLEM/SOLUTION COMPARISON */}
      <ServiceOverview
        serviceTitle={service.title}
        overviewParagraphs={overviewParagraphs}
        challenges={challenges}
        solutionHeading={solutionHeading}
        solutionDescription={solutionDescription}
        differentiatorBullets={differentiatorBullets}
      />

      {/* SPECIALIZED AZURE PRACTICE ECOSYSTEM SHOWCASE (For Azure Core & Sub-Services) */}
      {service.slug === "azure-managed-services" && (
        <AzureSubServicesShowcase currentSlug={service.slug} isParentPage={true} />
      )}

      {/* CLOUD HUB: choose a cloud + every cloud service, linked */}
      {service.slug === "cloud-managed-services" ? (
        <CloudHubSections />
      ) : (
        <CloudChooserStrip generalSlug={service.slug} serviceTitle={service.title} />
      )}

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

      {/* SISTER AZURE PRACTICES SHOWCASE */}
      {service.slug.startsWith("azure-") && service.slug !== "azure-managed-services" && (
        <AzureSubServicesShowcase currentSlug={service.slug} isParentPage={false} />
      )}

      {/* SECTION 11: RELATED MANAGED SERVICES (Cross-Linking) */}
      <ServiceRelated
        heading="Related Managed Services"
        relatedServices={relatedServices}
      />

      {/* SECTION 12: FINAL CONVERSION SECTION */}
      <ServiceCta serviceTitle={service.title} finalCta={service.finalCta} />
    </div>
  );
}
