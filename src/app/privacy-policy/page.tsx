import React from "react";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { BreadcrumbSchema } from "@/components/seo/Schemas";
import { AccordionFaqSection, FaqItemWithTags } from "@/components/ui/AccordionFaqSection";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy & Data Protection Rights | Devopstrio",
  description:
    "Devopstrio privacy policy outlines our data collection, processing, and protection practices for enterprise cloud, cybersecurity, and managed IT services.",
  path: "/privacy-policy",
  section: "Legal",
  keywords: ["Devopstrio privacy policy", "data protection rights", "UK GDPR privacy", "personal data"],
});

const privacyFaqs: FaqItemWithTags[] = [
  {
    question: "How does Devopstrio protect personal data under GDPR and UK Data Protection laws?",
    answer: "We act as Data Controller and Data Processor under strict ISO 27001, Cyber Essentials, and SOC-2 guidelines, utilizing TLS 1.3 encryption in transit, AES-256 at rest, and zero-trust RBAC access controls.",
  },
  {
    question: "Does Devopstrio sell or share personal data with third parties?",
    answer: "No. Devopstrio maintains a strict policy never to sell, rent, or trade personal data to third parties for marketing purposes.",
  },
  {
    question: "Is Devopstrio a Data Controller or a Data Processor?",
    answer: "Both, depending on the relationship. We act as Data Controller for website visitors and consultation requests, and as Data Processor when monitoring, patching or managing infrastructure on behalf of our corporate clients.",
  },
  {
    question: "What personal information does Devopstrio collect?",
    answer: "Information you provide through forms, assessments, newsletter sign-ups and service requests (identity, contact and professional details), plus technical data collected automatically when you browse, such as IP address, browser type, pages visited and general location.",
  },
  {
    question: "How does Devopstrio use my information?",
    answer: "Only for legitimate business purposes: delivering managed services, improving website performance, sending insights and newsletters you can opt out of, and protecting our platforms against unauthorised access and malware.",
  },
  {
    question: "How long does Devopstrio keep personal data?",
    answer: "Only as long as needed for the purpose it was collected, including legal, regulatory, tax, accounting and reporting obligations. Data is stored in certified enterprise cloud regions with AES-256 encryption at rest and TLS 1.3 in transit.",
  },
  {
    question: "What are my data protection rights?",
    answer: "Depending on your location, you can request access to your data, correction of inaccurate data, erasure where there is no compelling reason to keep it, and you can restrict or object to processing, including direct marketing.",
  },
  {
    question: "How do I contact Devopstrio's Data Protection Officer?",
    answer: "Email info@devopstrioglobal.com, call our UK office on +44 1784 640216, or call our India delivery centre on 0461 2940062.",
  },
];

