"use client";

import { useEffect, useState } from "react";
import { FALLBACK_INSIGHTS_NAV, type InsightsNavSection } from "@/data/insightsCategories";

export interface NavTopPost {
  id: string;
  slug: string;
  title: string;
  badge: string;
  image: string;
  href: string;
}

export const FALLBACK_TOP_POSTS: NavTopPost[] = [
  {
    id: "1",
    slug: "cybersecurity-services-in-uk-how-does-6b03ec0223d2c7f892b5b89b",
    title: "Cybersecurity Services in UK: How Does Digital Protection Work?",
    badge: "Cybersecurity",
    image: "https://mediahub-backend-docker-hgh6hzgacraqbhb2.southindia-01.azurewebsites.net/api/images/6ae46fd923ada6c17a88f28b",
    href: "/insights/blogs/cybersecurity-services-in-uk-how-does-6b03ec0223d2c7f892b5b89b",
  },
  {
    id: "2",
    slug: "how-can-businesses-make-their-cloud-6b03ec0323d2c7f892b5b8a5",
    title: "How Can Businesses Make Their Cloud Infrastructure More Reliable?",
    badge: "Cloud Reliability",
    image: "https://mediahub-backend-docker-hgh6hzgacraqbhb2.southindia-01.azurewebsites.net/api/images/6ae32b19cdb5a7dc110e5762",
    href: "/insights/blogs/how-can-businesses-make-their-cloud-6b03ec0323d2c7f892b5b8a5",
  },
  {
    id: "3",
    slug: "how-can-managed-services-help-growing-6b03ec0e23d2c7f892b5b8fd",
    title: "How Can Managed Services Help Growing Businesses?",
    badge: "Managed IT",
    image: "https://mediahub-backend-docker-hgh6hzgacraqbhb2.southindia-01.azurewebsites.net/api/images/6ae1bb34aafeedeeb25fc2d8",
    href: "/insights/blogs/how-can-managed-services-help-growing-6b03ec0e23d2c7f892b5b8fd",
  },
];

let cachedSections: InsightsNavSection[] | null = null;
let cachedTopPosts: NavTopPost[] | null = null;
let inflight: Promise<{ sections: InsightsNavSection[]; topPosts: NavTopPost[] }> | null = null;

function loadNav(): Promise<{ sections: InsightsNavSection[]; topPosts: NavTopPost[] }> {
  if (cachedSections && cachedTopPosts) {
    return Promise.resolve({ sections: cachedSections, topPosts: cachedTopPosts });
  }
  if (!inflight) {
    inflight = fetch("/api/insights/nav")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((data: { sections?: InsightsNavSection[]; topPosts?: NavTopPost[] }) => {
        const sections = Array.isArray(data.sections) && data.sections.length > 0 ? data.sections : FALLBACK_INSIGHTS_NAV;
        const topPosts = Array.isArray(data.topPosts) && data.topPosts.length > 0 ? data.topPosts : FALLBACK_TOP_POSTS;
        cachedSections = sections;
        cachedTopPosts = topPosts;
        return { sections, topPosts };
      })
      .catch(() => {
        inflight = null;
        return { sections: FALLBACK_INSIGHTS_NAV, topPosts: FALLBACK_TOP_POSTS };
      });
  }
  return inflight;
}

/** Insights sections → categories that have published posts. Starts with a safe fallback. */
export function useInsightsNav(): InsightsNavSection[] {
  const [sections, setSections] = useState<InsightsNavSection[]>(cachedSections ?? FALLBACK_INSIGHTS_NAV);
  useEffect(() => {
    let alive = true;
    loadNav().then((res) => {
      if (alive) setSections(res.sections);
    });
    return () => {
      alive = false;
    };
  }, []);
  return sections;
}

/** Top recent posts from the Insights page for navbar promotional displays. */
export function useTopInsights(): NavTopPost[] {
  const [topPosts, setTopPosts] = useState<NavTopPost[]>(cachedTopPosts ?? FALLBACK_TOP_POSTS);
  useEffect(() => {
    let alive = true;
    loadNav().then((res) => {
      if (alive) setTopPosts(res.topPosts);
    });
    return () => {
      alive = false;
    };
  }, []);
  return topPosts;
}
