import { Metadata } from "next";
import { CloudProviderLandingView } from "@/components/cloud/CloudProviderLandingView";
import { getProvider } from "@/data/cloud";

export async function generateMetadata(): Promise<Metadata> {
  const provider = getProvider("multi-cloud")!;
  const title = "Multi-Cloud Managed Services Provider UK | 24/7 Multi-Cloud MSP | Devopstrio";
  const description = provider.heroSubheadline;

  return {
    title,
    description,
    alternates: {
      canonical: "https://msp.devopstrio.co.uk/multi-cloud",
    },
    openGraph: {
      title,
      description,
      url: "https://msp.devopstrio.co.uk/multi-cloud",
      type: "website",
    },
  };
}

export default function MultiCloudLandingPage() {
  return <CloudProviderLandingView providerSlug="multi-cloud" />;
}
