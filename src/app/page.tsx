import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { OurImpactSection } from "@/components/home/OurImpactSection";
import { BusinessPillars } from "@/components/home/BusinessPillars";
import { ManagedITSection } from "@/components/home/ManagedITSection";
import { CloudManagementSection } from "@/components/home/CloudManagementSection";
import { SolutionsBySize } from "@/components/home/SolutionsBySize";
import { IndustryGrid } from "@/components/home/IndustryGrid";
import { WhyDevopstrio } from "@/components/home/WhyDevopstrio";
import { CaseStudiesSection } from "@/components/home/CaseStudiesSection";
import { FinalCTA } from "@/components/home/FinalCTA";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero with integrated Managed Services Technology Ecosystem */}
      <section id="hero" className="snap-section w-full">
        <HeroSection />
      </section>

      {/* 2. Our Operational Impact Stats */}
      <section id="impact" className="snap-section w-full">
        <OurImpactSection />
      </section>

      {/* 3. Three Business Pillars */}
      <section id="pillars" className="snap-section w-full">
        <BusinessPillars />
      </section>

      {/* 4. Managed IT & Workplace Support */}
      <section id="managed-it" className="snap-section w-full">
        <ManagedITSection />
      </section>

      {/* 5. Cloud Operations (Azure, AWS, GCP, FinOps) */}
      <section id="cloud-operations" className="snap-section w-full">
        <CloudManagementSection />
      </section>

      {/* 6. Solutions by Business Size */}
      <section id="solutions-by-scale" className="snap-section w-full">
        <SolutionsBySize />
      </section>

      {/* 7. Industry Solutions */}
      <section id="industries" className="snap-section w-full">
        <IndustryGrid />
      </section>

      {/* 8. Why Devopstrio */}
      <section id="why-devopstrio" className="snap-section w-full">
        <WhyDevopstrio />
      </section>

      {/* 9. Client Case Studies & Operational Metrics */}
      <section id="case-studies" className="snap-section w-full">
        <CaseStudiesSection />
      </section>

      {/* 10. Final High-Impact Conversion CTA */}
      <section id="get-started" className="snap-section w-full">
        <FinalCTA />
      </section>
    </div>
  );
}
