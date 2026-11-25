import type { Metadata } from "next";
import AssessmentClient from "./AssessmentClient";

export const metadata: Metadata = {
  title: "Free IT & Cloud Security Assessment | Devopstrio",
  description:
    "Claim a comprehensive IT, cloud infrastructure, and cybersecurity health audit. Identify vulnerabilities, cost leaks, and architecture risks with zero lock-in.",
  alternates: {
    canonical: "/request-it-assessment",
  },
  openGraph: {
    title: "Free IT & Cloud Security Assessment | Devopstrio",
    description:
      "Claim a comprehensive IT, cloud infrastructure, and cybersecurity health audit. Identify vulnerabilities, cost leaks, and architecture risks with zero lock-in.",
    url: "https://msp.devopstrio.co.uk/request-it-assessment",
  },
};

export default function RequestITAssessmentPage() {
  return <AssessmentClient />;
}
