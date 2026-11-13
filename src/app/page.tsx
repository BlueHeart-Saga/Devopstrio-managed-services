import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustBar } from "@/components/home/TrustBar";
import { BusinessPillars } from "@/components/home/BusinessPillars";
import { ServiceFinderPreview } from "@/components/home/ServiceFinderPreview";
import { ManagedITSection } from "@/components/home/ManagedITSection";
import { CloudManagementSection } from "@/components/home/CloudManagementSection";
import { DevOpsSection } from "@/components/home/DevOpsSection";
import { CybersecuritySection } from "@/components/home/CybersecuritySection";
import { SolutionsBySize } from "@/components/home/SolutionsBySize";
import { IndustryGrid } from "@/components/home/IndustryGrid";
import { WhyDevopstrio } from "@/components/home/WhyDevopstrio";
import { HowWeWork } from "@/components/home/HowWeWork";
import { SLABlock } from "@/components/home/SLABlock";
import { CaseStudiesSection } from "@/components/home/CaseStudiesSection";
import { TechEcosystem } from "@/components/home/TechEcosystem";
import { FAQSection } from "@/components/home/FAQSection";
import { FinalCTA } from "@/components/home/FinalCTA";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero with interactive DotGrid canvas background */}
      <HeroSection />

      {/* 2. Valuable Clients & Technology Partners (Dual-row marquee cards section) */}
      <TrustBar />

      {/* 3. Three Business Pillars */}
      <BusinessPillars />

      {/* 4. Interactive Service Finder Qualifier */}
      <ServiceFinderPreview />

      {/* 5. Managed IT & Workplace Support */}
      <ManagedITSection />

      {/* 6. Cloud Operations (Azure, AWS, GCP, FinOps) */}
      <CloudManagementSection />

      {/* 7. DevOps, Kubernetes & Platform Engineering */}
      <DevOpsSection />

      {/* 8. Managed Cybersecurity & 24/7 SOC */}
      <CybersecuritySection />

      {/* 9. Solutions by Business Size */}
      <SolutionsBySize />

      {/* 10. Industry Solutions */}
      <IndustryGrid />

      {/* 11. Why Devopstrio */}
      <WhyDevopstrio />

      {/* 12. How We Work (7-Stage Methodology) */}
      <HowWeWork />

      {/* 13. Service Level Agreements (SLAs) */}
      <SLABlock />

      {/* 14. Client Case Studies & Operational Metrics */}
      <CaseStudiesSection />

      {/* 15. Supported Technology Ecosystem */}
      <TechEcosystem />

      {/* 16. Frequently Asked Questions */}
      <FAQSection />

      {/* 17. Final High-Impact Conversion CTA */}
      <FinalCTA />
    </div>
  );
}
