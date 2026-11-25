import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { servicesData } from "@/data/servicesData";
import { ArrowRight } from "lucide-react";
import { ManagedServicesHero } from "@/components/services/ManagedServicesHero";
import { AccordionFaqSection, FaqItemWithTags } from "@/components/ui/AccordionFaqSection";

export const metadata: Metadata = {
  title: "Managed Technology Services Catalogue | Devopstrio",
  description:
    "Explore Devopstrio's complete managed technology services catalogue: workplace IT, Microsoft Azure, AWS, Google Cloud, DevOps, Kubernetes, 24/7 SOC, and disaster recovery.",
  alternates: {
    canonical: "/managed-services",
  },
};

const MANAGED_SERVICES_FAQS: FaqItemWithTags[] = [
  {
    question: "What makes Devopstrio different from other consultancies?",
    answer: (
      <>
        We don&apos;t publish standard rigid rates because every engagement is different — and we refuse to quote without understanding your actual situation first. What we can tell you: our <span className="font-light text-rose-500">global delivery model</span> typically saves clients 15–50% compared to in-house hiring or traditional consultancy rates. Every proposal includes a clear cost-benefit analysis. No hidden fees, no scope creep surprises.
      </>
    ),
    tags: ["15–50% Direct Savings", "Fixed-Scope Available", "Transparent Billing"],
  },
  {
    question: "How do you price your managed services?",
    answer: (
      <>
        We offer flat, transparent monthly agreements tailored to your specific scope—from dedicated workplace support to multi-cloud engineering. What we can tell you: our <span className="font-light text-rose-500">global delivery model</span> typically saves clients 15–50% compared to in-house hiring or traditional consultancy retainers. No hidden fees, no scope creep surprises.
      </>
    ),
    tags: ["15–50% Direct Savings", "Fixed-Scope Available", "Transparent Billing"],
  },
  {
    question: "Do you work with startups or only enterprises?",
    answer: (
      <>
        We partner with both. We support high-growth VC-backed startups scaling their production Kubernetes clusters, mid-market businesses requiring a complete outsourced IT department, and global enterprises modernizing mission-critical legacy platforms.
      </>
    ),
    tags: ["VC-Backed Startups", "Mid-Market MSP", "Enterprise Platforms"],
  },
  {
    question: "How quickly can you start?",
    answer: (
      <>
        Standard onboarding is accomplished in <span className="font-light text-rose-500">7 to 14 business days</span>. We begin with a non-intrusive discovery audit under mutual NDA, configure continuous observability, and take over incident monitoring without downtime.
      </>
    ),
    tags: ["7–14 Day Fast Track", "Zero Downtime Intake", "Mutual NDA"],
  },
  {
    question: "What certifications do you hold?",
    answer: (
      <>
        Our senior team holds premier certifications including AWS Solutions Architect Professional &amp; DevOps Engineer, Microsoft Azure Solutions Architect Expert, Google Cloud Professional Architect, and Certified Kubernetes Administrator (CKA/CKS).
      </>
    ),
    tags: ["AWS Pro / Azure Expert", "CKA / CKS Kubernetes", "HashiCorp Certified"],
  },
  {
    question: "What contractual SLAs do you guarantee for critical production outages?",
    answer: (
      <>
        We contractually commit to an <span className="font-light text-rose-500">under 15-minute response time</span> for Priority 1 critical incidents with 99.99% infrastructure availability targets, legally codified in our Master Services Agreement with financial credits.
      </>
    ),
    tags: ["< 15-Min Critical SLA", "99.99% Availability", "Financial Credits"],
  },
  {
    question: "Do we retain 100% root ownership of our cloud accounts and code?",
    answer: (
      <>
        Yes, 100%. You maintain direct root ownership of all cloud subscriptions (AWS, Azure, GCP), code repositories, and credentials. We configure infrastructure using open-standard Terraform and GitOps pipelines with zero proprietary lock-in.
      </>
    ),
    tags: ["100% Client Sovereignty", "Open Terraform / IaC", "Zero Lock-In"],
  },
  {
    question: "Can Devopstrio help optimize our monthly cloud spend?",
    answer: (
      <>
        Yes. Continuous FinOps governance is baked into every managed cloud tier. We systematically eliminate cloud waste, rightsizing underutilized compute and configuring commitment discounts to regularly generate <span className="font-light text-rose-500">25% to 40% OPEX savings</span>.
      </>
    ),
    tags: ["25–40% OPEX Reduction", "Continuous Rightsizing", "FinOps Governance"],
  },
  {
    question: "How do you handle 24/7 security monitoring and threat response?",
    answer: (
      <>
        Our 24/7 Security Operations Center (SOC) provides continuous telemetry monitoring, automated MDR threat containment, vulnerability patching, and security posture enforcement aligned with ISO 27001 and Cyber Essentials Plus.
      </>
    ),
    tags: ["24/7 Human SOC", "MDR Containment", "ISO 27001 Aligned"],
  },
  {
    question: "Can we co-manage infrastructure alongside our in-house engineering team?",
    answer: (
      <>
        Yes. We frequently operate in a co-managed model, augmenting your existing developers with round-the-clock SRE shifts, infrastructure automation, and Tier-3 escalation support while your team retains full control over feature development.
      </>
    ),
    tags: ["Co-Managed Model", "Team Augmentation", "Tier-3 Escalation"],
  },
];

