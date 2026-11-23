import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCloudService, getProviderServices } from "@/data/cloud";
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
    return {
      title: "Service Not Found | Devopstrio Azure Practice",
    };
  }

  const title = service.seoTitle || `${service.title} | Devopstrio Azure Practice`;
  const description = service.seoDescription || service.shortDescription;

  return {
    title,
    description,
    alternates: {
      canonical: `https://msp.devopstrio.co.uk/azure/${service.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://msp.devopstrio.co.uk/azure/${service.slug}`,
      type: "website",
    },
  };
}

export default async function AzureServiceDetailPage({ params }: AzureServicePageProps) {
  const { slug } = await params;
  const service = getCloudService("azure", slug);

  if (!service) {
    notFound();
  }

  return <CloudServiceDetailView service={service} />;
}
