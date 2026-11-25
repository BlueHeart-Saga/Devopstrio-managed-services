import type { Metadata } from "next";
import ConsultationClient from "./ConsultationClient";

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
  return <ConsultationClient />;
}
