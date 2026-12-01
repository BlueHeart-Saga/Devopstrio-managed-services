import { Metadata } from "next";
import { buildMetadata, topicKeywords } from "@/lib/seo";
import { notFound } from "next/navigation";
import { getCloudService, getProviderServices } from "@/data/cloud";
import { cloudServiceHref } from "@/lib/serviceUrls";
import { CloudServiceDetailView } from "@/components/cloud/CloudServiceDetailView";

interface HybridCloudServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const services = getProviderServices("hybrid-cloud");
  return services.map((s) => ({
    slug: s.slug,
  }));
}

export async function generateMetadata({ params }: HybridCloudServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getCloudService("hybrid-cloud", slug);

  if (!service) {
    return { title: "Service Not Found | Devopstrio Hybrid Cloud Practice", robots: { index: false, follow: true } };
  }

  return buildMetadata({
    title: service.seoTitle || `${service.title} | Devopstrio Hybrid Cloud`,
    description: service.seoDescription || service.shortDescription,
    path: cloudServiceHref("hybrid-cloud", service.slug),
    section: "Hybrid Cloud",
    keywords: [...(service.seoKeywords || []), ...topicKeywords(service.title, ["hybrid cloud managed services", "hybrid cloud consulting"])],
  });
}

export default async function HybridCloudServiceDetailPage({ params }: HybridCloudServicePageProps) {
  const { slug } = await params;
  const service = getCloudService("hybrid-cloud", slug);

  if (!service) {
    notFound();
  }

  return <CloudServiceDetailView service={service} />;
}
