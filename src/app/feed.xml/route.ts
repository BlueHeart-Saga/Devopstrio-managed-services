import { insightsApi } from "@/lib/insightsApi";
import { SITE_URL, SITE_NAME } from "@/lib/seo";

/** RSS 2.0 feed of published Insights posts: /feed.xml */
export const revalidate = 3600;

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toRfc822(date: string): string {
  const d = new Date(date);
  return Number.isNaN(d.getTime()) ? new Date().toUTCString() : d.toUTCString();
}

export async function GET() {
  let posts: Awaited<ReturnType<typeof insightsApi.getAllPosts>> = [];
  try {
    posts = await insightsApi.getAllPosts(50);
  } catch {
    posts = [];
  }

  const items = posts
    .filter((p) => p.slug && p.category?.slug)
    .map((p) => {
      const url = `${SITE_URL}/insights/${p.category.slug}/${p.slug}`;
      return `    <item>
      <title>${esc(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${toRfc822(p.date)}</pubDate>
      <description>${esc(p.excerpt || p.title)}</description>
      <category>${esc(p.category.name)}</category>${p.author ? `\n      <dc:creator>${esc(p.author)}</dc:creator>` : ""}${
        p.image ? `\n      <enclosure url="${esc(p.image)}" type="image/jpeg" length="0" />` : ""
      }
    </item>`;
    })
    .join("\n");

  const lastBuild = posts[0]?.date ? toRfc822(posts[0].date) : new Date().toUTCString();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>Devopstrio Insights</title>
    <link>${SITE_URL}/insights</link>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Managed IT, cloud, DevOps and cybersecurity insights from ${esc(SITE_NAME)}.</description>
    <language>en-gb</language>
    <lastBuildDate>${lastBuild}</lastBuildDate>
    <image>
      <url>${SITE_URL}/icon-192.png</url>
      <title>Devopstrio Insights</title>
      <link>${SITE_URL}/insights</link>
    </image>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
