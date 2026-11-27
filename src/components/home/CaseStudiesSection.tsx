"use client";

import React, { useRef, useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowRight, BookOpen } from "lucide-react";

export interface CaseStudyPost {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  categoryName: string;
  categorySlug: string;
  image: string;
  readTime: number;
  date?: string;
  href: string;
  isCaseStudy?: boolean;
}

export const FALLBACK_INSIGHTS_POSTS: CaseStudyPost[] = [
  {
    id: "cs-1",
    slug: "from-backup-to-business-resilience-how-devopstrio-modernizes-cloud-recovery-strategies-u97m4j",
    title: "From Backup to Business Resilience: Modernizing Cloud Recovery",
    subtitle: "How Devopstrio engineered multi-region automated recovery vaults and resilient cloud architectures.",
    categoryName: "Client Transformations",
    categorySlug: "client-transformations",
    image: "https://mediahub-backend-docker-hgh6hzgacraqbhb2.southindia-01.azurewebsites.net/api/images/6a955c9b83a0ae7068d83371",
    readTime: 6,
    href: "/insights/client-transformations/from-backup-to-business-resilience-how-devopstrio-modernizes-cloud-recovery-strategies-u97m4j",
    isCaseStudy: true,
  },
  {
    id: "cs-2",
    slug: "azure-under-control-how-devopstrio-turns-complex-cloud-estates-into-governed-platforms-k3u6is",
    title: "Azure Under Control: Turning Sprawling Estates into Governed Platforms",
    subtitle: "Transforming fragmented cloud infrastructure into audited, cost-governed enterprise landing zones.",
    categoryName: "Client Transformations",
    categorySlug: "client-transformations",
    image: "https://mediahub-backend-docker-hgh6hzgacraqbhb2.southindia-01.azurewebsites.net/api/images/6a9148101827f20aab9041a6",
    readTime: 6,
    href: "/insights/client-transformations/azure-under-control-how-devopstrio-turns-complex-cloud-estates-into-governed-platforms-k3u6is",
    isCaseStudy: true,
  },
  {
    id: "cs-3",
    slug: "beyond-tenant-to-tenant-migration-how-devopstrio-engineers-a-seamless-microsoft-365-transition-ptbvk4",
    title: "Beyond Tenant Migration: Engineering a Seamless M365 Transition",
    subtitle: "Zero-downtime identity cutover and data migration for multi-office enterprise acquisitions.",
    categoryName: "Client Transformations",
    categorySlug: "client-transformations",
    image: "https://mediahub-backend-docker-hgh6hzgacraqbhb2.southindia-01.azurewebsites.net/api/images/6a8ffdfbb0aa570c70b765a8",
    readTime: 7,
    href: "/insights/client-transformations/beyond-tenant-to-tenant-migration-how-devopstrio-engineers-a-seamless-microsoft-365-transition-ptbvk4",
    isCaseStudy: true,
  },
  {
    id: "cs-4",
    slug: "from-migration-risk-to-business-continuity-quantifying-a-controlled-microsoft-365-transition-0vnme2",
    title: "Quantifying Migration Risk to Business Continuity",
    subtitle: "Real-world data on SLA delivery, user productivity preservation, and ticket elimination.",
    categoryName: "Impact Metrics",
    categorySlug: "impact-metrics",
    image: "https://mediahub-backend-docker-hgh6hzgacraqbhb2.southindia-01.azurewebsites.net/api/images/6a96907b7db77c60406e4ea4",
    readTime: 5,
    href: "/insights/impact-metrics/from-migration-risk-to-business-continuity-quantifying-a-controlled-microsoft-365-transition-0vnme2",
    isCaseStudy: true,
  },
  {
    id: "blog-1",
    slug: "cybersecurity-services-in-uk-how-does-digital-protection-work-w0mzvo",
    title: "Cybersecurity Services in UK: How Does Digital Protection Work?",
    subtitle: "Learn about modern cyber threats and how cloud and DevOps practices defend critical business systems.",
    categoryName: "Blogs",
    categorySlug: "blogs",
    image: "https://mediahub-backend-docker-hgh6hzgacraqbhb2.southindia-01.azurewebsites.net/api/images/6ae46fd923ada6c17a88f28b",
    readTime: 5,
    href: "/insights/blogs/cybersecurity-services-in-uk-how-does-digital-protection-work-w0mzvo",
    isCaseStudy: false,
  },
  {
    id: "blog-2",
    slug: "how-can-businesses-make-their-cloud-infrastructure-more-reliable-7klzbr",
    title: "How Can Businesses Make Their Cloud Infrastructure More Reliable?",
    subtitle: "Explore how proactive cloud monitoring, automated SRE, and DevOps practices eliminate unplanned downtime.",
    categoryName: "Blogs",
    categorySlug: "blogs",
    image: "https://mediahub-backend-docker-hgh6hzgacraqbhb2.southindia-01.azurewebsites.net/api/images/6ae32b19cdb5a7dc110e5762",
    readTime: 5,
    href: "/insights/blogs/how-can-businesses-make-their-cloud-infrastructure-more-reliable-7klzbr",
    isCaseStudy: false,
  },
  {
    id: "blog-3",
    slug: "how-can-managed-services-help-growing-businesses-miadvq",
    title: "How Can Managed Services Help Growing Businesses?",
    subtitle: "Discover how follow-the-sun managed services simplify IT operations and scale with business growth.",
    categoryName: "Blogs",
    categorySlug: "blogs",
    image: "https://mediahub-backend-docker-hgh6hzgacraqbhb2.southindia-01.azurewebsites.net/api/images/6ae1bb34aafeedeeb25fc2d8",
    readTime: 5,
    href: "/insights/blogs/how-can-managed-services-help-growing-businesses-miadvq",
    isCaseStudy: false,
  },
  {
    id: "blog-4",
    slug: "why-does-cloud-architecture-matter-7unrl1",
    title: "Why Does Cloud Architecture Matter for Enterprises?",
    subtitle: "Design secure, scalable, and resilient multi-cloud foundations engineered for peak availability.",
    categoryName: "Blogs",
    categorySlug: "blogs",
    image: "https://mediahub-backend-docker-hgh6hzgacraqbhb2.southindia-01.azurewebsites.net/api/images/6ae07b6032e71524990bd3f4",
    readTime: 5,
    href: "/insights/blogs/why-does-cloud-architecture-matter-7unrl1",
    isCaseStudy: false,
  },
  {
    id: "wp-1",
    slug: "aws-administration-services-cloud-management-support-n60k7g",
    title: "AWS Administration Services | Cloud Management & Support",
    subtitle: "Enterprise best practices for 24/7 AWS workload stewardship, cost optimization, and SOC 2 audits.",
    categoryName: "White Paper",
    categorySlug: "white-paper",
    image: "https://mediahub-backend-docker-hgh6hzgacraqbhb2.southindia-01.azurewebsites.net/api/images/6abcf2b3e684bac3b69dde67",
    readTime: 6,
    href: "/insights/white-paper/aws-administration-services-cloud-management-support-n60k7g",
    isCaseStudy: false,
  },
  {
    id: "wp-2",
    slug: "microsoft-azure-administration-services-fpwyt6",
    title: "Microsoft Azure Administration Services & Cloud Governance",
    subtitle: "Architectural guidelines for Azure Landing Zones, Intune zero-touch endpoint enrollment, and security.",
    categoryName: "White Paper",
    categorySlug: "white-paper",
    image: "https://mediahub-backend-docker-hgh6hzgacraqbhb2.southindia-01.azurewebsites.net/api/images/6abcdf8ae684bac3b69ddd4c",
    readTime: 6,
    href: "/insights/white-paper/microsoft-azure-administration-services-fpwyt6",
    isCaseStudy: false,
  },
];

