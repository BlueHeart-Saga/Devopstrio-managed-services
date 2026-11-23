import { Metadata } from "next";
import { CloudProviderLandingView } from "@/components/cloud/CloudProviderLandingView";
import { getProvider } from "@/data/cloud";

export async function generateMetadata(): Promise<Metadata> {
  const provider = getProvider("azure")!;
  const title = "Microsoft Azure Managed Services Provider UK | 24/7 Azure MSP | Devopstrio";
  const description = provider.heroSubheadline;

  return {
    title,
    description,
    alternates: {
      canonical: "https://msp.devopstrio.co.uk/azure",
    },
    openGraph: {
      title,
      description,
      url: "https://msp.devopstrio.co.uk/azure",
      type: "website",
    },
  };
}

export default function AzureLandingPage() {
  return <CloudProviderLandingView providerSlug="azure" />;
}