export default function PrivacyPolicyPage() {
  const sections = [
    {
      id: "introduction",
      title: "Introduction",
      content: (
        <div className="space-y-4">
          <p>
            Welcome to Devopstrio (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;). Devopstrio is a premier managed services provider specializing in 24/7{" "}
            <Link href="/multi-cloud" className="text-white hover:underline font-medium transition-colors">
              managed cloud runtimes
            </Link>
            ,{" "}
            <Link href="/managed-services/managed-cybersecurity" className="text-white hover:underline font-medium transition-colors">
              cybersecurity operations (SOC)
            </Link>
            , and proactive workplace IT support across the United Kingdom, United States, and India. We are deeply committed to protecting your privacy and securing any personal data you share with us.
          </p>
          <p>
            This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website (devopstrio.co.uk), engage with our advisory assessments, or utilize our 24/7 technical engineering services. It also details your rights regarding your personal data under global data protection regulations, including the UK GDPR, EU GDPR, and the Data Protection Act 2018.
          </p>
          <p>
            Depending on your relationship with us, Devopstrio may act as either a <strong>Data Controller</strong> (e.g., when deciding how to process information from website visitors or consultation requests) or a <strong>Data Processor</strong> (e.g., when monitoring, patching, or managing enterprise infrastructure on behalf of our corporate clients).
          </p>
        </div>
      ),
    },
    {
      id: "information-we-collect",
      title: "Information We Collect",
      content: (
        <div className="space-y-6">
          <p>
            We collect information that identifies, relates to, describes, or is reasonably capable of being associated with you. The categories of information we collect depend on the nature of your interaction with Devopstrio.
          </p>

          <div className="space-y-3">
            <h3 className="text-base sm:text-lg font-medium text-white">
              Personal Identifiable Information (PII) Provided Voluntarily
            </h3>
            <p>
              We collect contact and professional information when you fill out contact forms, book an assessment, subscribe to our newsletter briefing, or initiate a service request. This includes:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-zinc-300 marker:text-zinc-500">
              <li>
                <strong className="text-white">Identity Data:</strong> First name, last name, title, and job role.
              </li>
              <li>
                <strong className="text-white">Contact Data:</strong> Corporate email address, telephone number, physical office address, and country.
              </li>
              <li>
                <strong className="text-white">Professional Data:</strong> Company name, department, industry sector, current infrastructure configurations, and technology stack parameters.
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-base sm:text-lg font-medium text-white">
              Automatically Collected Technical &amp; Usage Data
            </h3>
            <p>When you navigate our website, we automatically log metadata about your device and network interactions, including:</p>
            <ul className="list-disc pl-6 space-y-2 text-zinc-300 marker:text-zinc-500">
              <li>
                <strong className="text-white">Device Details:</strong> IP address, browser type, operating system version, screen resolution, and hardware properties.
              </li>
              <li>
                <strong className="text-white">Usage Information:</strong> Specific pages visited, duration of stay, referring URLs, click patterns, and interactions with service calculators.
              </li>
              <li>
                <strong className="text-white">Geolocation:</strong> General geographic location parsed from your IP address (country, region, or city level).
              </li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: "how-we-use-information",
      title: "How We Use Your Information",
      content: (
        <div className="space-y-4">
          <p>We process your personal information only for legitimate business purposes. Specifically, we use your data to:</p>
          <ul className="list-disc pl-6 space-y-2 text-zinc-300 marker:text-zinc-500">
            <li>
              <strong className="text-white">Deliver Services:</strong> Execute managed services agreements, establish secure monitoring, manage cloud migrations, and provide 24/7 technical support.
            </li>
            <li>
              <strong className="text-white">Optimize Website Performance:</strong> Analyze usage trends to refine navigation, improve load times, and enhance user experience.
            </li>
            <li>
              <strong className="text-white">Communications:</strong> Share engineering insights, service advisories, and newsletter briefings tailored to your preferences (subject to your opt-out rights).
            </li>
            <li>
              <strong className="text-white">Cybersecurity Protection:</strong> Identify and block unauthorized site access, prevent malware distributions, and monitor infrastructure health.
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: "legal-basis",
      title: "Legal Basis for Processing",
      content: (
        <div className="space-y-4">
          <p>Under UK GDPR we only process personal data where we have a lawful basis to do so:</p>
          <ul className="list-disc pl-6 space-y-2 marker:text-zinc-500">
            <li><strong className="text-white">Contract:</strong> to provide the services you have engaged us for, or to take steps at your request before entering into a contract.</li>
            <li><strong className="text-white">Legitimate interests:</strong> to run and secure our website, respond to enquiries and improve our services, where those interests are not outweighed by your rights.</li>
            <li><strong className="text-white">Consent:</strong> for marketing emails and non-essential cookies. You can withdraw consent at any time.</li>
            <li><strong className="text-white">Legal obligation:</strong> where we must keep or disclose information to comply with the law.</li>
          </ul>
        </div>
      ),
    },
    {
      id: "sharing",
      title: "Sharing Your Information",
      content: (
        <div className="space-y-4">
          <p>We share personal data only where necessary and with appropriate protections in place:</p>
          <ul className="list-disc pl-6 space-y-2 marker:text-zinc-500">
            <li><strong className="text-white">Service providers</strong> that host our website, systems and communications, acting on our instructions under written contracts.</li>
            <li><strong className="text-white">Devopstrio delivery teams</strong> in the UK, US and India who support your account or enquiry.</li>
            <li><strong className="text-white">Authorities or advisers</strong> where the law requires it, or to protect our rights and the security of our systems.</li>
          </ul>
          <p>We never sell, rent or trade personal data for marketing purposes.</p>
        </div>
      ),
    },
    {
      id: "international-transfers",
      title: "International Data Transfers",
      content: (
        <div className="space-y-4">
          <p>We operate across the UK, the United States and India. Where personal data is transferred outside the UK, we put in place the safeguards required by UK data protection law, such as approved contractual clauses, so it receives an equivalent level of protection.</p>
        </div>
      ),
    },
    {
      id: "data-retention",
      title: "Data Retention & Storage",
      content: (
        <div className="space-y-4">
          <p>
            We retain personal data only for as long as necessary to fulfill the purposes for which it was collected, including satisfying any legal, regulatory, tax, accounting, or reporting obligations.
          </p>
          <p>
            All production and telemetry data is stored within certified enterprise cloud regions protected by military-grade AES-256 encryption at rest and TLS 1.3 in transit.
          </p>
        </div>
      ),
    },
    {
      id: "security-measures",
      title: "Security & Access Controls",
      content: (
        <div className="space-y-4">
          <p>
            Security is fundamental to Devopstrio&apos;s operating model. We implement rigorous technical and organizational safeguards:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-zinc-300 marker:text-zinc-500">
            <li>Zero Trust network architecture with mandatory Multi-Factor Authentication (MFA).</li>
            <li>Role-Based Access Control (RBAC) enforced on the principle of least privilege.</li>
            <li>24/7 continuous vulnerability monitoring, intrusion detection, and automated log auditing.</li>
          </ul>
        </div>
      ),
    },
    {
      id: "cookies",
      title: "Cookies & Similar Technologies",
      content: (
        <div className="space-y-4">
          <p>We use strictly necessary cookies to run this website. Analytics or other non-essential cookies are only used if you choose <strong className="text-white">Accept</strong> in our cookie banner. See our <Link href="/cookie-policy">Cookie Policy</Link> for the full list and how to change your choice.</p>
        </div>
      ),
    },
    {
      id: "chat-assistant",
      title: "Website Chat Assistant",
      content: (
        <div className="space-y-4">
          <p>Questions you type into the AI Assistant on our website are matched to answers inside your browser. The conversation is kept only for your current browser session and is not sent to our team. Please do not enter sensitive personal information into the chat.</p>
        </div>
      ),
    },
    {
      id: "your-rights",
      title: "Your Data Protection Rights",
      content: (
        <div className="space-y-4">
          <p>
            Depending on your location, you hold statutory rights regarding your personal information, including:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-zinc-300 marker:text-zinc-500">
            <li><strong className="text-white">Right of Access:</strong> Request a copy of the personal data we hold about you.</li>
            <li><strong className="text-white">Right to Rectification:</strong> Request correction of inaccurate or incomplete data.</li>
            <li><strong className="text-white">Right to Erasure:</strong> Request deletion of your personal data where there is no compelling reason for its continued processing.</li>
            <li><strong className="text-white">Right to Restrict or Object:</strong> Object to processing based on legitimate interests or direct marketing.</li>
          </ul>
          <p>
            To exercise any of these rights, please contact our Data Protection Officer at{" "}
            <a href="mailto:info@devopstrioglobal.com" className="text-white hover:underline font-mono">
              info@devopstrioglobal.com
            </a>.
          </p>
        </div>
      ),
    },
    {
      id: "children",
      title: "Children\u2019s Privacy",
      content: (
        <div className="space-y-4">
          <p>Our website and services are intended for businesses and are not directed at children. We do not knowingly collect personal data from anyone under 16.</p>
        </div>
      ),
    },
    {
      id: "complaints",
      title: "Complaints",
      content: (
        <div className="space-y-4">
          <p>If you have a concern about how we handle your data, please contact us first so we can put it right. You also have the right to complain to the UK Information Commissioner&apos;s Office (ICO) at <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">ico.org.uk</a> or on 0303 123 1113.</p>
        </div>
      ),
    },
    {
      id: "changes",
      title: "Changes to This Policy",
      content: (
        <div className="space-y-4">
          <p>We may update this policy to reflect changes to our services or the law. The latest version is always published on this page with its &ldquo;last updated&rdquo; date.</p>
        </div>
      ),
    },
    {
      id: "contact",
      title: "Contact Our Trust & Privacy Team",
      content: (
        <div className="space-y-4">
          <p>For any privacy inquiries or to exercise your statutory rights, please contact:</p>
          <div className="space-y-2 pt-2">
            <p className="font-semibold text-white">Devopstrio Data Protection Officer</p>
            <p className="text-zinc-300">
              Email:{" "}
              <a href="mailto:info@devopstrioglobal.com" className="text-white hover:underline font-mono">
                info@devopstrioglobal.com
              </a>
            </p>
            <p className="text-zinc-300">UK Office Phone: +44 1784 640216</p>
            <p className="text-zinc-300">India Delivery Center Phone: 0461 2940062</p>
          </div>
        </div>
      ),
    },
  ];

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Legal", url: "/privacy-policy" },
          { name: "Privacy Policy", url: "/privacy-policy" },
        ]}
      />
      <LegalPageLayout
        title="Privacy Policy"
        subtitle="How Devopstrio collects, uses and protects personal data, and the rights you have over it."
        lastUpdated="November 2026"
        summary={[
          "We collect only the contact, professional and technical data needed to run our website and services.",
          "We never sell, rent or trade your personal data.",
          "You can access, correct, delete or object to the use of your data at any time.",
          "Non-essential cookies are only used if you accept them.",
        ]}
        sections={sections}
        faq={<AccordionFaqSection topic="how Devopstrio handles your personal data" items={privacyFaqs} fill={false} className="!bg-transparent" />}
      />
    </>
  );
}
