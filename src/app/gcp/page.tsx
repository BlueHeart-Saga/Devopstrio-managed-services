import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { CloudProviderLandingView } from "@/components/cloud/CloudProviderLandingView";
import { getProvider } from "@/data/cloud";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Google Cloud Managed Service Provider UK | Devopstrio MSP",
    description:
      "Google Cloud Managed Service Provider UK: Devopstrio delivers 24/7 GCP operations, Kubernetes and GKE support, security hardening and cost optimisation.",
    path: "/gcp",
    section: "Google Cloud",
    keywords: ["Google Cloud Managed Service Provider UK", "Google Cloud managed services UK", "GCP managed service provider UK", "GCP MSP UK", "managed Google Cloud support UK", "managed GKE services UK", "Google Cloud management London"],
  });
}

export default function GcpLandingPage() {
  return <CloudProviderLandingView providerSlug="gcp" />;
}
