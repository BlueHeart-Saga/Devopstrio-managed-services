import { Metadata } from "next";
import { buildMetadata, topicKeywords } from "@/lib/seo";
import { notFound } from "next/navigation";
import { getCloudService, getProviderServices } from "@/data/cloud";
import { cloudServiceHref } from "@/lib/serviceUrls";
import { CloudServiceDetailView } from "@/components/cloud/CloudServiceDetailView";

interface GcpServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const services = getProviderServices("gcp");
  return services.map((s) => ({
    slug: s.slug,
  }));
}

export async function generateMetadata({ params }: GcpServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getCloudService("gcp", slug);

  if (!service) {
    return { title: "Service Not Found | Devopstrio Google Cloud Practice", robots: { index: false, follow: true } };
  }

  return buildMetadata({
    title: service.seoTitle || `${service.title} | Devopstrio Google Cloud`,
    description: service.seoDescription || service.shortDescription,
    path: cloudServiceHref("gcp", service.slug),
    section: "Google Cloud",
    keywords: [...(service.seoKeywords || []), ...topicKeywords(service.title, ["google cloud managed services", "google cloud consulting"])],
  });
}

export default async function GcpServiceDetailPage({ params }: GcpServicePageProps) {
  const { slug } = await params;
  const service = getCloudService("gcp", slug);

  if (!service) {
    notFound();
  }

  return <CloudServiceDetailView service={service} />;
}
