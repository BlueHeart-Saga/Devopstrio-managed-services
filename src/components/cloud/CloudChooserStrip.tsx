import React from "react";
import Link from "next/link";
import Image from "next/image";
import { getCloudService, getProvider } from "@/data/cloud";
import { cloudPagesForGeneral, type CloudSlug } from "@/data/cloud/serviceMatrix";
import { cloudServiceHref } from "@/lib/serviceUrls";
import { CLOUD_LOGOS } from "@/components/cloud/CloudHubSections";

interface CloudChooserStripProps {
  /** Slug of the general /managed-services page this strip sits on. */
  generalSlug: string;
  serviceTitle: string;
}

/**
 * "Choose your cloud" strip for a cloud-agnostic service page: links to the
 * same service on each cloud that offers it. Renders nothing when no cloud
 * pages are mapped for this general page.
 */
export const CloudChooserStrip: React.FC<CloudChooserStripProps> = ({ generalSlug, serviceTitle }) => {
  const row = cloudPagesForGeneral(generalSlug);
  if (!row) return null;

  const items = (Object.entries(row.slugs) as [CloudSlug, string][])
    .map(([cloud, slug]) => ({ cloud, slug, provider: getProvider(cloud), service: getCloudService(cloud, slug) }))
    .filter((i) => i.provider && i.service);

  if (items.length === 0) return null;

  return (
    <section className="py-14 sm:py-16 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-sm font-light uppercase tracking-widest text-rose-500">Choose Your Cloud</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight">
            {serviceTitle} on Your Cloud
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
            The same service, tuned to each platform&apos;s own tools. Pick the cloud you run on.
          </p>
        </div>

        <div
          className={`grid grid-cols-1 sm:grid-cols-2 gap-5 ${
            items.length >= 4 ? "lg:grid-cols-4" : items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"
          }`}
        >
          {items.map(({ cloud, slug, provider, service }) => (
            <Link
              key={cloud}
              href={cloudServiceHref(cloud, slug)}
              className="glass-card glass-card-hover border border-white/[0.08] hover:border-white/[0.18] transition-colors p-6 flex flex-col gap-4 group"
            >
              <div className="h-9 flex items-center gap-3">
                {CLOUD_LOGOS[cloud].length > 0 ? (
                  CLOUD_LOGOS[cloud].map((src) => (
                    <Image key={src} src={src} alt="" width={36} height={36} className="h-8 w-8 object-contain" />
                  ))
                ) : (
                  <span className="text-sm font-light text-zinc-300">On-premises + Cloud</span>
                )}
              </div>
              <div className="space-y-2 flex-1">
                <p className="text-sm font-light text-zinc-400">{provider!.name}</p>
                <h3 className="text-xl font-normal text-white tracking-wide leading-snug group-hover:text-rose-400 transition-colors">
                  {service!.title}
                </h3>
                <p className="text-base font-light text-zinc-300 leading-relaxed line-clamp-3">
                  {service!.shortDescription}
                </p>
              </div>
              <span className="pt-4 border-t border-white/10 text-sm font-light text-zinc-300 group-hover:text-white transition-colors">
                View {provider!.name} service
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
