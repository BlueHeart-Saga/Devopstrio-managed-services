import type { Metadata } from "next";
import ConsultationClient from "./ConsultationClient";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { RepresentativeCTA } from "@/components/ui/RepresentativeCTA";

export const metadata: Metadata = {
  title: "Request IT & Cloud Consultation | Devopstrio",
  description:
    "Book a strategic consultation with principal UK cloud architects and SRE leads. Receive tailored operational roadmaps, cost analysis, and fixed proposals.",
  alternates: {
    canonical: "/request-consultation",
  },
  openGraph: {
    title: "Request IT & Cloud Consultation | Devopstrio",
    description:
      "Book a strategic consultation with principal UK cloud architects and SRE leads. Receive tailored operational roadmaps, cost analysis, and fixed proposals.",
    url: "https://msp.devopstrio.co.uk/request-consultation",
  },
};

export default function RequestConsultationPage() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 relative z-10">
        <Breadcrumbs currentPath="/request-consultation" items={[{ name: "Book a Consultation" }]} />
      </div>
      <ConsultationClient />
      <RepresentativeCTA
        title="Prefer A Detailed Technical"
        highlightText="Infrastructure Audit First?"
        description="Complete our structured engineering audit questionnaire to receive an automated architecture and compliance baseline report prior to your call."
        primaryButtonText="Start Free IT Assessment"
        primaryButtonLink="/request-it-assessment"
        secondaryButtonText="Explore Managed Services"
        secondaryButtonLink="/managed-services"
      />
    </>
  );
}
