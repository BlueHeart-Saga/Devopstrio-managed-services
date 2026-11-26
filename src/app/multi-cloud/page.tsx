import { Metadata } from "next";
import { CloudProviderLandingView } from "@/components/cloud/CloudProviderLandingView";
import { getProvider } from "@/data/cloud";

export async function generateMetadata(): Promise<Metadata> {
  const title = "Devopstrio | Multi-Cloud Managed Service Provider (MSP)";
  const description =
    "Unified multi-cloud operations across AWS, Azure, and GCP. Eliminate vendor lock-in, consolidate security posture, and optimize cross-cloud expenditure.";

  return {
    title,
    description,
    alternates: {
      canonical: "/multi-cloud",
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
