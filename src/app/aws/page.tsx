import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { CloudProviderLandingView } from "@/components/cloud/CloudProviderLandingView";
import { getProvider } from "@/data/cloud";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "AWS Managed Service Provider UK | Devopstrio MSP",
    description:
      "AWS Managed Service Provider UK: Devopstrio runs, secures and optimises AWS estates with 24/7 monitoring, FinOps, migration support and contracted SLAs.",
    path: "/aws",
    section: "AWS",
    keywords: ["AWS Managed Service Provider UK", "AWS managed services UK", "AWS MSP UK", "AWS managed service provider London", "managed AWS support UK", "AWS cloud management UK", "AWS cost optimisation services UK"],
  });
}

export default function AwsLandingPage() {
  return <CloudProviderLandingView providerSlug="aws" />;
}
