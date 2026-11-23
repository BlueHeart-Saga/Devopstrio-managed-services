import { Metadata } from "next";
import { CloudProviderLandingView } from "@/components/cloud/CloudProviderLandingView";
import { getProvider } from "@/data/cloud";

export async function generateMetadata(): Promise<Metadata> {
  const provider = getProvider("hybrid-cloud")!;
  const title = "Hybrid Cloud Managed Services Provider UK | 24/7 Hybrid MSP | Devopstrio";
  const description = provider.heroSubheadline;

  return {
    title,
    description,
    alternates: {
      canonical: "https://msp.devopstrio.co.uk/hybrid-cloud",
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
