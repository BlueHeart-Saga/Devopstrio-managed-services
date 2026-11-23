import { Metadata } from "next";
import { CloudProviderLandingView } from "@/components/cloud/CloudProviderLandingView";
import { getProvider } from "@/data/cloud";

export async function generateMetadata(): Promise<Metadata> {
  const provider = getProvider("gcp")!;
  const title = "Google Cloud Managed Services Provider UK | 24/7 GCP MSP | Devopstrio";
  const description = provider.heroSubheadline;

  return {
    title,
    description,
    alternates: {
      canonical: "https://msp.devopstrio.co.uk/gcp",
    },
    openGraph: {
      title,
      description,
      url: "https://msp.devopstrio.co.uk/gcp",
      type: "website",
    },
  };
}

export default function GcpLandingPage() {
  return <CloudProviderLandingView providerSlug="gcp" />;
}
