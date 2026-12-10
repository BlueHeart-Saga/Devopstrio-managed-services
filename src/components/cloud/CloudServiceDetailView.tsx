import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CloudServiceItem, getProviderServices } from "@/data/cloud";
import { generalForCloudService } from "@/data/cloud/serviceMatrix";
import { servicesData } from "@/data/servicesData";
import { cloudServiceHref, serviceHref } from "@/lib/serviceUrls";

// Reusable Service Detail Page Components
import { ServiceHero } from "@/components/services/detail/ServiceHero";
import { ServiceOverview } from "@/components/services/detail/ServiceOverview";
import { ServiceCapabilities, type CapabilityItem } from "@/components/services/detail/ServiceCapabilities";
import { ServiceInclusions, type InclusionCategory } from "@/components/services/detail/ServiceInclusions";
import { ServiceLifecycle } from "@/components/services/detail/ServiceLifecycle";
import { ServiceTechStack } from "@/components/services/detail/ServiceTechStack";
import { ServiceBenefits } from "@/components/services/detail/ServiceBenefits";
import { ServiceIndustries } from "@/components/services/detail/ServiceIndustries";
import { ServiceCaseStudy } from "@/components/services/detail/ServiceCaseStudy";
import { ServiceFaq } from "@/components/services/detail/ServiceFaq";
import { ServiceRelated } from "@/components/services/detail/ServiceRelated";
import { ServiceCta } from "@/components/services/detail/ServiceCta";

interface CloudServiceDetailViewProps {
  service: CloudServiceItem;
}

