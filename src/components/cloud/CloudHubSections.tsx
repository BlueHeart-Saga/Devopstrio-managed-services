import React from "react";
import Link from "next/link";
import Image from "next/image";
import { getProvider, getProviderServices, supportedCloudProviders } from "@/data/cloud";
import { SERVICE_MATRIX } from "@/data/cloud/serviceMatrix";
import { servicesData } from "@/data/servicesData";
import { cloudServiceHref, serviceHref } from "@/lib/serviceUrls";

/**
 * Hub sections for /managed-services/cloud-managed-services:
 *  1. "Choose your cloud": one card per cloud practice page.
 *  2. Services matrix: every service type × (all clouds + each cloud), each
 *     cell linking to the dedicated page. Rows come from SERVICE_MATRIX.
 */

export const CLOUD_LOGOS: Record<string, string[]> = {
  azure: ["/assets/tech-logos/Microsoft-Azure.svg"],
  aws: ["/assets/tech-logos/AWS.svg"],
  gcp: ["/assets/tech-logos/Google_Cloud.svg"],
  "hybrid-cloud": [],
  "multi-cloud": [
    "/assets/tech-logos/Microsoft-Azure.svg",
    "/assets/tech-logos/AWS.svg",
    "/assets/tech-logos/Google_Cloud.svg",
  ],
};

const BEST_FOR: Record<string, string> = {
  azure: "Microsoft 365, Windows Server and .NET estates.",
  aws: "Cloud-native SaaS and large-scale web workloads.",
  gcp: "Data, analytics and Kubernetes-heavy platforms.",
  "hybrid-cloud": "Workloads that must stay on-premises or at the edge.",
  "multi-cloud": "Organisations running two or more cloud providers.",
};

export const CLOUD_COLUMN_LABEL: Record<string, string> = {
  azure: "Azure",
  aws: "AWS",
  gcp: "Google Cloud",
  "hybrid-cloud": "Hybrid",
  "multi-cloud": "Multi-Cloud",
};

const generalTitle = (slug?: string) =>
  slug ? servicesData.find((s) => s.slug === slug)?.title : undefined;

const linkClass =
  "text-sm font-light text-zinc-300 hover:text-white underline decoration-white/15 underline-offset-4 hover:decoration-rose-400 transition-colors";

export const CloudHubSections: React.FC = () => {
  const providers = supportedCloudProviders
    .map((slug) => ({ slug, info: getProvider(slug), services: getProviderServices(slug) }))
    .filter((p) => p.info);

  // slug -> title lookup per provider, so cells show the real page title.
  const titleOf = (provider: string, slug?: string) =>
    slug ? providers.find((p) => p.slug === provider)?.services.find((s) => s.slug === slug)?.title : undefined;

  const totalServices = providers.reduce((n, p) => n + p.services.length, 0);

  return (
    <>
      {/* ─── CHOOSE YOUR CLOUD ─── */}
      <section className="py-14 sm:py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-sm font-light uppercase tracking-widest text-rose-500">Choose Your Cloud</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight">
              One Team for Every Cloud You Run
            </h2>
            <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
              {totalServices} managed services across five cloud practices, under one <Link href="/service-level-agreements" className="contextual-internal-link">{"SLA"}</Link> and one <Link href="/how-we-work" className="contextual-internal-link">{"24/7 operations team"}</Link>.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {providers.map(({ slug, info, services }) => (
              <Link
                key={slug}
                href={`/${slug}`}
                className="glass-card glass-card-hover border border-white/[0.08] hover:border-white/[0.18] transition-colors p-6 flex flex-col gap-4 group"
              >
                <div className="h-9 flex items-center gap-3">
                  {CLOUD_LOGOS[slug].length > 0 ? (
                    CLOUD_LOGOS[slug].map((src) => (
                      <Image key={src} src={src} alt="" width={36} height={36} className="h-8 w-8 object-contain" />
                    ))
                  ) : (
                    <span className="text-sm font-light text-zinc-300">On-premises + Cloud</span>
                  )}
                </div>
                <div className="space-y-2 flex-1">
                  <h3 className="text-xl font-normal text-white tracking-wide group-hover:text-rose-400 transition-colors">
                    {info!.name}
                  </h3>
                  <p className="text-base font-light text-zinc-300 leading-relaxed">{info!.heroSummary}</p>
                  <p className="text-sm font-light text-zinc-400 leading-relaxed">
                    <span className="text-zinc-200">Best for:</span> {BEST_FOR[slug]}
                  </p>
                </div>
                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-sm font-light text-zinc-300 group-hover:text-white transition-colors">
                  <span>{services.length} services</span>
                  <span>View all</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES MATRIX ─── */}
      <section className="py-14 sm:py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-sm font-light uppercase tracking-widest text-rose-500">Every Service, Every Cloud</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight">
              Find the Right Service
            </h2>
            <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
              Pick a service type, then the cloud you run on. &ldquo;<Link href="/multi-cloud-managed-services" className="contextual-internal-link">{"All clouds"}</Link>&rdquo; covers the service across every platform.
            </p>
          </div>

          {/* Scrolls inside its own box on small screens; the page never scrolls sideways. */}
          <div className="overflow-x-auto rounded-2xl border border-white/[0.08]">
            <table className="w-full min-w-[1000px] text-left border-collapse">
              <thead>
                <tr className="bg-white/[0.03]">
                  <th scope="col" className="py-4 px-5 text-sm font-normal text-zinc-400 w-[18%]">Service</th>
                  <th scope="col" className="py-4 px-4 text-sm font-normal text-rose-400">All clouds</th>
                  {providers.map(({ slug }) => (
                    <th key={slug} scope="col" className="py-4 px-4 text-sm font-normal text-white">
                      <Link href={`/${slug}`} className="hover:text-rose-400 transition-colors">
                        {CLOUD_COLUMN_LABEL[slug]}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              {SERVICE_MATRIX.map(({ group, rows }) => (
                <tbody key={group}>
                  <tr>
                    <th
                      scope="colgroup"
                      colSpan={providers.length + 2}
                      className="pt-6 pb-2 px-5 text-xs font-light uppercase tracking-widest text-rose-500 border-t border-white/[0.06]"
                    >
                      {group}
                    </th>
                  </tr>
                  {rows.map((row) => {
                    const general = generalTitle(row.general);
                    return (
                      <tr key={row.label} className="hover:bg-white/[0.02]">
                        <th scope="row" className="py-3 px-5 text-base font-normal text-zinc-200 align-top">
                          {row.label}
                        </th>
                        <td className="py-3 px-4 align-top">
                          {row.general === "cloud-managed-services" ? (
                            // This table is on that page, so a link would go nowhere.
                            <span className="text-sm font-light text-zinc-300" aria-current="page">{general} (this page)</span>
                          ) : general ? (
                            <Link href={serviceHref(row.general!)} className={linkClass}>
                              {general}
                            </Link>
                          ) : (
                            <span className="text-sm text-zinc-700" aria-label="Not offered">-</span>
                          )}
                        </td>
                        {providers.map(({ slug }) => {
                          const target = row.slugs[slug as keyof typeof row.slugs];
                          const title = titleOf(slug, target);
                          return (
                            <td key={slug} className="py-3 px-4 align-top">
                              {title && target ? (
                                <Link href={cloudServiceHref(slug, target)} className={linkClass}>
                                  {title}
                                </Link>
                              ) : (
                                <span className="text-sm text-zinc-700" aria-label="Not offered">-</span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              ))}
            </table>
          </div>
        </div>
      </section>
    </>
  );
};
