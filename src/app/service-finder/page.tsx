import type { Metadata } from "next";
import ServiceFinderClient from "./ServiceFinderClient";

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
  return <ServiceFinderClient />;
}
