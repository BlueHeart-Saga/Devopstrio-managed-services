import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata, topicKeywords } from "@/lib/seo";
import { servicesData } from "@/data/servicesData";
import { getCloudService } from "@/data/cloud";
import { getAllFlatSlugs, resolveFlatSlug } from "@/lib/serviceUrls";
import { ManagedServiceDetailView } from "@/components/services/detail/ManagedServiceDetailView";
import { CloudServiceDetailView } from "@/components/cloud/CloudServiceDetailView";

interface FlatServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return getAllFlatSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: FlatServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const target = resolveFlatSlug(slug);

  if (!target) {
    return { title: "Service Not Found | Devopstrio Managed Services", robots: { index: false, follow: true } };
  }

  if (target.kind === "managed") {
    const service = servicesData.find((s) => s.slug === target.serviceSlug);
    if (!service) {
      return { title: "Service Not Found | Devopstrio Managed Services", robots: { index: false, follow: true } };
    }
    return buildMetadata({
      title: service.seoTitle || `${service.title} | Devopstrio Managed Services`,
      description: service.seoDescription || service.shortDescription,
      path: `/${slug}`,
      section: "Managed Services",
      keywords: [
        ...(service.seoKeywords || []),
        ...topicKeywords(service.title, ["managed IT services", "managed services provider UK"]),
      ],
    });
  }

  const service = getCloudService(target.provider, target.serviceSlug);
  if (!service) {
    return { title: "Service Not Found | Devopstrio Cloud Practice", robots: { index: false, follow: true } };
  }
  return buildMetadata({
    title: service.seoTitle || `${service.title} | Devopstrio ${service.providerName}`,
    description: service.seoDescription || service.shortDescription,
    path: `/${slug}`,
    section: service.providerName,
    keywords: [
      ...(service.seoKeywords || []),
      ...topicKeywords(service.title, [`${service.providerName} managed services`, `${service.providerName} consulting`]),
    ],
  });
}

export default async function FlatServicePage({ params }: FlatServicePageProps) {
  const { slug } = await params;
  const target = resolveFlatSlug(slug);

  if (!target) {
    notFound();
  }

  if (target.kind === "managed") {
    const service = servicesData.find((s) => s.slug === target.serviceSlug);
    if (!service) notFound();
    return <ManagedServiceDetailView service={service} />;
  }

  const service = getCloudService(target.provider, target.serviceSlug);
  if (!service) notFound();
  return <CloudServiceDetailView service={service} />;
}