export const CloudServiceDetailView: React.FC<CloudServiceDetailViewProps> = ({ service }) => {
  if (!service) {
    notFound();
  }

  const categoryName = `${service.providerName} Practice`;
  const categoryHref = `/${service.providerSlug}`;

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
  };

  // Related services in the same cloud provider: the service's own
  // relatedServices list first (unknown slugs skipped), topped up to 3 with
  // the provider's other services.
  const providerServices = getProviderServices(service.providerSlug);

  // The cloud-agnostic /managed-services page for this service, if mapped and live.
  const generalSlug = generalForCloudService(service.providerSlug, service.slug);
  const generalService = generalSlug ? servicesData.find((s) => s.slug === generalSlug) : undefined;
  const others = providerServices.filter((s) => s.slug !== service.slug);
  const curated = (service.relatedServices ?? [])
    .map((slug) => others.find((s) => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const relatedServices = [...curated, ...others.filter((s) => !curated.includes(s))]
    .slice(0, 3)
    .map((s) => ({
      slug: cloudServiceHref(s.providerSlug, s.slug),
      title: s.title,
      description: s.shortDescription,
      badge: s.badge || s.providerName,
      categoryName: `${s.providerName} Service`,
    }));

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

  const claims = rawClaims.filter((c) => c.approved);
  const overviewParagraphs = service.overviewParagraphs || [service.devopstrioSolution];
  const challenges = service.challenges || service.businessChallenges || [];
  const solutionHeading = service.solutionHeading || "The Devopstrio Solution";
  const solutionDescription = service.solutionDescription || service.devopstrioSolution;
  const differentiatorBullets =
    service.differentiatorBullets || (service.keyCapabilities ? service.keyCapabilities.slice(0, 4) : []);

  const capabilities: CapabilityItem[] =
    (service.capabilities as CapabilityItem[] | undefined) ||
    (service.scopeOfServices || []).map((s, idx) => ({
      number: `0${idx + 1}`,
      title: s.title,
      description: s.description,
      deliverables: [
        <>{"Senior-led "}<Link href="/how-we-work" className="contextual-internal-link">{"operational delivery"}</Link></>,
        <>{"24/7 "}<Link href="/cloud-observability-managed-services" className="contextual-internal-link">{"proactive monitoring telemetry"}</Link></>,
        "Standardized enterprise documentation",
      ] as React.ReactNode[],
      iconType: "default" as const,
    }));

  const inclusions: InclusionCategory[] = (service.inclusions as InclusionCategory[] | undefined) || [
    {
      title: "Core Service Delivery",
      description: "Operational scope delivered under our enterprise managed agreement.",
      items: (service.scopeOfServices || []).slice(0, 3).map((s) => s.title),
    },
    {
      title: "Monitoring & Governance",
      description: <>{"Continuous telemetry, "}<Link href="/service-level-agreements" className="contextual-internal-link">{"SLA compliance"}</Link>{", and health monitoring."}</>,
      items: (service.keyCapabilities || []).slice(0, 4),
    },
    {
      title: "Support & Escalation",
      description: "Multi-tier assistance backed by certified cloud architects.",
      items: [
        "24/7 Follow-the-sun operations coverage",
        "Under 15-minute response on P1 incidents",
        "Dedicated Slack/Teams communication channels",
      ] as React.ReactNode[],
    },
  ];

  const lifecycleSteps = service.lifecycleSteps || [
    {
      step: "01",
      title: "Discover & Audit",
      description: <>{"Complete "}<Link href="/cloud-architecture-review-managed-services" className="contextual-internal-link">{"architecture and workload analysis"}</Link>{" to understand your technical baseline."}</>,
      outcome: "Architecture Baseline Document",
    },
    {
      step: "02",
      title: "Assess & Plan",
      description: <>{"Identify operational risks, "}<Link href="/cloud-cost-optimization-managed-services" className="contextual-internal-link">{"cost waste"}</Link>{", and define "}<Link href="/service-level-agreements" className="contextual-internal-link">{"contractual SLAs"}</Link>{"."}</>,
      outcome: "Service Design & SLA Contract",
    },
    {
      step: "03",
      title: "Onboard & Stabilize",
      description: <>{"Integrate "}<Link href="/cloud-observability-managed-services" className="contextual-internal-link">{"monitoring telemetry"}</Link>{", configure automation, and establish communication channels."}</>,
      outcome: "Operational Handoff & Runbooks",
    },
    {
      step: "04",
      title: "24/7 Monitor & Operate",
      description: <>{"Continuous follow-the-sun engineering coverage across "}<Link href="/locations/managed-it-services-london" className="contextual-internal-link">{"London"}</Link>{", "}<Link href="/locations/managed-it-services-usa" className="contextual-internal-link">{"USA"}</Link>{", and "}<Link href="/locations/managed-it-services-india" className="contextual-internal-link">{"India"}</Link>{"."}</>,
      outcome: "Guaranteed SLA Target & Rapid Triage",
    },
    {
      step: "05",
      title: "Continuous Optimization",
      description: <>{"Regular "}<Link href="/cloud-architecture-review-managed-services" className="contextual-internal-link">{"architecture audits"}</Link>{", performance tuning, and "}<Link href="/finops-managed-services" className="contextual-internal-link">{"FinOps cost rightsizing"}</Link>{"."}</>,
      outcome: "Quarterly Operations Report",
    },
    {
      step: "06",
      title: "Strategic Evolution",
      description: <>{"Proactive "}<Link href="/it-strategy-consulting-managed-services" className="contextual-internal-link">{"technology roadmap reviews"}</Link>{" to keep your business ahead of technical debt."}</>,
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
        "High-security cloud baselines, encryption at rest and in transit, and regulatory compliance alignment.",
      complianceTags: ["FCA Aligned", "Cyber Essentials", "ISO 27001"],
      iconType: "finance" as const,
    },
    {
      name: "Healthcare & Life Sciences",
      slug: "healthcare",
      description:
        "Strict patient data privacy, secure cloud storage, encrypted databases, and robust NHS DSPT and UK GDPR governance.",
      complianceTags: ["Data Privacy", "NHS DSPT", "UK GDPR"],
      iconType: "healthcare" as const,
    },
    {
      name: "High-Growth Tech & SaaS",
      slug: "technology-software",
      description:
        "Scalable microservices infrastructure, multi-region failover, automated CI/CD, and zero-downtime upgrades.",
      complianceTags: ["SOC 2 Type II", "Zero-Downtime", "Fast Scaling"],
      iconType: "tech" as const,
    },
  ];

  const industries = service.industries || defaultIndustries;

  const defaultCaseStudy = {
    type: "representative" as const,
    industry: "Enterprise Operations",
    clientProfile: `Representative Operational Blueprint (${service.providerName} Deployment)`,
    challenge:
      <>{"The organization suffered from fragmented "}<Link href="/cloud-managed-services" className="contextual-internal-link">{"cloud operations"}</Link>{", "}<Link href="/cloud-cost-optimization-managed-services" className="contextual-internal-link">{"unoptimized compute costs"}</Link>{", and frequent service delays."}</>,
    solution:
      <>{"Devopstrio deployed standardized "}{service.providerName}{" landing zones, 24/7 "}<Link href="/cloud-observability-managed-services" className="contextual-internal-link">{"follow-the-sun monitoring"}</Link>{", and proactive engineering stewardship."}</>,
    outcomes: [
      {
        stat: "< 15 Min",
        label: "P1 critical incident triage target under signed enterprise SLA terms",
      },
      {
        stat: "99.99%",
        label: "Target platform availability achieved across managed cloud infrastructure",
      },
      {
        stat: "100%",
        label: "Operational sovereignty with full client access and transparent logging",
      },
    ],
    authorizationVerified: false,
  };

  const caseStudyData = service.caseStudy || defaultCaseStudy;
  const faqs = service.faqs || [];
  const sc = service.sectionCopy || {};
  // Only pass heading props that are set, so each section keeps its own defaults.
  const opt = (heading?: string, subheading?: string) => ({
    ...(heading ? { heading } : {}),
    ...(subheading ? { subheading } : {}),
  });

  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-rose-500 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* SECTION 01: SERVICE HERO (With Breadcrumbs) */}
      <ServiceHero
        slug={service.slug}
        currentPath={cloudServiceHref(service.providerSlug, service.slug)}
        parent={{ name: service.providerName, href: categoryHref }}
        title={service.title}
        headline={service.heroHeadline}
        subheadline={service.heroSubheadline}
        badge={service.badge || `${service.providerName} Service`}
        claims={claims}
        heroCtas={service.heroCtas}
      />

      {/* SECTION 02: OVERVIEW & CHALLENGES */}
      <ServiceOverview
        serviceTitle={service.title}
        overviewParagraphs={overviewParagraphs}
        challenges={challenges}
        solutionHeading={solutionHeading}
        solutionDescription={solutionDescription}
        differentiatorBullets={differentiatorBullets}
      />

      {/* SECTION 03: CAPABILITIES */}
      <ServiceCapabilities
        heading={sc.capabilitiesHeading || `Core ${service.title} Deliverables`}
        subheading={sc.capabilitiesSubheading || "Engineered operational management, continuous reliability, and technical excellence."}
        capabilities={capabilities}
      />

      {/* SECTION 04: INCLUSIONS */}
      <ServiceInclusions
        heading={sc.inclusionsHeading || "Contractual Scope & Governance"}
        subheading={sc.inclusionsSubheading || "Everything included in your dedicated managed service agreement."}
        categories={inclusions}
      />

      {/* SECTION 05: LIFECYCLE */}
      <ServiceLifecycle
        heading={sc.lifecycleHeading || "Operational Lifecycle & Delivery"}
        subheading={sc.lifecycleSubheading || "Structured methodology from assessment to 24/7 continuous engineering."}
        steps={lifecycleSteps}
      />

      {/* SECTION 06: TECH STACK */}
      <ServiceTechStack techGroups={techGroups} {...opt(sc.techHeading, sc.techSubheading)} />

      {/* SECTION 07: BENEFITS */}
      <ServiceBenefits benefits={benefits} {...opt(sc.benefitsHeading, sc.benefitsSubheading)} />

      {/* SECTION 08: INDUSTRIES */}
      <ServiceIndustries industries={industries} {...opt(sc.industriesHeading, sc.industriesSubheading)} />

      {/* SECTION 09: CASE STUDY */}
      <ServiceCaseStudy caseStudy={caseStudyData} />

      {/* SECTION 10: FAQS */}
      <ServiceFaq faqs={faqs} serviceTitle={service.title} heading={sc.faqHeading} subheading={sc.faqSubheading} />

      {/* Back-link to the cloud-agnostic version of this service */}
      {generalService && (
        <section className="bg-black pb-4">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href={serviceHref(generalService.slug)}
              className="glass-card glass-card-hover block border border-white/[0.08] hover:border-white/[0.18] transition-colors px-6 py-5 sm:px-8 sm:py-6 text-center group"
            >
              <span className="block text-sm font-light text-zinc-400">Running more than one cloud?</span>
              <span className="mt-1 block text-lg sm:text-xl font-normal text-white group-hover:text-rose-400 transition-colors">
                See {generalService.title} across Azure, AWS and Google Cloud
              </span>
            </Link>
          </div>
        </section>
      )}

      {/* SECTION 11: RELATED SERVICES */}
      <ServiceRelated
        relatedServices={relatedServices}
      />

      {/* SECTION 12: CONVERSION CTA */}
      <ServiceCta
        serviceTitle={service.title}
        finalCta={{
          heading: service.finalCta?.heading || `Ready to Scale Your ${service.title}?`,
          description:
            service.finalCta?.description ||
            `Partner with certified ${service.providerName} principal engineers. We guarantee under-15-minute response times and contractual financial SLAs.`,
          primaryLabel: service.heroCtas?.primary?.label || "Request Free Infrastructure Audit",
          primaryHref: service.heroCtas?.primary?.href || "/request-it-assessment",
          secondaryLabel: service.heroCtas?.secondary?.label || "Schedule 30-Min Architecture Discovery",
          secondaryHref: service.heroCtas?.secondary?.href || "/request-consultation",
        }}
      />
    </div>
  );
};
