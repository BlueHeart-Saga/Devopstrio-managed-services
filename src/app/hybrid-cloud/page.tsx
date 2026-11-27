import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { CloudProviderLandingView } from "@/components/cloud/CloudProviderLandingView";
import { getProvider } from "@/data/cloud";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Hybrid Cloud Managed Services UK | Devopstrio",
    description:
      "Seamless hybrid cloud architectures bridging on-premises data centers and public clouds. Unified connectivity, security compliance, and disaster recovery.",
    path: "/hybrid-cloud",
    section: "Hybrid Cloud",
    keywords: ["hybrid cloud managed services", "hybrid cloud UK", "on-premises to cloud", "Azure Arc", "hybrid disaster recovery"],
  });
}

export default function HybridCloudLandingPage() {
  return <CloudProviderLandingView providerSlug="hybrid-cloud" />;
}
