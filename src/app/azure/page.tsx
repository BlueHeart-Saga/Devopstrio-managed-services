import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { CloudProviderLandingView } from "@/components/cloud/CloudProviderLandingView";
import { getProvider } from "@/data/cloud";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Azure Managed Service Provider UK | Devopstrio MSP",
    description:
      "Azure Managed Service Provider UK: Devopstrio manages Azure with 24/7 monitoring, patching, Entra ID governance, security and cost control for UK firms.",
    path: "/azure",
    section: "Microsoft Azure",
    keywords: ["Azure Managed Service Provider UK", "Azure managed services UK", "Azure MSP UK", "Microsoft Azure managed service provider London", "managed Azure support UK", "Azure cloud management UK", "Azure cost optimisation UK"],
  });
}

export default function AzureLandingPage() {
  return <CloudProviderLandingView providerSlug="azure" />;
}
