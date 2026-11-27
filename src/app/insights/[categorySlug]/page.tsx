import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { insightsApi, TransformedPost } from "@/lib/insightsApi";
import { InsightsHero } from "@/components/insights/InsightsHero";
import { FeaturedCarousel } from "@/components/insights/FeaturedCarousel";
import { InsightsGrid } from "@/components/insights/InsightsGrid";
import { AccordionFaqSection, FaqItemWithTags } from "@/components/ui/AccordionFaqSection";
import { CardCta, GLASS_CARD, HubSectionHeading } from "@/components/services/hub/HubSectionHeading";
import { getCategoryDescription, getCategoryFaqs, isKnownCategory } from "@/data/insightsCategories";
import { categoryExistsInCms } from "@/lib/insightsNav";
import { NewsletterSubscription } from "@/components/NewsletterSubscription";
import { RepresentativeCTA } from "@/components/ui/RepresentativeCTA";

interface CategoryPageProps {
  params: Promise<{
    categorySlug: string;
  }>;
}

export const revalidate = 60;

const titleFromSlug = (slug: string) =>
  slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

async function loadPosts(): Promise<TransformedPost[]> {
  try {
    return await insightsApi.getAllPosts(500);
  } catch (err) {
    console.error("Failed to fetch posts for category page:", err);
    return [];
  }
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { categorySlug } = await params;
  const posts = await loadPosts();
  const name = posts.find((p) => p.category?.slug === categorySlug)?.category.name || titleFromSlug(categorySlug);
  const description = getCategoryDescription(categorySlug, name);

  return {
    title: `${name} | Devopstrio Insights`,
    description,
    alternates: {
      canonical: `/insights/${categorySlug}`,
    },
    openGraph: {
      title: `${name} | Devopstrio Insights`,
      description,
      url: `https://msp.devopstrio.co.uk/insights/${categorySlug}`,
      type: "website",
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { categorySlug } = await params;
  const allPosts = await loadPosts();

  // Only this category's posts appear on the page.
  const categoryPosts = allPosts
    .filter((p) => p.category?.slug === categorySlug)
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""));

  // 404 only when the slug is not a real category anywhere: not in the posts, not one of
  // our known categories, and not defined in the CMS. Real categories with no posts yet
  // (or a temporary API hiccup) render the page with an empty list instead.
  if (
    categoryPosts.length === 0 &&
    !isKnownCategory(categorySlug) &&
    !(await categoryExistsInCms(categorySlug))
  ) {
    notFound();
  }

  const name = categoryPosts[0]?.category.name || titleFromSlug(categorySlug);
  const description = getCategoryDescription(categorySlug, name);
  const sectionSlug = categoryPosts[0]?.section?.slug;

  // Top picks: featured first, then most viewed, then newest.
  const topPosts = [...categoryPosts]
    .sort(
      (a, b) =>
        Number(b.featured) - Number(a.featured) ||
        (b.views || 0) - (a.views || 0) ||
        (b.date || "").localeCompare(a.date || ""),
    )
    .slice(0, 10);

  // Related categories: same section first, then the rest.
  const related = new Map<string, { slug: string; name: string; sameSection: boolean }>();
  for (const p of allPosts) {
    const c = p.category;
    if (!c?.slug || !c.name || c.slug === categorySlug || related.has(c.slug)) continue;
    related.set(c.slug, { slug: c.slug, name: c.name, sameSection: !!sectionSlug && p.section?.slug === sectionSlug });
  }
  const relatedCategories = Array.from(related.values())
    .sort((a, b) => Number(b.sameSection) - Number(a.sameSection))
    .slice(0, 6);

  const faqs = getCategoryFaqs(categorySlug, name);
  const faqItems: FaqItemWithTags[] = faqs.map((f) => ({
    question: f.question,
    answer: (
      <>
        {f.answer}
        {f.link && (
          <>
            {" "}
            <Link href={f.link.href} className="font-light text-rose-500 hover:text-rose-400 whitespace-nowrap">
              {f.link.label} →
            </Link>
          </>
        )}
      </>
    ),
  }));
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-rose-500 selection:text-white space-y-20 sm:space-y-28 pb-8">
      {/* 01: Hero */}
      <InsightsHero
        title={name}
        subtitle={description}
        breadcrumbs={[{ name: "Insights", href: "/insights" }, { name }]}
        currentPath={`/insights/${categorySlug}`}
      />

      {/* 02: Top picks slider */}
      {topPosts.length > 0 && (
        <section aria-labelledby="top-picks-heading" className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
            <h2 id="top-picks-heading" className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight">
              Top Picks in <span className="font-normal text-rose-500">{name}</span>
            </h2>
            <p className="text-base sm:text-lg font-light text-zinc-400">
              The most popular articles in {name}, chosen for you.
            </p>
          </div>
          <FeaturedCarousel posts={topPosts} />
        </section>
      )}

      {/* 03: All posts in this category (no cross-category filters) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <InsightsGrid
          initialPosts={categoryPosts}
          categories={[]}
          hideCategoryNav
          heading={
            <>
              All <span className="font-normal text-rose-500">{name}</span>
            </>
          }
          subheading={`Every article in ${name}, newest first.`}
        />
      </section>

      {/* 04: Related categories */}
      {relatedCategories.length > 0 && (
        <section aria-labelledby="related-heading" className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <HubSectionHeading
            id="related-heading"
            title="Explore More Insights"
            subtitle="Keep reading across our other topics."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {relatedCategories.map((c) => (
              <Link key={c.slug} href={`/insights/${c.slug}`} className={`group p-7 flex flex-col ${GLASS_CARD}`}>
                <h3 className="text-xl font-light text-white tracking-wide mb-2 group-hover:text-rose-400 transition-colors">
                  {c.name}
                </h3>
                <p className="text-[15px] text-zinc-400 leading-relaxed mb-8">{getCategoryDescription(c.slug, c.name)}</p>
                <CardCta label="Explore" />
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/insights" className="text-[15px] font-medium text-rose-400 hover:text-rose-300 transition-colors">
              View all insights →
            </Link>
          </div>
        </section>
      )}

      {/* 05: Newsletter Subscription */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <NewsletterSubscription className="my-12" />
      </section>

      {/* 06: FAQ */}
      <div className="border-t border-white/[0.08]">
        <AccordionFaqSection
          title={`${name}: common questions`}
          subtitle="Quick answers about our articles and how we can help."
          items={faqItems}
          headerAlign="center"
        />
        {/* FAQ schema lives inside this block: as a direct child of the page wrapper,
            space-y would give it a margin and push the hero down. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      </div>

      {/* 07: Representative CTA */}
      <RepresentativeCTA
        title="Explore Expert Guidance In"
        highlightText={`${name} Architecture.`}
        description={`Connect with our solutions architects to discuss specialized ${name.toLowerCase()} design, compliance hardening, and 24/7 managed operations.`}
        primaryButtonText="Book Architecture Review"
        primaryButtonLink="/request-consultation"
        secondaryButtonText="Request Scope Assessment"
        secondaryButtonLink="/request-it-assessment"
      />
    </div>
  );
}
