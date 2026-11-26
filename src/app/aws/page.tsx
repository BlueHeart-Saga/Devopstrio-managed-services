import { Metadata } from "next";
import { CloudProviderLandingView } from "@/components/cloud/CloudProviderLandingView";
import { getProvider } from "@/data/cloud";

export async function generateMetadata(): Promise<Metadata> {
  const title = "Devopstrio | AWS Managed Service Provider (MSP)";
  const description =
    "Enterprise AWS cloud solutions, architecture design, and landing zone deployments. Accelerate migration and modernization with certified UK cloud engineers.";

  return {
    title,
    description,
    alternates: {
      canonical: "/aws",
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
