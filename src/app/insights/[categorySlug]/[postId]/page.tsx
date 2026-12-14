import React from "react";
import { Metadata } from "next";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import { notFound, redirect } from "next/navigation";
import { insightsApi, TransformedPost, isPublishedPost } from "@/lib/insightsApi";
import { PostDetailView } from "@/components/insights/PostDetailView";

interface PostPageProps {
  params: Promise<{
    categorySlug: string;
    postId: string;
  }>;
}

function getActualId(param: string): string {
  if (!param) return param;
  if (param.includes("-")) {
    const parts = param.split("-");
    const lastPart = parts[parts.length - 1];
    if (/^[a-f0-9]{24}$/i.test(lastPart)) {
      return lastPart;
    }
  }
  return param;
}

/**
 * Load a post. Returns null only when the backend says the post does not exist (404).
 * Any other failure (timeout, 5xx, network) is re-thrown so Next.js answers with an
 * error (or keeps serving the last good cached page) instead of a 404 or a noindex
 * "Insight Not Found" page, which would make Google drop a live article.
 */
async function loadPostData(id: string) {
  try {
    const raw = await insightsApi.getContentById(id, { throwError: true });
    return raw?.item ?? raw;
  } catch (err) {
    if ((err as { status?: number })?.status === 404) return null;
    throw err;
  }
}

/** Authors the CMS gives as a team or the default byline are credited to the organisation. */
function isOrganisationByline(name: string): boolean {
  return !name || /\b(team|engineering|devopstrio|msp)\b/i.test(name);
}

/** schema.org BlogPosting for an article, built only from what the page itself shows. */
function blogPostingSchema(post: TransformedPost, url: string) {
  const organisation = { "@id": "https://devopstrio.co.uk/#organization" };
  const words = post.content
    ? post.content.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length
    : 0;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    headline: post.title,
    ...(post.excerpt ? { description: post.excerpt } : {}),
    ...(post.image ? { image: [post.image] } : {}),
    ...(post.date ? { datePublished: post.date } : {}),
    author: isOrganisationByline(post.author)
      ? { "@type": "Organization", ...organisation, name: "Devopstrio" }
      : { "@type": "Person", name: post.author },
    publisher: {
      "@type": "Organization",
      ...organisation,
      name: "Devopstrio",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/icon-512.png` },
    },
    ...(post.category?.name ? { articleSection: post.category.name } : {}),
    ...(post.tags?.length ? { keywords: post.tags.join(", ") } : {}),
    ...(words ? { wordCount: words } : {}),
    inLanguage: "en-GB",
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };
}

export const revalidate = 60;

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { categorySlug, postId } = await params;
  const actualId = getActualId(postId);

  const data = await loadPostData(actualId);
  if (data && data.title && isPublishedPost(data)) {
    const post = insightsApi.transformContent(data);
    const canonicalCategory = post.category?.slug || categorySlug;
    const fullTitle = `${post.title} | Devopstrio`;
    return buildMetadata({
      // Never cut the article title short; drop the brand suffix on long titles instead
      title: fullTitle.length <= 70 ? fullTitle : post.title,
      description: post.excerpt || `${post.title}. Insight from Devopstrio Managed Services.`,
      path: `/insights/${canonicalCategory}/${post.slug}`,
      section: post.category?.name || "Insights",
      keywords: [...(post.tags ?? []), post.category?.name, "managed IT insights"].filter((k): k is string => !!k),
      type: "article",
      publishedTime: post.date || undefined,
      authors: post.author ? [post.author] : undefined,
      ...(post.image ? { image: post.image } : {}),
    });
  }

  return { title: "Insight Not Found | Devopstrio", robots: { index: false, follow: true } };
}

export default async function PostPage({ params }: PostPageProps) {
  const { categorySlug, postId } = await params;
  const actualId = getActualId(postId);

  let post: TransformedPost | null = null;
  let relatedPosts: TransformedPost[] = [];

  const data = await loadPostData(actualId);
  if (data && data.id) {
    if (!isPublishedPost(data)) {
      notFound();
    }
    post = insightsApi.transformContent(data);

    try {
      const allPosts = await insightsApi.getAllPosts();
      relatedPosts = allPosts
        .filter((p) => p.id !== data.id && (p.category?.slug === categorySlug || p.category?.slug === post?.category?.slug))
        .slice(0, 3);
    } catch (err) {
      // Related posts are optional; never fail the article because of them
      console.error("Failed to load related posts:", err);
    }
  }

  if (!post) {
    notFound();
  }

  // Canonical redirect: ID-only links and links under the wrong category both
  // land on /insights/<real-category>/<post-slug>, so every post has one URL.
  const canonicalCategory = post.category?.slug || categorySlug;
  if (postId !== post.slug || categorySlug !== canonicalCategory) {
    redirect(`/insights/${canonicalCategory}/${post.slug}`);
  }

  const articleUrl = `${SITE_URL}/insights/${canonicalCategory}/${post.slug}`;
  // Escape "<" so CMS text can never close the script tag
  const schemaJson = JSON.stringify(blogPostingSchema(post, articleUrl)).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schemaJson }} />
      <PostDetailView post={post} relatedPosts={relatedPosts} />
    </>
  );
}
