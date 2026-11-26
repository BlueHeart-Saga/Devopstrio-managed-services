import React from "react";
import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";

export const metadata: Metadata = {
  title: "Managed IT Services & Multi-Cloud MSP UK | Devopstrio",
  description:
    "Proactive managed IT, multi-cloud operations (AWS, Azure, GCP), and 24/7 SOC cybersecurity for ambitious UK enterprises with contractual sub-15 minute SLAs.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Managed IT Services & Multi-Cloud MSP UK | Devopstrio",
    description:
      "Proactive managed IT, multi-cloud operations (AWS, Azure, GCP), and 24/7 SOC cybersecurity for ambitious UK enterprises with contractual sub-15 minute SLAs.",
    url: "https://msp.devopstrio.co.uk",
  },
};
import { BusinessPillars } from "@/components/home/BusinessPillars";
import { ManagedITSection } from "@/components/home/ManagedITSection";
import { CloudManagementSection } from "@/components/home/CloudManagementSection";
import { SolutionsBySize } from "@/components/home/SolutionsBySize";
import { IndustryGrid } from "@/components/home/IndustryGrid";
import { WhyDevopstrio } from "@/components/home/WhyDevopstrio";
import { CaseStudiesSection } from "@/components/home/CaseStudiesSection";
import { OurImpactSection } from "@/components/home/OurImpactSection";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full bg-black">
      {/* 1. Hero with integrated Managed Services Technology Ecosystem */}
      <section id="hero" className="snap-section w-full">
        <HeroSection />
      </section>

      {/* 2. Three Business Pillars */}
      <section id="pillars" className="snap-section w-full bg-black">
        <BusinessPillars />
      </section>

      {/* 3. Managed IT & Workplace Support */}
      <section id="managed-it" className="snap-section w-full bg-black">
        <ManagedITSection />
      </section>

      {/* 4. Cloud Operations (Azure, AWS, GCP, FinOps) */}
      <section id="cloud-operations" className="snap-section w-full bg-black">
        <CloudManagementSection />
      </section>

      {/* 5. Solutions by Business Size */}
      <section id="solutions-by-scale" className="snap-section w-full bg-black">
        <SolutionsBySize />
      </section>

      {/* 6. Industry Solutions */}
      <section id="industries" className="snap-section w-full bg-black">
        <IndustryGrid />
      </section>

      {/* 7. Why Devopstrio */}
      <section id="why-devopstrio" className="snap-section w-full bg-black">
        <WhyDevopstrio />
      </section>

      {/* 8. Client Case Studies & Operational Metrics */}
      <section id="case-studies" className="snap-section w-full bg-black">
        <CaseStudiesSection />
      </section>

      {/* 9. Operational Impact & Credibility Banner (Footer Top Side / Last Section) */}
      <section id="impact" className="snap-section w-full bg-black">
        <OurImpactSection />
      </section>
    </div>
  );
}
