import type { Metadata } from "next";
import ServiceFinderClient from "./ServiceFinderClient";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Interactive IT Service Finder | Devopstrio",
  description:
    "Find the exact managed IT, cloud, or cybersecurity service matching your technology stack and team size. Instant recommendations with transparent pricing.",
  alternates: {
    canonical: "/service-finder",
  },
  openGraph: {
    title: "Interactive IT Service Finder | Devopstrio",
    description:
      "Find the exact managed IT, cloud, or cybersecurity service matching your technology stack and team size. Instant recommendations with transparent pricing.",
    url: "https://msp.devopstrio.co.uk/service-finder",
  },
};

export default function ServiceFinderPage() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 relative z-10">
        <Breadcrumbs currentPath="/service-finder" items={[{ name: "Service Finder" }]} />
      </div>
      <ServiceFinderClient />
    </>
  );
}
