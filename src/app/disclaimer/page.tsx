import React from "react";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { BreadcrumbSchema } from "@/components/seo/Schemas";

export const metadata: Metadata = buildMetadata({
  title: "Legal Disclaimer & Website Terms of Use | Devopstrio",
  description:
    "Devopstrio website and managed services disclaimer outlines general information limits, professional advice exclusions, and liability boundaries.",
  path: "/disclaimer",
  section: "Legal",
  keywords: ["Devopstrio disclaimer", "website terms of use", "legal disclaimer"],
});

export default function DisclaimerPage() {
  const sections = [
    {
      id: "general-disclaimer",
      title: "General Information Only",
      content: (
        <div className="space-y-4">
          <p>
            The information provided on the Devopstrio website (devopstrio.co.uk) is for general informational and technical orientation purposes only. All information on the Site is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the Site.
          </p>
          <p>
            Under no circumstance shall we have any liability to you for any loss or damage of any kind incurred as a result of the use of the site or reliance on any information provided on the site. Your use of the site and your reliance on any information on the site is solely at your own risk.
          </p>
        </div>
      ),
    },
    {
      id: "professional-advisory",
      title: "No Professional Advisory Advice",
      content: (
        <div className="space-y-4">
          <p>
            The Site cannot and does not contain specific{" "}
            <Link href="/multi-cloud" className="text-white hover:underline font-medium transition-colors">
              cloud infrastructure architecture
            </Link>
            ,{" "}
            <Link href="/managed-services/managed-cybersecurity" className="text-white hover:underline font-medium transition-colors">
              cybersecurity audit
            </Link>
            , or corporate legal advice. The technical content, code snippets, configuration scripts, and architectural templates provided on our blog, resource page, or insights hub are for educational purposes only.
          </p>
          <p>
            They do not constitute bespoke{" "}
            <Link href="/managed-services/it-strategy-consulting" className="text-white hover:underline font-medium transition-colors">
              professional consulting advice
            </Link>{" "}
            and should not be used as a substitute for custom professional evaluations. Before taking any actions based upon such information, we encourage you to consult with the appropriate technical specialists.
          </p>
          <p>
            The use or reliance of any code samples, architectural layouts, or configuration guides contained on this site is solely at your own risk.
          </p>
        </div>
      ),
    },
    {
      id: "warranties-guarantees",
      title: "No Warranties or Guarantees",
      content: (
        <div className="space-y-4">
          <p>
            Devopstrio does not guarantee that the website is free from computer viruses, malicious scripts, software bugs, or structural defects. We do not guarantee that the Site will operate continuously without interruption, or that any identified bugs will be corrected immediately.
          </p>
          <p>
            The website and all materials published on it are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any kind, either express or implied, including but not limited to the implied warranties of merchantability, fitness for a particular purpose, or non-infringement.
          </p>
        </div>
      ),
    },
    {
      id: "external-links",
      title: "External Links Disclaimer",
      content: (
        <div className="space-y-4">
          <p>
            The Site may contain links to other websites or content belonging to or originating from third parties or links to websites and features in banners or other resources. Such external links, including those relating to cloud platform providers (such as Microsoft Azure, AWS, and Google Cloud), are not investigated, monitored, or checked for accuracy, adequacy, validity, reliability, availability, or completeness by us.
          </p>
          <p>
            We do not warrant, endorse, guarantee, or assume responsibility for the accuracy or reliability of any information offered by third-party websites linked through the site.
          </p>
        </div>
      ),
    },
    {
      id: "ip-trademarks",
      title: "Intellectual Property and Trademarks",
      content: (
        <div className="space-y-4">
          <p>
            All brand names, product names, logos, and trademarks referenced on the Devopstrio website (including AWS, Microsoft Azure, Google Cloud, Kubernetes, Terraform, Docker, etc.) are the property of their respective owners.
          </p>
          <p>
            Reference to these third-party companies, systems, or platforms does not imply or constitute an endorsement, sponsorship, or recommendation of Devopstrio by those companies, nor does it imply endorsement of those companies by Devopstrio, unless explicitly stated otherwise.
          </p>
        </div>
      ),
    },
    {
      id: "views-expressed",
      title: "Views Expressed Disclaimer",
      content: (
        <p>
          Any views or opinions represented in the blog posts, white papers, or case studies published on the Site belong solely to the individual authors and do not represent those of people, institutions, or organizations that Devopstrio may or may not be associated with in professional or personal capacity, unless explicitly stated.
        </p>
      ),
    },
    {
      id: "limitation-liability",
      title: "Limitation of Liability",
      content: (
        <p>
          To the maximum extent permitted by law, Devopstrio and its officers, directors, employees, or agents shall not be liable for any direct, indirect, incidental, special, consequential, or punitive damages arising out of your access to, use of, or inability to use the website, or any errors or omissions in the content thereof, even if Devopstrio has been advised of the possibility of such damages.
        </p>
      ),
    },
    {
      id: "governing-law",
      title: "Governing Law",
      content: (
        <p>
          This Disclaimer and all legal relationships arising out of your use of the website shall be governed by and construed in accordance with the laws of England and Wales, without giving effect to any principles of conflicts of law.
        </p>
      ),
    },
    {
      id: "pricing-information",
      title: "Pricing & Service Information",
      content: (
        <div className="space-y-4">
          <p>Prices on this website are our published rates and starting points. Your final price depends on your users, devices, cloud estate and scope, and is confirmed in a written proposal or agreement before any work starts.</p>
        </div>
      ),
    },
    {
      id: "statistics",
      title: "Statistics, Results & Case Studies",
      content: (
        <div className="space-y-4">
          <p>Figures such as cost savings, response times and uptime are based on our assessments and contractual targets. Case studies describe results for specific clients. Results vary by environment and are not a guarantee of the outcome for your organisation.</p>
        </div>
      ),
    },
    {
      id: "changes",
      title: "Changes to This Disclaimer",
      content: (
        <div className="space-y-4">
          <p>We may update this disclaimer at any time. The latest version is published on this page with its &ldquo;last updated&rdquo; date.</p>
        </div>
      ),
    },
    {
      id: "contact",
      title: "Contact Us",
      content: (
        <div className="space-y-4">
          <p>
            If you have questions, feedback, or concerns regarding any details within this Disclaimer, please contact our Legal department:
          </p>
          <div className="space-y-2 pt-2">
            <p className="font-semibold text-white text-base">Devopstrio Legal &amp; Compliance</p>
            <p className="text-zinc-300">
              Email:{" "}
              <a href="mailto:info@devopstrioglobal.com" className="text-white hover:underline font-mono">
                info@devopstrioglobal.com
              </a>
            </p>
            <p className="text-zinc-300">
              UK Office: +44 1784 640216 | India Delivery Center: 0461 2940062
            </p>
            <p className="text-zinc-300">
              Address: Devopstrio Managed Services, United Kingdom &bull; United States &bull; India
            </p>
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
          { name: "Legal", url: "/disclaimer" },
          { name: "Disclaimer", url: "/disclaimer" },
        ]}
      />
      <LegalPageLayout
        title="Disclaimer"
        subtitle="Important information about how to use the content published on this website."
        lastUpdated="November 2026"
        summary={[
          "Website content is general information, not professional advice for your situation.",
          "Published prices are starting points; your final price is confirmed in a written proposal.",
          "Statistics and case study results are examples and vary by environment.",
          "Our liability is limited as set out below and in any signed agreement.",
        ]}
        sections={sections}
      />
    </>
  );
}
