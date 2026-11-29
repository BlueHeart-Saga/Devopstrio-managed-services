import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { CloudProviderLandingView } from "@/components/cloud/CloudProviderLandingView";
import { getProvider } from "@/data/cloud";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Hybrid Cloud Managed Service Provider UK | Devopstrio MSP",
    description:
      "Hybrid Cloud Managed Service Provider UK: Devopstrio unites on-premises, colocation and public cloud under one SLA with 24/7 monitoring and connectivity.",
    path: "/hybrid-cloud",
    section: "Hybrid Cloud",
    keywords: ["Hybrid Cloud Managed Service Provider UK", "hybrid cloud managed services UK", "hybrid cloud MSP UK", "hybrid IT managed services UK", "managed hybrid cloud hosting UK", "hybrid cloud management London", "on-premises to cloud managed service UK"],
  });
}

export default function HybridCloudLandingPage() {
  return <CloudProviderLandingView providerSlug="hybrid-cloud" />;
}
