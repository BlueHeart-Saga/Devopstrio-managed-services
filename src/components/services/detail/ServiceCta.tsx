"use client";

import React from "react";
import { RepresentativeCTA } from "@/components/ui/RepresentativeCTA";

export interface ServiceCtaProps {
  serviceTitle: string;
  finalCta?: {
    heading?: string;
    description?: React.ReactNode;
    primaryLabel?: string;
    primaryHref?: string;
    secondaryLabel?: string;
    secondaryHref?: string;
  };
}

export const ServiceCta: React.FC<ServiceCtaProps> = ({ serviceTitle, finalCta }) => {
  const primaryLabel = finalCta?.primaryLabel || "Request Free IT Assessment";
  const primaryHref = finalCta?.primaryHref || "/request-it-assessment";
  const secondaryLabel = finalCta?.secondaryLabel || "Schedule 30-Min Architecture Discovery";
  const secondaryHref = finalCta?.secondaryHref || "/request-consultation";

  let title = "Ready to Modernize Your Workplace with";
  let highlightText = `${serviceTitle}?`;

  if (finalCta?.heading) {
    const raw = finalCta.heading.trim();
    if (raw.includes(" with ")) {
      const parts = raw.split(" with ");
      title = `${parts[0]} with`;
      highlightText = parts.slice(1).join(" with ");
    } else if (raw.includes(" for ")) {
      const parts = raw.split(" for ");
      title = `${parts[0]} for`;
      highlightText = parts.slice(1).join(" for ");
    } else {
      const words = raw.split(" ");
      if (words.length > 3) {
        title = words.slice(0, -2).join(" ");
        highlightText = words.slice(-2).join(" ");
      } else {
        title = raw;
        highlightText = "";
      }
    }
  }

  const description =
    finalCta?.description ||
    `Schedule an obligation-free 30-minute architecture review with our UK principal engineers to evaluate ${serviceTitle} and receive a tailored fixed-price proposal.`;

  return (
    <div className="w-full bg-black py-4 sm:py-6">
      <RepresentativeCTA
        title={title}
        highlightText={highlightText}
        description={description}
        primaryBtnText={primaryLabel.toUpperCase()}
        primaryBtnHref={primaryHref}
        secondaryBtnText={secondaryLabel.toUpperCase()}
        secondaryBtnHref={secondaryHref}
      />
    </div>
  );
};

export default ServiceCta;
