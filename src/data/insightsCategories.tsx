import type { ReactNode } from "react";
import Link from "next/link";
// Copy for the /insights/[categorySlug] pages.
// Category names, sections and posts come from the insights API; this file only
// adds a short description per known category, with a generic fallback.

export interface InsightsNavCategory {
  slug: string;
  name: string;
  /** Number of published posts (0 in the static fallback). */
  count: number;
}

export interface InsightsNavSection {
  slug: string;
  name: string;
  categories: InsightsNavCategory[];
}

/**
 * Used only until /api/insights/nav responds, or if the API is down.
 * Lists categories that have published posts, so these links never 404.
 */
export const FALLBACK_INSIGHTS_NAV: InsightsNavSection[] = [
  {
    slug: "insights-knowledge",
    name: "Insights & Knowledge",
    categories: [
      { slug: "blogs", name: "Blogs", count: 0 },
      { slug: "white-paper", name: "White Paper", count: 0 },
      { slug: "case-studies", name: "Case Studies", count: 0 },
    ],
  },
  {
    slug: "success-stories",
    name: "Success Stories",
    categories: [
      { slug: "impact-metrics", name: "Impact Metrics", count: 0 },
      { slug: "client-transformations", name: "Client Transformations", count: 0 },
    ],
  },
  {
    slug: "news-events",
    name: "News & Events",
    categories: [
      { slug: "industry-events", name: "Industry Events", count: 0 },
      { slug: "awards-milestones", name: "Awards & Milestones", count: 0 },
    ],
  },
  {
    slug: "life-at",
    name: "Life at Devopstrio",
    categories: [
      { slug: "team-culture", name: "Team Culture", count: 0 },
      { slug: "celebrations", name: "Celebrations", count: 0 },
    ],
  },
];

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  blogs: "Practical articles on managed IT, cloud, DevOps and cybersecurity for growing businesses.",
  "white-paper": "In-depth white papers on cloud architecture, security, governance and IT operations.",
  "case-studies": "Real projects showing how businesses modernised their IT and cloud with Devopstrio.",
  "impact-metrics": "Measured results from our managed services: cost, reliability and security outcomes.",
  "client-transformations": "Stories of clients who changed how they run IT, cloud and security.",
  "industry-events": "Events, conferences and industry moments the Devopstrio team has been part of.",
  "awards-milestones": "Awards, certifications and milestones from across Devopstrio.",
  "team-culture": "A look at the people and culture behind Devopstrio.",
  celebrations: "Celebrations and team moments from inside Devopstrio.",
};

/** True for categories we know exist, so a partial API response never turns them into a 404. */
export function isKnownCategory(slug: string): boolean {
  return slug in CATEGORY_DESCRIPTIONS;
}

export function getCategoryDescription(slug: string, name: string): string {
  return CATEGORY_DESCRIPTIONS[slug] ?? `Articles and updates from Devopstrio on ${name.toLowerCase()}.`;
}

export interface CategoryFaq {
  question: string;
  answer: ReactNode;
  link?: { label: string; href: string };
}

/** FAQs for a category page. Kept factual: no publishing schedules or authorship claims. */
export function getCategoryFaqs(slug: string, name: string): CategoryFaq[] {
  const lower = name.toLowerCase();
  return [
    {
      question: `What will I find in ${name}?`,
      answer: getCategoryDescription(slug, name),
    },
    {
      question: "Are these articles free to read?",
      answer: "Yes. Every article in Devopstrio Insights is free to read, with no sign-up needed.",
    },
    {
      question: "How do I find an article on a specific topic?",
      answer: `Use the search box above the ${lower} articles, or browse the related categories on this page. You can also see every article on the main Insights page.`,
      link: { label: "All insights", href: "/insights" },
    },
    {
      question: "Can Devopstrio help us apply these ideas?",
      answer:
        <>{"Yes. Our engineers can review your current IT, cloud or security setup and recommend practical next steps. The "}<Link href="/request-it-assessment" className="contextual-internal-link">{"initial IT and cloud assessment"}</Link>{" is free."}</>,
      link: { label: "Request a free assessment", href: "/request-it-assessment" },
    },
    {
      question: "Which services does Devopstrio offer?",
      answer:
        <>{"We provide "}<Link href="/it-managed-services" className="contextual-internal-link">{"managed IT"}</Link>{" support, "}<Link href="/cloud-managed-services" className="contextual-internal-link">{"cloud management"}</Link>{" for "}<Link href="/azure" className="contextual-internal-link">{"Azure"}</Link>{", "}<Link href="/aws" className="contextual-internal-link">{"AWS"}</Link>{" and "}<Link href="/gcp" className="contextual-internal-link">{"Google Cloud"}</Link>{", "}<Link href="/cybersecurity-managed-services" className="contextual-internal-link">{"cybersecurity"}</Link>{", "}<Link href="/devops-managed-services" className="contextual-internal-link">{"DevOps"}</Link>{" and infrastructure services for UK businesses."}</>,
      link: { label: "Explore managed services", href: "/managed-services" },
    },
  ];
}
