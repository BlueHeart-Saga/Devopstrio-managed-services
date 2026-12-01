import { Metadata } from "next";
import { buildMetadata, topicKeywords } from "@/lib/seo";
import { notFound } from "next/navigation";
import { getCloudService, getProviderServices } from "@/data/cloud";
import { cloudServiceHref } from "@/lib/serviceUrls";
import { CloudServiceDetailView } from "@/components/cloud/CloudServiceDetailView";

interface MultiCloudServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const services = getProviderServices("multi-cloud");
  return services.map((s) => ({
    slug: s.slug,
  }));
}

export async function generateMetadata({ params }: MultiCloudServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getCloudService("multi-cloud", slug);

  if (!service) {
    return { title: "Service Not Found | Devopstrio Multi-Cloud Practice", robots: { index: false, follow: true } };
  }

  return buildMetadata({
    title: service.seoTitle || `${service.title} | Devopstrio Multi-Cloud`,
    description: service.seoDescription || service.shortDescription,
    path: cloudServiceHref("multi-cloud", service.slug),
    section: "Multi-Cloud",
    keywords: [...(service.seoKeywords || []), ...topicKeywords(service.title, ["multi-cloud managed services", "multi-cloud consulting"])],
  });
}

export default async function MultiCloudServiceDetailPage({ params }: MultiCloudServicePageProps) {
  const { slug } = await params;
  const service = getCloudService("multi-cloud", slug);

  if (!service) {
    notFound();
  }

  return <CloudServiceDetailView service={service} />;
}
