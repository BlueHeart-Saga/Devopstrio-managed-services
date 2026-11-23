import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCloudService, getProviderServices } from "@/data/cloud";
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
    return {
      title: "Service Not Found | Devopstrio Multi-Cloud Practice",
    };
  }

  const title = service.seoTitle || `${service.title} | Devopstrio Multi-Cloud Practice`;
  const description = service.seoDescription || service.shortDescription;

  return {
    title,
    description,
    alternates: {
      canonical: `https://msp.devopstrio.co.uk/multi-cloud/${service.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://msp.devopstrio.co.uk/multi-cloud/${service.slug}`,
      type: "website",
    },
  };
}

export default async function MultiCloudServiceDetailPage({ params }: MultiCloudServicePageProps) {
  const { slug } = await params;
  const service = getCloudService("multi-cloud", slug);

  if (!service) {
    notFound();
  }

  return <CloudServiceDetailView service={service} />;
}