export default function ManagedServicesHubPage() {
  const categories = [
    {
      id: "it-management",
      name: "Managed IT & Workplace",
      tagline: "Proactive workstation fleets, automated MDM, user onboarding, and enterprise helpdesk operations.",
    },
    {
      id: "cloud",
      name: "Cloud & FinOps",
      tagline: "Certified Azure, AWS, and GCP cloud architecture, 24/7 telemetry, and continuous FinOps optimization.",
    },
    {
      id: "cybersecurity",
      name: "Cybersecurity & SOC",
      tagline: "24/7 human-led SOC surveillance, MDR containment, and Cyber Essentials / ISO alignment.",
    },
    {
      id: "devops",
      name: "DevOps & Platform Engineering",
      tagline: "Platform engineering, automated GitOps CI/CD pipelines, Kubernetes, and 99.99% availability.",
    },
    {
      id: "infrastructure",
      name: "Infrastructure & Business Continuity",
      tagline: "Resilient server fleets, SD-WAN networks, 24/7 DBAs, and immutable disaster recovery.",
    },
    {
      id: "ai-ops",
      name: "AI & Automation Operations",
      tagline: "Operational excellence for enterprise LLMs, GPU clusters, vector databases, and guardrails.",
    },
  ];

  return (
    <div className="bg-black min-h-screen text-white font-sans">
      {/* 1. Main Services Page Hero with React Bits <DotField /> */}
      <ManagedServicesHero />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 space-y-16">
        {/* Categories Sections */}
        <div className="space-y-16">
          {categories.map((cat) => {
            const items = servicesData.filter((s) => s.category === cat.id);
            if (items.length === 0) return null;

            return (
              <div key={cat.id} id={cat.id} className="space-y-6 scroll-mt-28">
                <div className="border-b border-white/[0.08] pb-4">
                  <h2 className="text-2xl sm:text-3xl font-light text-white tracking-wide flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    {cat.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-1 font-normal">{cat.tagline}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/managed-services/${service.slug}`}
                      className="p-6 rounded-2xl bg-zinc-950/70 border border-white/[0.08] hover:border-zinc-700/80 hover:bg-zinc-900/60 transition-all flex flex-col justify-between group"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/[0.04] text-zinc-300 border border-white/[0.06]">
                            {(service.slaTier || "Enterprise SLA").split(" - ")[0]}
                          </span>
                          {service.badge && (
                            <span className="text-[11px] px-2.5 py-0.5 rounded-full font-semibold bg-rose-500/15 text-rose-400 border border-rose-500/30">
                              {service.badge}
                            </span>
                          )}
                        </div>

                        <h3 className="text-lg sm:text-xl font-light text-white tracking-wide group-hover:text-rose-400 transition-colors mb-2">
                          {service.title}
                        </h3>

                        <p className="text-sm text-zinc-400 font-normal leading-relaxed mb-6 line-clamp-2">
                          {service.shortDescription}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs sm:text-sm font-semibold text-rose-500 group-hover:text-rose-400">
                        <span>Explore Capabilities</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* FAQ Section */}
        <div className="pt-8 border-t border-white/[0.08]">
          <AccordionFaqSection items={MANAGED_SERVICES_FAQS} />
        </div>
      </div>
    </div>
  );
}
