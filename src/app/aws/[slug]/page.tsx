import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCloudService, getProviderServices } from "@/data/cloud";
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
    return {
      title: "Service Not Found | Devopstrio AWS Practice",
    };
  }

  const title = service.seoTitle || `${service.title} | Devopstrio AWS Practice`;
  const description = service.seoDescription || service.shortDescription;

  return {
    title,
    description,
    alternates: {
      canonical: `https://msp.devopstrio.co.uk/aws/${service.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://msp.devopstrio.co.uk/aws/${service.slug}`,
      type: "website",
    },
  };
}

export default async function AwsServiceDetailPage({ params }: AwsServicePageProps) {
  const { slug } = await params;
  const service = getCloudService("aws", slug);

  if (!service) {
    notFound();
  }

  return <CloudServiceDetailView service={service} />;
}
