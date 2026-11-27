import type { Metadata } from "next";
import ContactClient from "./ContactClient";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { RepresentativeCTA } from "@/components/ui/RepresentativeCTA";

export const metadata: Metadata = {
  title: "Contact Devopstrio | UK IT Support & Cloud MSP",
  description:
    "Get in touch with Devopstrio. Speak with senior UK cloud architects and IT support leads for managed services, consultations, and technical inquiries.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Devopstrio | UK IT Support & Cloud MSP",
    description:
      "Get in touch with Devopstrio. Speak with senior UK cloud architects and IT support leads for managed services, consultations, and technical inquiries.",
    url: "https://msp.devopstrio.co.uk/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 relative z-10">
        <Breadcrumbs currentPath="/contact" items={[{ name: "Contact" }]} />
      </div>
      <ContactClient />
      <RepresentativeCTA
        title="Accelerate Your IT Transformation"
        highlightText="With Expert Engineering."
        description="Whether you need immediate 24/7 technical incident containment or strategic multi-cloud modernization, our global engineering teams are ready."
        primaryButtonText="Book Architecture Review"
        primaryButtonLink="/request-consultation"
        secondaryButtonText="Request Scope Assessment"
        secondaryButtonLink="/request-it-assessment"
      />
    </>
  );
}
