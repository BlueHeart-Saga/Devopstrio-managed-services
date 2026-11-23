import { Metadata } from "next";
import { CloudProviderLandingView } from "@/components/cloud/CloudProviderLandingView";
import { getProvider } from "@/data/cloud";

export async function generateMetadata(): Promise<Metadata> {
  const provider = getProvider("aws")!;
  const title = "AWS Managed Services Provider UK | 24/7 Amazon Web Services MSP | Devopstrio";
  const description = provider.heroSubheadline;

  return {
    title,
    description,
    alternates: {
      canonical: "https://msp.devopstrio.co.uk/aws",
    },
    openGraph: {
      title,
      description,
      url: "https://msp.devopstrio.co.uk/aws",
      type: "website",
    },
  };
}

export default function AwsLandingPage() {
  return <CloudProviderLandingView providerSlug="aws" />;
}
