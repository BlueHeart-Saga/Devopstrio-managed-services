import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { CloudProviderLandingView } from "@/components/cloud/CloudProviderLandingView";
import { getProvider } from "@/data/cloud";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Google Cloud Managed Services (MSP) UK | Devopstrio",
    description:
      "Enterprise Google Cloud Platform solutions, architecture, and infrastructure automation. Build secure, scalable GCP foundations with certified Google architects.",
    path: "/gcp",
    section: "Google Cloud",
    keywords: ["Google Cloud managed services", "GCP MSP UK", "GCP consulting", "Google Cloud migration", "GKE Kubernetes"],
  });
}

export default function GcpLandingPage() {
  return <CloudProviderLandingView providerSlug="gcp" />;
}
