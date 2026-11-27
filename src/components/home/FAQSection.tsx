import React from "react";
import { faqData } from "@/data/faqData";
import { AccordionFaqSection } from "@/components/ui/AccordionFaqSection";

/** Home FAQ — uses the site-wide AccordionFaqSection. */
export const FAQSection: React.FC = () => (
  <AccordionFaqSection
    topic="partnering with Devopstrio as your global Managed Services Provider"
    items={faqData.map((f) => ({ question: f.question, answer: f.answer }))}
  />
);
