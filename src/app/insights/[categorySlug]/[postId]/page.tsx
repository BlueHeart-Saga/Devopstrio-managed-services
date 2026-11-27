import React from "react";
import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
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

export const revalidate = 60;

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { categorySlug, postId } = await params;
  const actualId = getActualId(postId);

  try {
    const raw = await insightsApi.getContentById(actualId);
    const data = raw?.item ?? raw;
    if (data && data.title && isPublishedPost(data)) {
      const post = insightsApi.transformContent(data);
      const canonicalCategory = post.category?.slug || categorySlug;
      const fullTitle = `${post.title} | Devopstrio`;
      return buildMetadata({
        // Keep the <title> near 60 chars without cutting words mid-way
        title: fullTitle.length <= 65 ? fullTitle : `${post.title.slice(0, 52).replace(/\s+\S*$/, "")}… | Devopstrio`,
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
  } catch (err) {
    console.error("Failed to generate metadata for post:", err);
  }

  return { title: "Insight Not Found | Devopstrio", robots: { index: false, follow: true } };
}

export default async function PostPage({ params }: PostPageProps) {
  const { categorySlug, postId } = await params;
  const actualId = getActualId(postId);

  let post: TransformedPost | null = null;
  let relatedPosts: TransformedPost[] = [];

  try {
    const raw = await insightsApi.getContentById(actualId);
    const data = raw?.item ?? raw;
    if (data && data.id) {
      if (!isPublishedPost(data)) {
        notFound();
      }
      post = insightsApi.transformContent(data);

      const allPosts = await insightsApi.getAllPosts(100);
      relatedPosts = allPosts
        .filter((p) => p.id !== data.id && (p.category?.slug === categorySlug || p.category?.slug === post?.category?.slug))
        .slice(0, 3);
    }
  } catch (err) {
    console.error("Failed to load publication details:", err);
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

  return <PostDetailView post={post} relatedPosts={relatedPosts} />;
}
