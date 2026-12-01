import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { buildMetadata, topicKeywords } from "@/lib/seo";
import { servicesData } from "@/data/servicesData";
import { serviceHref } from "@/lib/serviceUrls";
import { ManagedServiceDetailView } from "@/components/services/detail/ManagedServiceDetailView";

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return { title: "Service Not Found | Devopstrio Managed Services", robots: { index: false, follow: true } };
  }

  return buildMetadata({
    title: service.seoTitle || `${service.title} | Devopstrio Managed Services`,
    description: service.seoDescription || service.shortDescription,
    path: serviceHref(service.slug),
    section: "Managed Services",
    keywords: [...(service.seoKeywords || []), ...topicKeywords(service.title, ["managed IT services", "managed services provider UK"])],
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return <ManagedServiceDetailView service={service} />;
}
