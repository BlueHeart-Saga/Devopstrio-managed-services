import { Metadata } from "next";
import { CloudProviderLandingView } from "@/components/cloud/CloudProviderLandingView";
import { getProvider } from "@/data/cloud";

export async function generateMetadata(): Promise<Metadata> {
  const title = "Devopstrio | Google Cloud Managed Service Provider (MSP)";
  const description =
    "Enterprise Google Cloud Platform solutions, architecture, and infrastructure automation. Build secure, scalable GCP foundations with certified Google architects.";

  return {
    title,
    description,
    alternates: {
      canonical: "/gcp",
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
