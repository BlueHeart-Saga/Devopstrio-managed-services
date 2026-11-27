import React from "react";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { BreadcrumbSchema } from "@/components/seo/Schemas";

export const metadata: Metadata = buildMetadata({
  title: "GDPR Compliance & Data Protection Framework | Devopstrio",
  description:
    "Devopstrio GDPR compliance details our commitments, data subject rights, security safeguards, and sub-processor regulations for UK and European clients.",
  path: "/gdpr",
  section: "Legal",
  keywords: ["GDPR compliance", "UK GDPR", "data protection", "Data Protection Act 2018", "GDPR managed services"],
});

export default function GDPRPage() {
  const sections = [
    {
      id: "gdpr-commitment",
      title: "GDPR Commitment Statement",
      content: (
        <div className="space-y-4">
          <p>
            The General Data Protection Regulation (GDPR) and the UK Data Protection Act 2018 establish rigorous standards for data privacy and personal data protection.
          </p>
          <p>
            At Devopstrio, we prioritize the trust, security, and privacy of our global client network. We are fully aligned with the requirements of both the UK GDPR and EU GDPR. We ensure that all personal data processed by our{" "}
            <Link href="/multi-cloud" className="text-white hover:underline font-medium transition-colors">
              managed cloud platforms
            </Link>
            ,{" "}
            <Link href="/managed-services/managed-cybersecurity" className="text-white hover:underline font-medium transition-colors">
              cybersecurity monitoring tools
            </Link>
            , and 24/7 IT operations centers is handled with the highest standards of confidentiality, integrity, and safety.
          </p>
        </div>
      ),
    },
    {
      id: "principles",
      title: "Core Data Protection Principles",
      content: (
        <div className="space-y-4">
          <p>
            All personal data processing activities conducted by Devopstrio adhere strictly to the fundamental principles set forth in Article 5 of the GDPR:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-zinc-300 marker:text-zinc-500">
            <li>
              <strong className="text-white">Lawfulness, Fairness, and Transparency:</strong> We process data lawfully and fairly, explaining all processing clearly.
            </li>
            <li>
              <strong className="text-white">Purpose Limitation:</strong> Personal data is collected only for specified, explicit, and legitimate operational purposes.
            </li>
            <li>
              <strong className="text-white">Data Minimisation:</strong> We limit personal data collection strictly to what is necessary for managed service delivery.
            </li>
            <li>
              <strong className="text-white">Accuracy:</strong> We ensure data is kept accurate and updated without delay.
            </li>
            <li>
              <strong className="text-white">Storage Limitation:</strong> Personal data is retained only for as long as required to fulfill service and regulatory obligations.
            </li>
            <li>
              <strong className="text-white">Integrity and Confidentiality:</strong> We safeguard data using advanced technical controls, encryption, and zero-trust access management.
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: "data-subject-rights",
      title: "Your Data Subject Rights",
      content: (
        <div className="space-y-4">
          <p>
            Under the GDPR, individuals residing in the UK and European Economic Area hold specific enforceable rights:
          </p>
          <div className="space-y-4 pt-1">
            <div>
              <h3 className="text-base font-medium text-white mb-1">Right of Access (DSAR)</h3>
              <p className="text-zinc-400 text-sm">
                You can request confirmation whether your personal data is being processed, and request a copy of that data free of charge.
              </p>
            </div>
            <div>
              <h3 className="text-base font-medium text-white mb-1">Right to Rectification</h3>
              <p className="text-zinc-400 text-sm">
                You have the right to request that we correct any inaccurate or incomplete personal data about you.
              </p>
            </div>
            <div>
              <h3 className="text-base font-medium text-white mb-1">Right to Erasure (&ldquo;Right to be Forgotten&rdquo;)</h3>
              <p className="text-zinc-400 text-sm">
                You can request that we delete your personal data under certain statutory conditions.
              </p>
            </div>
            <div>
              <h3 className="text-base font-medium text-white mb-1">Right to Data Portability</h3>
              <p className="text-zinc-400 text-sm">
                You have the right to receive your personal data in a structured, commonly used, machine-readable format.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "roles-and-dpa",
      title: "Data Processing Roles & DPA",
      content: (
        <div className="space-y-4">
          <p>
            <strong>As a Data Controller:</strong> Devopstrio acts as a controller for the personal data of website visitors, briefing subscribers, and client account managers.
          </p>
          <p>
            <strong>As a Data Processor:</strong> Devopstrio acts as a processor when providing 24/7 managed operations, server patching, and helpdesk support for corporate clients. In this capacity, we execute comprehensive Data Processing Agreements (DPAs) incorporating standard contractual clauses (SCCs) and International Data Transfer Agreements (IDTAs).
          </p>
        </div>
      ),
    },
    {
      id: "security-measures",
      title: "Technical & Organizational Safeguards",
      content: (
        <div className="space-y-4">
          <p>We deploy rigorous defense-in-depth measures to protect managed systems:</p>
          <ul className="list-disc pl-6 space-y-2 text-zinc-300 marker:text-zinc-500">
            <li>End-to-end encryption with TLS 1.3 in transit and AES-256 for persistent volumes.</li>
            <li>Immutable audit logging across all administrative access sessions.</li>
            <li>Mandatory annual employee data protection training and background verification.</li>
            <li>Formal incident response plan tested biannually with 72-hour breach notification protocols.</li>
          </ul>
        </div>
      ),
    },
    {
      id: "contact",
      title: "Contact the Data Protection Officer",
      content: (
        <div className="space-y-4">
          <p>To exercise your GDPR rights or request a signed Data Processing Agreement (DPA), please contact:</p>
          <div className="space-y-2 pt-2">
            <p className="font-semibold text-white">Devopstrio Data Protection Officer</p>
            <p className="text-zinc-300 text-sm">
              Email:{" "}
              <a href="mailto:info@devopstrioglobal.com" className="text-white hover:underline font-mono">
                info@devopstrioglobal.com
              </a>
            </p>
            <p className="text-zinc-300 text-sm">UK Operational Office: +44 1784 640216</p>
            <p className="text-zinc-300 text-sm">India Delivery Center: 0461 2940062</p>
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
          { name: "Legal", url: "/gdpr" },
          { name: "GDPR Compliance", url: "/gdpr" },
        ]}
      />
      <LegalPageLayout
        title="GDPR Compliance"
        lastUpdated="February 2026"
        sections={sections}
      />
    </>
  );
}
