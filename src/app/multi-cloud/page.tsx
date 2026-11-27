import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { CloudProviderLandingView } from "@/components/cloud/CloudProviderLandingView";
import { getProvider } from "@/data/cloud";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Multi-Cloud Managed Services UK | Devopstrio",
    description:
      "Unified multi-cloud operations across AWS, Azure, and GCP. Eliminate vendor lock-in, consolidate security posture, and optimize cross-cloud expenditure.",
    path: "/multi-cloud",
    section: "Multi-Cloud",
    keywords: ["multi-cloud managed services", "multi-cloud MSP", "AWS Azure GCP management", "cross-cloud FinOps", "multi-cloud security"],
  });
}

export default function MultiCloudLandingPage() {
  return <CloudProviderLandingView providerSlug="multi-cloud" />;
}
