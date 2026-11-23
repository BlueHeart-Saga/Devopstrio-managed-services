import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCloudService, getProviderServices } from "@/data/cloud";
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
    return {
      title: "Service Not Found | Devopstrio Google Cloud Practice",
    };
  }

  const title = service.seoTitle || `${service.title} | Devopstrio Google Cloud Practice`;
  const description = service.seoDescription || service.shortDescription;

  return {
    title,
    description,
    alternates: {
      canonical: `https://msp.devopstrio.co.uk/gcp/${service.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://msp.devopstrio.co.uk/gcp/${service.slug}`,
      type: "website",
    },
  };
}

export default async function GcpServiceDetailPage({ params }: GcpServicePageProps) {
  const { slug } = await params;
  const service = getCloudService("gcp", slug);

  if (!service) {
    notFound();
  }

  return <CloudServiceDetailView service={service} />;
}
