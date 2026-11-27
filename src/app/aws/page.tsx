import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { CloudProviderLandingView } from "@/components/cloud/CloudProviderLandingView";
import { getProvider } from "@/data/cloud";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "AWS Managed Services Provider (MSP) UK | Devopstrio",
    description:
      "Enterprise AWS cloud solutions, architecture design, and landing zone deployments. Accelerate migration and modernization with certified UK cloud engineers.",
    path: "/aws",
    section: "AWS",
    keywords: ["AWS managed services", "AWS MSP UK", "AWS consulting", "AWS migration", "AWS cost optimisation", "AWS landing zone"],
  });
}

export default function AwsLandingPage() {
  return <CloudProviderLandingView providerSlug="aws" />;
}
