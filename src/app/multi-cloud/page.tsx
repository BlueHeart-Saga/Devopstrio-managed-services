import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { CloudProviderLandingView } from "@/components/cloud/CloudProviderLandingView";
import { getProvider } from "@/data/cloud";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Multi-Cloud Managed Service Provider UK | Devopstrio MSP",
    description:
      "Multi-Cloud Managed Service Provider UK: Devopstrio operates AWS, Azure and Google Cloud together with 24/7 monitoring, governance, security and FinOps.",
    path: "/multi-cloud",
    section: "Multi-Cloud",
    keywords: ["Multi-Cloud Managed Service Provider UK", "multi-cloud managed services UK", "multi-cloud MSP UK", "multi-cloud management services UK", "managed AWS and Azure services UK", "multi-cloud governance and FinOps UK", "multi-cloud management London"],
  });
}

export default function MultiCloudLandingPage() {
  return <CloudProviderLandingView providerSlug="multi-cloud" />;
}
