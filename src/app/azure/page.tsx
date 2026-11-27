import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { CloudProviderLandingView } from "@/components/cloud/CloudProviderLandingView";
import { getProvider } from "@/data/cloud";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Azure Managed Services Provider (MSP) UK | Devopstrio",
    description:
      "Enterprise Microsoft Azure solutions, cloud migration, and architecture consulting. Scalable cloud infrastructure designed and run by certified architects.",
    path: "/azure",
    section: "Microsoft Azure",
    keywords: ["Azure managed services", "Azure MSP UK", "Azure consulting", "Azure migration", "Azure cost optimisation", "Microsoft Azure partner"],
  });
}

export default function AzureLandingPage() {
  return <CloudProviderLandingView providerSlug="azure" />;
}
