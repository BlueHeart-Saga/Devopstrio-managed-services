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
      <HeroSection />

      {/* 2. Our Operational Impact Stats */}
      <OurImpactSection />

      {/* 3. Three Business Pillars */}
      <BusinessPillars />

      {/* 3. Managed IT & Workplace Support */}
      <ManagedITSection />

      {/* 4. Cloud Operations (Azure, AWS, GCP, FinOps) */}
      <CloudManagementSection />

      {/* 5. Solutions by Business Size */}
      <SolutionsBySize />

      {/* 6. Industry Solutions */}
      <IndustryGrid />

      {/* 7. Why Devopstrio */}
      <WhyDevopstrio />

      {/* 8. Client Case Studies & Operational Metrics */}
      <CaseStudiesSection />

      {/* 9. Final High-Impact Conversion CTA */}
      <FinalCTA />
    </div>
  );
}
