import { Metadata } from "next";
import { buildMetadata, topicKeywords } from "@/lib/seo";
import { notFound } from "next/navigation";
import { getCloudService, getProviderServices } from "@/data/cloud";
import { cloudServiceHref } from "@/lib/serviceUrls";
import { CloudServiceDetailView } from "@/components/cloud/CloudServiceDetailView";

interface AzureServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const services = getProviderServices("azure");
  return services.map((s) => ({
    slug: s.slug,
  }));
}

export async function generateMetadata({ params }: AzureServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getCloudService("azure", slug);

  if (!service) {
    return { title: "Service Not Found | Devopstrio Azure Practice", robots: { index: false, follow: true } };
  }

  return buildMetadata({
    title: service.seoTitle || `${service.title} | Devopstrio Azure`,
    description: service.seoDescription || service.shortDescription,
    path: cloudServiceHref("azure", service.slug),
    section: "Azure",
    keywords: [...(service.seoKeywords || []), ...topicKeywords(service.title, ["azure managed services", "azure consulting"])],
  });
}

export default async function AzureServiceDetailPage({ params }: AzureServicePageProps) {
  const { slug } = await params;
  const service = getCloudService("azure", slug);

  if (!service) {
    notFound();
  }

  return <CloudServiceDetailView service={service} />;
}
