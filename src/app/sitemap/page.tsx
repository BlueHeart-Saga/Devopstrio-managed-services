import type { Metadata } from "next";
import Link from "next/link";
import { FileCode2, Rss } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { buildSiteTree } from "@/lib/siteTree";
import { SitemapTree } from "@/components/sitemap/SitemapTree";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const revalidate = 3600;

export const metadata: Metadata = buildMetadata({
  title: "Sitemap: All Pages on Devopstrio Managed Services",
  description:
    "Browse every page on the Devopstrio website: managed IT services, AWS, Azure and Google Cloud, industries, UK, US and India locations, pricing and insights.",
  path: "/sitemap",
  section: "Sitemap",
  keywords: ["Devopstrio sitemap", "site map", "all pages", "managed IT services directory"],
});

export default async function SitemapPage() {
  const tree = await buildSiteTree();

  return (
    <div className="bg-black text-white min-h-screen font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Breadcrumbs currentPath="/sitemap" items={[{ name: "Sitemap" }]} />
      </div>

      <section className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="absolute left-1/2 top-0 -z-10 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-rose-600/10 blur-3xl" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-8 sm:pb-10 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight">Sitemap</h1>
          <p className="mx-auto mt-4 max-w-xl text-base sm:text-lg font-light text-zinc-400">
            Everything we do, one click away.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
        <SitemapTree tree={tree} />

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 text-sm">
          <Link
            href="/sitemap.xml"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-zinc-300 hover:border-white/30 hover:text-white transition-colors"
          >
            <FileCode2 className="h-4 w-4 text-rose-500" aria-hidden="true" />
            XML sitemap for search engines
          </Link>
          <Link
            href="/feed.xml"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-zinc-300 hover:border-white/30 hover:text-white transition-colors"
          >
            <Rss className="h-4 w-4 text-rose-500" aria-hidden="true" />
            Insights RSS feed
          </Link>
        </div>
      </section>
    </div>
  );
}
