import React from "react";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { BreadcrumbSchema } from "@/components/seo/Schemas";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service & Managed Services Governance | Devopstrio",
  description:
    "Devopstrio Terms of Service outline the legal terms, client obligations, service level agreements, and governance details for our managed IT and cloud services.",
  path: "/terms-of-service",
  section: "Legal",
  keywords: ["Devopstrio terms of service", "managed services terms", "MSP contract terms"],
});

export default function TermsOfServicePage() {
  const sections = [
    {
      id: "agreement-terms",
      title: "Agreement to Terms",
      content: (
        <div className="space-y-4">
          <p>
            These Terms of Service (&ldquo;Terms&rdquo;) constitute a legally binding agreement made between you, whether personally or on behalf of an entity (&ldquo;you&rdquo; or &ldquo;Client&rdquo;), and Devopstrio Limited (&ldquo;Devopstrio,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;), concerning your access to and use of the devopstrio.co.uk website and our managed technical engineering services.
          </p>
          <p>
            By accessing the Site or engaging our managed services, you agree that you have read, understood, and agreed to be bound by all of these Terms. If you do not agree with all of these Terms, then you are expressly prohibited from using the Site and our services, and you must discontinue use immediately.
          </p>
          <p>
            Individual enterprise deliverables, service scope, support tiers, and uptime commitments are defined in executed Statements of Work (SOW) and Master Services Agreements (MSA), which incorporate these Terms by reference.
          </p>
        </div>
      ),
    },
    {
      id: "services-overview",
      title: "Scope of Managed Services",
      content: (
        <div className="space-y-4">
          <p>
            Devopstrio delivers 24/7 technical operations, infrastructure engineering, and cloud management. Core service domains include:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-zinc-300 marker:text-zinc-500">
            <li>
              <strong className="text-white">Managed Cloud Operations:</strong> Multi-cloud infrastructure orchestration, monitoring, and patch management across Microsoft Azure, AWS, and GCP.
            </li>
            <li>
              <strong className="text-white">Workplace IT &amp; Helpdesk:</strong> 24/7 IT service desk, user onboarding, endpoint management, and Microsoft 365 administration.
            </li>
            <li>
              <strong className="text-white">Cybersecurity &amp; SOC:</strong> Continuous threat detection, vulnerability remediation, endpoint protection, and compliance alignment.
            </li>
            <li>
              <strong className="text-white">DevOps &amp; Infrastructure as Code:</strong> CI/CD automation, container orchestration (Kubernetes/AKS), and release pipeline reliability.
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: "sla-commitments",
      title: "Service Level Commitments (SLA)",
      content: (
        <div className="space-y-4">
          <p>
            Our operational metrics and response targets are defined in our{" "}
            <Link href="/service-level-agreements" className="text-white hover:underline font-medium transition-colors">
              Service Level Agreements
            </Link>
            . We offer tiered response windows (e.g., 15-minute response for critical P1 outages) backed by financial service credits where stipulated in the client MSA.
          </p>
        </div>
      ),
    },
    {
      id: "client-responsibilities",
      title: "Client Responsibilities",
      content: (
        <div className="space-y-4">
          <p>To enable Devopstrio to perform managed services effectively, the Client agrees to:</p>
          <ul className="list-disc pl-6 space-y-2 text-zinc-300 marker:text-zinc-500">
            <li>Provide timely and secure authorized access to target subscriptions, infrastructure consoles, and monitoring endpoints.</li>
            <li>Designate authorized technical points of contact for change approvals and critical incident escalations.</li>
            <li>Maintain active software licenses for client-supplied commercial software and third-party SaaS tooling.</li>
            <li>Protect corporate credentials and enforce multi-factor authentication across all authorized administrative accounts.</li>
          </ul>
        </div>
      ),
    },
    {
      id: "intellectual-property",
      title: "Intellectual Property Rights",
      content: (
        <div className="space-y-4">
          <p>
            Client retains full ownership of all preexisting intellectual property, proprietary applications, confidential datasets, and customer records.
          </p>
          <p>
            Devopstrio retains ownership of our proprietary monitoring templates, automation scripts, internal diagnostic toolsets, and general infrastructure methodologies developed independently of client-specific project deliverables.
          </p>
        </div>
      ),
    },
    {
      id: "limitation-liability",
      title: "Limitation of Liability",
      content: (
        <div className="space-y-4">
          <p>
            In no event shall Devopstrio, its directors, employees, or contractors be liable for any indirect, consequential, exemplary, incidental, or punitive damages, including lost profit, lost revenue, or loss of data arising from your use of the site or services, even if we have been advised of the possibility of such damages.
          </p>
          <p>
            Liability caps for contracted managed services are specifically governed by the terms of the Master Services Agreement executed between the parties.
          </p>
        </div>
      ),
    },
    {
      id: "governing-law",
      title: "Governing Law & Dispute Resolution",
      content: (
        <p>
          These Terms and any dispute or claim arising out of or in connection with them shall be governed by and construed in accordance with the laws of England and Wales. The courts of England and Wales shall have exclusive jurisdiction to settle any dispute.
        </p>
      ),
    },
    {
      id: "fees",
      title: "Fees, Invoicing & Payment",
      content: (
        <div className="space-y-4">
          <p>Fees are set out in your proposal or order and follow our published <Link href="/pricing">pricing</Link>. There are no ticket fees on any plan. Onboarding fees, discounts and any out-of-hours or on-site rates are as stated in your agreement and on our pricing pages. Invoices are issued and payable on the schedule agreed in your contract.</p>
        </div>
      ),
    },
    {
      id: "term-termination",
      title: "Term, Renewal & Termination",
      content: (
        <div className="space-y-4">
          <ul className="list-disc pl-6 space-y-2 marker:text-zinc-500">
            <li>Standard agreements run for 12 months with an annual review.</li>
            <li>Rolling monthly terms are available on workplace and cloud plans with 30 days&apos; notice.</li>
            <li>36-month terms are available with an additional discount.</li>
            <li>If you leave, we hand over your documentation, configurations and access so there is no lock-in.</li>
          </ul>
        </div>
      ),
    },
    {
      id: "confidentiality",
      title: "Confidentiality & Data Protection",
      content: (
        <div className="space-y-4">
          <p>Each party keeps the other&apos;s confidential information private and uses it only to perform the agreement. Where we process personal data on your behalf, we act as your data processor under a data processing agreement. See our <Link href="/gdpr">GDPR Compliance</Link> and <Link href="/privacy-policy">Privacy Policy</Link> pages for details.</p>
        </div>
      ),
    },
    {
      id: "changes",
      title: "Changes to These Terms",
      content: (
        <div className="space-y-4">
          <p>We may update these website terms from time to time; the latest version is always published here. Where you have a signed agreement with us, its terms take precedence over this page.</p>
        </div>
      ),
    },
    {
      id: "contact",
      title: "Contact Information",
      content: (
        <div className="space-y-4">
          <p>If you have questions regarding these Terms, please contact our Legal &amp; Governance team:</p>
          <div className="space-y-2 pt-2">
            <p className="font-semibold text-white">Devopstrio Legal Department</p>
            <p className="text-zinc-300">
              Email:{" "}
              <a href="mailto:info@devopstrioglobal.com" className="text-white hover:underline font-mono">
                info@devopstrioglobal.com
              </a>
            </p>
            <p className="text-zinc-300">UK Support: +44 1784 640216</p>
            <p className="text-zinc-300">India Delivery Center: 0461 2940062</p>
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
          { name: "Legal", url: "/terms-of-service" },
          { name: "Terms of Service", url: "/terms-of-service" },
        ]}
      />
      <LegalPageLayout
        title="Terms of Service"
        subtitle="The terms that apply when you use our website and engage Devopstrio for managed services."
        lastUpdated="November 2026"
        summary={[
          "These terms apply to our website and, together with your signed agreement, to our services.",
          "Service levels, fees and term are set out in your agreement and our published pricing.",
          "You keep ownership of your infrastructure, data, code and accounts.",
          "A signed Master Services Agreement takes precedence over this page.",
        ]}
        sections={sections}
      />
    </>
  );
}
