import { Metadata } from "next";
import { CloudProviderLandingView } from "@/components/cloud/CloudProviderLandingView";
import { getProvider } from "@/data/cloud";

export async function generateMetadata(): Promise<Metadata> {
  const title = "Devopstrio | Azure Managed Service Provider (MSP)";
  const description =
    "Enterprise Microsoft Azure solutions, cloud migration, and architecture consulting. Scalable cloud infrastructure designed and run by certified architects.";

  return {
    title,
    description,
    alternates: {
      canonical: "/azure",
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
