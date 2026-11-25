import type { Metadata } from "next";
import ContactClient from "./ContactClient";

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
  return <ContactClient />;
}