export type FilterType = "all" | "case-studies" | "blogs" | "white-paper";

export interface CaseStudiesSectionProps {
  titlePrefix?: string;
  highlightText?: string;
  titleSuffix?: string;
  badge?: string;
  subtitle?: string;
  defaultFilter?: FilterType;
  industrySlug?: string;
  industryName?: string;
  maxCards?: number;
  className?: string;
}

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({
  titlePrefix,
  highlightText,
  titleSuffix,
  badge,
  subtitle,
  defaultFilter = "all",
  industrySlug,
  industryName,
  maxCards = 10,
  className = "",
}) => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [posts, setPosts] = useState<CaseStudyPost[]>(FALLBACK_INSIGHTS_POSTS);
  const [activeFilter, setActiveFilter] = useState<FilterType>(defaultFilter);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  // Fetch live latest posts from CMS /api/insights/latest
  useEffect(() => {
    let alive = true;
    fetch("/api/insights/latest")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (alive && data && Array.isArray(data.posts) && data.posts.length > 0) {
          setPosts(data.posts);
        }
      })
      .catch(() => {
        // Fallback remains active seamlessly
      });
    return () => {
      alive = false;
    };
  }, []);

  // Filter posts based on active pill and sector relevance
  const filteredPosts = useMemo(() => {
    let list = posts;
    if (activeFilter === "case-studies") {
      list = posts.filter(
        (p) =>
          p.isCaseStudy ||
          p.categorySlug === "client-transformations" ||
          p.categorySlug === "impact-metrics"
      );
    } else if (activeFilter === "blogs") {
      list = posts.filter((p) => p.categorySlug === "blogs");
    } else if (activeFilter === "white-paper") {
      list = posts.filter((p) => p.categorySlug === "white-paper");
    }

    if (industrySlug || industryName) {
      const kw = (industrySlug || industryName || "").toLowerCase().replace(/-/g, " ");
      const words = kw.split(/\s+/).filter((w) => w.length > 3);
      if (words.length > 0) {
        list = [...list].sort((a, b) => {
          const matchA = words.some(
            (w) =>
              a.title.toLowerCase().includes(w) ||
              a.subtitle.toLowerCase().includes(w) ||
              a.categoryName.toLowerCase().includes(w)
          );
          const matchB = words.some(
            (w) =>
              b.title.toLowerCase().includes(w) ||
              b.subtitle.toLowerCase().includes(w) ||
              b.categoryName.toLowerCase().includes(w)
          );
          return (matchB ? 1 : 0) - (matchA ? 1 : 0);
        });
      }
    }
    return list.slice(0, maxCards);
  }, [posts, activeFilter, industrySlug, industryName, maxCards]);

  const updateScrollState = useCallback(() => {
    if (!carouselRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);

    const card = carouselRef.current.firstElementChild as HTMLElement;
    if (card) {
      const cardWidth = card.offsetWidth + 24; // width + gap
      const newIndex = Math.round(scrollLeft / cardWidth);
      setActiveIndex(Math.min(Math.max(0, newIndex), Math.max(0, filteredPosts.length - 1)));
    }
  }, [filteredPosts.length]);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  // Reset scroll to 0 when filter changes
  useEffect(() => {
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
      setActiveIndex(0);
    }
  }, [activeFilter]);

  // Auto-scroll effect: every 4.5 seconds advance to next card, loop at end
  useEffect(() => {
    if (isHovered || filteredPosts.length <= 1) return;

    const interval = setInterval(() => {
      if (!carouselRef.current) return;
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      const card = carouselRef.current.firstElementChild as HTMLElement;
      if (!card) return;
      const cardWidth = card.offsetWidth + 24;

      if (scrollLeft + clientWidth >= scrollWidth - 20) {
        carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        carouselRef.current.scrollBy({ left: cardWidth, behavior: "smooth" });
      }
    }, 4500);

    return () => clearInterval(interval);
  }, [isHovered, filteredPosts.length]);

  const scroll = (direction: "left" | "right") => {
    if (!carouselRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
    const card = carouselRef.current.firstElementChild as HTMLElement;
    const cardWidth = (card?.offsetWidth || 340) + 24;

    if (direction === "right") {
      if (scrollLeft + clientWidth >= scrollWidth - 20) {
        carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        carouselRef.current.scrollBy({ left: cardWidth, behavior: "smooth" });
      }
    } else {
      if (scrollLeft <= 10) {
        carouselRef.current.scrollTo({ left: scrollWidth, behavior: "smooth" });
      } else {
        carouselRef.current.scrollBy({ left: -cardWidth, behavior: "smooth" });
      }
    }
  };

  const scrollToIndex = (index: number) => {
    if (!carouselRef.current) return;
    const card = carouselRef.current.firstElementChild as HTMLElement;
    const cardWidth = (card?.offsetWidth || 340) + 24;
    carouselRef.current.scrollTo({
      left: index * cardWidth,
      behavior: "smooth",
    });
  };

  return (
    <section
      className={`py-14 sm:py-20 bg-black text-white relative overflow-hidden font-sans border-t border-white/[0.06] ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background subtle ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-rose-600/[0.03] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div>
            {badge && (
              <span className="inline-block text-xs font-mono uppercase tracking-widest text-rose-400 mb-2 font-medium">
                {badge}
              </span>
            )}
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
              {titlePrefix !== undefined ? (
                titlePrefix
              ) : (
                <>&ldquo;Proven results and client impact in </>
              )}
              <span className="font-light text-rose-500">
                {highlightText !== undefined ? highlightText : "action"}
              </span>
              {titleSuffix !== undefined ? (
                titleSuffix
              ) : (
                <>&rdquo;</>
              )}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base font-light text-zinc-400 max-w-2xl">
              {subtitle ||
                "Explore real enterprise client transformations, technical case studies, and engineering publications from our 24/7 cloud operations."}
            </p>
          </div>

          {/* Navigation Arrow Buttons */}
          <div className="flex items-center gap-2 self-start md:self-end">
            <button
              onClick={() => scroll("left")}
              aria-label="Previous slide"
              disabled={!canScrollLeft}
              className={`w-10 h-10 rounded-md flex items-center justify-center transition-all duration-200 border border-zinc-700 bg-transparent text-zinc-300 hover:text-white hover:border-zinc-500 active:scale-95 ${
                !canScrollLeft ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Next slide"
              disabled={!canScrollRight}
              className={`w-10 h-10 rounded-md flex items-center justify-center transition-all duration-200 bg-zinc-800 text-white hover:bg-zinc-700 border border-zinc-700 active:scale-95 shadow-sm ${
                !canScrollRight ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Category Filter Pills (borderless, larger text, short names) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {[
            { id: "all", label: "All" },
            { id: "case-studies", label: "Case Studies" },
            { id: "blogs", label: "Blogs" },
            { id: "white-paper", label: "White Papers" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id as FilterType)}
              className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-sm sm:text-[15px] font-medium whitespace-nowrap transition-all duration-200 ${
                activeFilter === tab.id
                  ? "bg-rose-500/20 text-rose-300 shadow-sm"
                  : "bg-white/[0.05] text-zinc-400 hover:text-white hover:bg-white/[0.09]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Carousel Track: 3 cards on desktop with smooth peek */}
        <div
          ref={carouselRef}
          className="flex gap-6 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden scroll-smooth snap-x snap-mandatory pb-4"
        >
          {filteredPosts.map((post) => {
            const isCase =
              post.isCaseStudy ||
              post.categorySlug === "client-transformations" ||
              post.categorySlug === "impact-metrics";
            const actionLabel = isCase ? "Read Case Study" : "Read Insight";

            return (
              <Link
                key={post.id}
                href={post.href}
                className="w-[85vw] sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)] shrink-0 snap-start rounded-2xl bg-zinc-950/80 hover:bg-zinc-900/70 border border-white/10 hover:border-zinc-700 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group cursor-pointer"
              >
                {/* Card Image Banner (Clean, no floating tags) */}
                <div className="relative w-full h-48 sm:h-52 overflow-hidden bg-zinc-900">
                  {post.image ? (
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      unoptimized
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-950 to-rose-950/20 flex items-center justify-center">
                      <BookOpen className="w-10 h-10 text-rose-500/30 group-hover:text-rose-500/60 transition-colors" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-black/20 to-transparent opacity-80" />
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    {/* Title */}
                    <h3 className="text-base sm:text-lg font-medium text-white group-hover:text-rose-400 transition-colors line-clamp-2 leading-snug mb-2.5">
                      {post.title}
                    </h3>

                    {/* Excerpt / Subtitle */}
                    {post.subtitle && (
                      <p className="text-xs sm:text-sm font-light text-zinc-400 line-clamp-2 leading-relaxed mb-4">
                        {post.subtitle}
                      </p>
                    )}
                  </div>

                  {/* Bottom Action Link (Clean, no devopstrio msp branding text) */}
                  <div className="pt-3 border-t border-white/[0.06] flex items-center text-xs sm:text-sm font-medium text-zinc-300 group-hover:text-rose-400 transition-colors">
                    <span className="flex items-center gap-1.5">
                      {actionLabel}
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom Pagination Dots */}
        {filteredPosts.length > 1 && (
          <div className="flex items-center justify-center gap-2 mt-8">
            {filteredPosts.map((_, i) => (
              <button
                key={i}
                onClick={() => scrollToIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`transition-all duration-300 rounded-full ${
                  activeIndex === i
                    ? "w-6 h-1.5 bg-white"
                    : "w-1.5 h-1.5 bg-zinc-700 hover:bg-zinc-500"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default CaseStudiesSection;
