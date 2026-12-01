import { Metadata } from "next";
import { buildMetadata, topicKeywords } from "@/lib/seo";
import { notFound } from "next/navigation";
import { getCloudService, getProviderServices } from "@/data/cloud";
import { cloudServiceHref } from "@/lib/serviceUrls";
import { CloudServiceDetailView } from "@/components/cloud/CloudServiceDetailView";

interface AwsServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const services = getProviderServices("aws");
  return services.map((s) => ({
    slug: s.slug,
  }));
}

export async function generateMetadata({ params }: AwsServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getCloudService("aws", slug);

  if (!service) {
    return { title: "Service Not Found | Devopstrio AWS Practice", robots: { index: false, follow: true } };
  }

  return buildMetadata({
    title: service.seoTitle || `${service.title} | Devopstrio AWS`,
    description: service.seoDescription || service.shortDescription,
    path: cloudServiceHref("aws", service.slug),
    section: "AWS",
    keywords: [...(service.seoKeywords || []), ...topicKeywords(service.title, ["aws managed services", "aws consulting"])],
  });
}

export default async function AwsServiceDetailPage({ params }: AwsServicePageProps) {
  const { slug } = await params;
  const service = getCloudService("aws", slug);

  if (!service) {
    notFound();
  }

  return <CloudServiceDetailView service={service} />;
}
