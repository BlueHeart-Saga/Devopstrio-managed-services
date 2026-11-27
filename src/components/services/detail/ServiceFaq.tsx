import React from "react";
import { AccordionFaqSection } from "@/components/ui/AccordionFaqSection";

export interface FaqItem {
  question: string;
  answer: string;
  tags?: string[];
}

export interface ServiceFaqProps {
  serviceTitle: string;
  faqs: FaqItem[];
}

/** Service/cloud detail FAQ — thin wrapper over the site-wide AccordionFaqSection. */
export const ServiceFaq: React.FC<ServiceFaqProps> = ({ serviceTitle, faqs }) => (
  <AccordionFaqSection
    topic={serviceTitle}
    items={(faqs || []).map((f) => ({
      ...f,
      tags: f.tags || ["Specialised Practice", "Enterprise SLA", "Dedicated Team"],
    }))}
  />
);

export default ServiceFaq;
