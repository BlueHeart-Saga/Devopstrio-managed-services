import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import AssessmentClient from "./AssessmentClient";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { RepresentativeCTA } from "@/components/ui/RepresentativeCTA";

export const metadata: Metadata = buildMetadata({
  title: "Free IT & Cloud Security Assessment | Devopstrio",
  description:
    "Claim a comprehensive IT, cloud infrastructure, and cybersecurity health audit. Identify vulnerabilities, cost leaks, and architecture risks with zero lock-in.",
  path: "/request-it-assessment",
  section: "Free Assessment",
  keywords: ["free IT assessment", "cloud security assessment", "IT audit UK", "cyber security assessment", "infrastructure review"],
});

export default function RequestITAssessmentPage() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 relative z-10">
        <Breadcrumbs currentPath="/request-it-assessment" items={[{ name: "Free IT Assessment" }]} />
      </div>
      <AssessmentClient />
      <RepresentativeCTA
        title="Speak Directly With A Senior"
        highlightText="Solutions Architect Today."
        description="Need urgent technical guidance or bespoke enterprise deployment advice? Speak directly with our lead solutions architects across our global operations centers."
        primaryButtonText="Book Architect Consultation"
        primaryButtonLink="/request-consultation"
        secondaryButtonText="View Contractual SLAs"
        secondaryButtonLink="/service-level-agreements"
      />
    </>
  );
}
