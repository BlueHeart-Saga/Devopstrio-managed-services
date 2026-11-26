import { Metadata } from "next";
import { CloudProviderLandingView } from "@/components/cloud/CloudProviderLandingView";
import { getProvider } from "@/data/cloud";

export async function generateMetadata(): Promise<Metadata> {
  const title = "Devopstrio | Hybrid Cloud Managed Service Provider (MSP)";
  const description =
    "Seamless hybrid cloud architectures bridging on-premises data centers and public clouds. Unified connectivity, security compliance, and disaster recovery.";

  return {
    title,
    description,
    alternates: {
      canonical: "/hybrid-cloud",
    },
    openGraph: {
      title,
      description,
      url: "https://msp.devopstrio.co.uk/hybrid-cloud",
      type: "website",
    },
  };
}

export default function HybridCloudLandingPage() {
  return <CloudProviderLandingView providerSlug="hybrid-cloud" />;
}
