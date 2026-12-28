import React from "react";
import { AccordionFaqSection } from "@/components/ui/AccordionFaqSection";

export interface FaqItem {
  question: string;
  answer: React.ReactNode;
  tags?: string[];
}

export interface ServiceFaqProps {
  serviceTitle: string;
  faqs: FaqItem[];
  /** Optional heading/intro overrides; the section's defaults apply when omitted. */
  heading?: string;
  subheading?: string;
}

/** Below this many of its own questions, a page is topped up with standard ones. */
const MIN_OWN_FAQS = 4;

/** Service/cloud detail FAQ — thin wrapper over the site-wide AccordionFaqSection. */
export const ServiceFaq: React.FC<ServiceFaqProps> = ({ serviceTitle, faqs, heading, subheading }) => (
  <AccordionFaqSection
    topic={serviceTitle}
    fill={(faqs || []).length < MIN_OWN_FAQS}
    {...(heading ? { title: heading } : {})}
    {...(subheading ? { subtitle: subheading } : {})}
    items={(faqs || []).map((f) => ({
      ...f,
      tags: f.tags || ["Specialised Practice", "Enterprise SLA", "Dedicated Team"],
    }))}
  />
);

export default ServiceFaq;
