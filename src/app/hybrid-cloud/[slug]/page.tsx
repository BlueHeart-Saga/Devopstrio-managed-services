import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCloudService, getProviderServices } from "@/data/cloud";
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
    return {
      title: "Service Not Found | Devopstrio Hybrid Cloud Practice",
    };
  }

  const title = service.seoTitle || `${service.title} | Devopstrio Hybrid Cloud Practice`;
  const description = service.seoDescription || service.shortDescription;

  return {
    title,
    description,
    alternates: {
      canonical: `https://msp.devopstrio.co.uk/hybrid-cloud/${service.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://msp.devopstrio.co.uk/hybrid-cloud/${service.slug}`,
      type: "website",
    },
  };
}

export default async function HybridCloudServiceDetailPage({ params }: HybridCloudServicePageProps) {
  const { slug } = await params;
  const service = getCloudService("hybrid-cloud", slug);

  if (!service) {
    notFound();
  }

  return <CloudServiceDetailView service={service} />;
}
