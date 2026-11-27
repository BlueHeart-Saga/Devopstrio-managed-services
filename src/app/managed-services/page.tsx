import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { ManagedServicesHero } from "@/components/services/ManagedServicesHero";
import { AccordionFaqSection, FaqItemWithTags } from "@/components/ui/AccordionFaqSection";
import { ServiceCategoryTiles } from "@/components/services/hub/ServiceCategoryTiles";
import { ServicesDirectory } from "@/components/services/hub/ServicesDirectory";
import { CloudEcosystem } from "@/components/services/hub/CloudEcosystem";
import { WhyDevopstrio } from "@/components/services/hub/WhyDevopstrio";
import {
  hubCards,
  hubCategories,
  hubCloudProviders,
  p1ResponseText,
  supportRegionsText,
} from "@/data/managedServicesHub";
import { companyData } from "@/data/companyData";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { RepresentativeCTA } from "@/components/ui/RepresentativeCTA";

export const metadata: Metadata = {
  title: "Managed Technology Services Catalogue | Devopstrio",
  description:
    "Explore Devopstrio's managed services catalogue: workplace IT support, cloud operations (AWS, Azure, GCP), DevOps automation, 24/7 SOC, and disaster recovery.",
  alternates: {
    canonical: "/managed-services",
  },
};

// -------------------------------------------------------------
// FAQs: plain-text answers feed both the accordion and FAQPage schema.
// Facts here come from companyData, pricingData and the SLA page.
// -------------------------------------------------------------
interface HubFaq {
  question: string;
  answer: string;
  link?: { label: string; href: string };
  tags?: string[];
}

const HUB_FAQS: HubFaq[] = [
  {
    question: "What are managed IT services?",
    answer:
      "Managed IT services means handing the day-to-day running of your technology to a specialist provider for a fixed monthly fee. Devopstrio monitors, supports, patches and secures your users, devices, cloud and infrastructure, so problems are prevented or fixed quickly and your team can focus on the business.",
    tags: ["Fixed Monthly Fee", "Proactive Support"],
  },
  {
    question: "Which managed services does Devopstrio offer?",
    answer: `We offer ${hubCards.length} managed services across ${hubCategories.length} categories: ${hubCategories
      .map((c) => c.name)
      .join(", ")}. You can take a single service or combine several under one agreement.`,
    link: { label: "Browse the services directory", href: "#services-directory" },
  },
  {
    question: "How much do managed IT services cost?",
    answer:
      "We charge a fixed monthly price based on your users, devices and the services you choose. You get a clear quote within 48 hours, there are no ticket fees on any plan, and the onboarding fee is waived on 12-month agreements.",
    link: { label: "See pricing", href: "/pricing" },
    tags: ["Quote in 48 Hours", "No Ticket Fees"],
  },
  {
    question: "How quickly do you respond to critical issues?",
    answer: `We respond to critical (P1) incidents in ${p1ResponseText}. Our engineers work a 24/7 follow-the-sun model across ${supportRegionsText}, and response targets are written into your service agreement.`,
    link: { label: "View our SLAs", href: "/service-level-agreements" },
    tags: ["24/7 Coverage", "Contracted SLAs"],
  },
  {
    question: "Do you work with small businesses as well as enterprises?",
    answer:
      "Yes. We support small and mid-sized UK businesses that need a complete outsourced IT team, growing companies scaling their cloud and DevOps platforms, and larger organisations that need specialist cover alongside their own staff.",
  },
  {
    question: "Can you work alongside our in-house IT team?",
    answer:
      "Yes. With co-managed IT your team keeps ownership and we add capacity, out-of-hours cover, monitoring and security tooling, and senior escalation engineers. We agree a clear split of responsibilities before we start.",
    link: { label: "Co-Managed IT Services", href: "/managed-services/co-managed-it-services" },
  },
  {
    question: "How long does onboarding take?",
    answer:
      "Standard onboarding takes 7 to 14 business days. We start with a discovery and security review under a mutual NDA, set up monitoring, and take over support without disrupting your users.",
    tags: ["7–14 Business Days", "Mutual NDA"],
  },
  {
    question: "Which cloud platforms do you manage?",
    answer: `We manage Microsoft Azure, AWS and Google Cloud, as well as hybrid environments that combine on-premises servers with the cloud, and multi-cloud setups. Each platform has a dedicated practice with ${hubCloudProviders
      .reduce((n, p) => n + p.count, 0)} specialist cloud services in total.`,
    link: { label: "Cloud Managed Services", href: "/managed-services/cloud-managed-services" },
  },
  {
    question: "Can you help reduce our cloud costs?",
    answer:
      "Yes. FinOps is part of our managed cloud services. We review your spend, rightsize under-used resources and recommend reservations and savings plans. Our cloud cost reviews typically find 20–40% in savings, depending on your starting point.",
    link: { label: "Managed FinOps", href: "/managed-services/managed-finops" },
  },
  {
    question: "Do we keep ownership of our accounts, data and code?",
    answer:
      "Yes. Your cloud subscriptions, Microsoft 365 tenant, data, code repositories and credentials stay in your name. We are given role-based access, build with open tools like Terraform, and there is no lock-in.",
  },
  {
    question: "What certifications do you hold?",
    answer: `${companyData.certifications.map((c) => c.name).join(", ")}. Our engineers also hold individual Microsoft, AWS, Google Cloud and Kubernetes certifications.`,
  },
];

const FAQ_ITEMS: FaqItemWithTags[] = HUB_FAQS.map((f) => ({
  question: f.question,
  tags: f.tags,
  answer: (
    <>
      {f.answer}
      {f.link && (
        <>
          {" "}
          <Link href={f.link.href} className="font-light text-rose-500 hover:text-rose-400 whitespace-nowrap">
            {f.link.label} →
          </Link>
        </>
      )}
    </>
  ),
}));

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HUB_FAQS.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function ManagedServicesHubPage() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 relative z-10">
        <Breadcrumbs currentPath="/managed-services" items={[{ name: "Managed Services" }]} />
      </div>
    <div className="bg-black min-h-screen text-white font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* 01: Hero */}
      <ManagedServicesHero />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-24 md:space-y-32">
        {/* 02: Service categories */}
        <ServiceCategoryTiles categories={hubCategories} />

        {/* 03: Full directory with search + filters */}
        <ServicesDirectory
          cards={hubCards}
          categories={hubCategories.map(({ id, name, shortName }) => ({ id, name, shortName }))}
        />

        {/* 04: Cloud providers */}
        <CloudEcosystem providers={hubCloudProviders} />

        {/* 05: Why Devopstrio */}
        <WhyDevopstrio />
      </div>

      {/* 06: FAQ */}
      <div className="border-t border-white/[0.08]">
        <AccordionFaqSection
          title="Managed IT services: common questions"
          subtitle="Straight answers on what we do, how we price it, and how quickly we respond."
          items={FAQ_ITEMS}
          headerAlign="center"
        />
      </div>

      {/* 07: Representative CTA */}
      <RepresentativeCTA
        title="Ready To Modernize Your Enterprise"
        highlightText="IT & Multi-Cloud Services?"
        description="Schedule a discovery consultation with our certified architects to design a customized managed service agreement aligned with your SLAs and budget."
        primaryButtonText="Book Architecture Review"
        primaryButtonLink="/request-consultation"
        secondaryButtonText="Request Scope Assessment"
        secondaryButtonLink="/request-it-assessment"
      />
    </div>
    </>
  );
}
