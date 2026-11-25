"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  Award,
  BookOpen,
  Briefcase,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  FileText,
  Filter,
  Folder,
  LayoutGrid,
  LayoutList,
  Newspaper,
  PartyPopper,
  Repeat,
  Search,
  TrendingUp,
  Users,
} from "lucide-react";
import { TransformedPost } from "@/lib/insightsApi";
import { InsightsCard } from "./InsightsCard";
import { InsightsListCard } from "./InsightsListCard";

interface InsightsGridProps {
  initialPosts: TransformedPost[];
  initialCategory?: string;
  /** Kept for compatibility; the sidebar groups are derived from the posts themselves. */
  categories: { slug: string; name: string }[];
  /** Hide the category sidebar (used on single-category pages). Search moves into the header. */
  hideCategoryNav?: boolean;
  /** Override the section heading, e.g. on a single-category page. */
  heading?: React.ReactNode;
  subheading?: string;
}

type ViewMode = "list" | "grid";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  blogs: BookOpen,
  "white-paper": FileText,
  "case-studies": Briefcase,
  "impact-metrics": TrendingUp,
  "client-transformations": Repeat,
  "industry-events": CalendarDays,
  "awards-milestones": Award,
  "team-culture": Users,
  celebrations: PartyPopper,
};

interface SidebarGroup {
  name: string;
  categories: { slug: string; name: string }[];
}

export function InsightsGrid({
  initialPosts,
  initialCategory = "all",
  categories,
  hideCategoryNav = false,
  heading,
  subheading,
}: InsightsGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [view, setView] = useState<ViewMode>("list");
  const topRef = useRef<HTMLDivElement>(null);
  const pageSize = 9;

  // Sidebar groups: section → its categories, in the order they first appear in the posts.
  const groups = useMemo<SidebarGroup[]>(() => {
    const map = new Map<string, SidebarGroup>();
    for (const post of initialPosts) {
      const cat = post.category;
      if (!cat?.slug || !cat.name) continue;
      const sectionName = post.section?.name || "More";
      if (!map.has(sectionName)) map.set(sectionName, { name: sectionName, categories: [] });
      const group = map.get(sectionName)!;
      if (!group.categories.some((c) => c.slug === cat.slug)) group.categories.push({ slug: cat.slug, name: cat.name });
    }
    // Any category passed in but not seen in posts is ignored: it would have no articles.
    void categories;
    return Array.from(map.values());
  }, [initialPosts, categories]);

  const selectedName = useMemo(() => {
    if (selectedCategory === "all") return null;
    for (const g of groups) {
      const c = g.categories.find((x) => x.slug === selectedCategory);
      if (c) return c.name;
    }
    const sectionPost = initialPosts.find((p) => p.section?.slug === selectedCategory);
    return sectionPost?.section.name ?? null;
  }, [selectedCategory, groups, initialPosts]);

  // Filter posts based on category and search query
  const filteredPosts = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return initialPosts.filter((post) => {
      const matchesCategory =
        selectedCategory === "all" ||
        post.category?.slug === selectedCategory ||
        (post.section?.slug && post.section.slug === selectedCategory);

      const matchesSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        (post.tags && post.tags.some((t) => t.toLowerCase().includes(query))) ||
        post.author.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [initialPosts, selectedCategory, searchQuery]);

  const totalPages = Math.ceil(filteredPosts.length / pageSize) || 1;
  const paginatedPosts = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredPosts.slice(start, start + pageSize);
  }, [filteredPosts, currentPage, pageSize]);

  const scrollToTop = () => {
    const el = topRef.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    setCurrentPage(1);
    scrollToTop();
  };

  const goToPage = (page: number) => {
    setCurrentPage(page);
    scrollToTop();
  };

  const navItemClass = (active: boolean) =>
    `w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[15px] text-left transition-colors ${
      active
        ? "bg-rose-600 text-white shadow-[0_8px_24px_-10px_rgba(225,29,72,0.7)]"
        : "text-zinc-300 hover:bg-white/[0.05] hover:text-white"
    }`;

  const searchBox = (
    <label className={`relative block ${hideCategoryNav ? "w-full sm:w-64" : ""}`}>
      <span className="sr-only">Search insights</span>
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
      <input
        type="search"
        value={searchQuery}
        onChange={(e) => {
          setSearchQuery(e.target.value);
          setCurrentPage(1);
        }}
        placeholder="Search insights"
        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-950/80 border border-white/[0.1] text-[15px] text-white placeholder:text-zinc-500 focus:outline-none focus:border-rose-500 transition-colors"
      />
    </label>
  );

  return (
    <div ref={topRef} className={`grid grid-cols-1 gap-8 lg:gap-12 scroll-mt-28 ${hideCategoryNav ? "" : "lg:grid-cols-[260px_1fr]"}`}>
      {/* ===================== Sidebar ===================== */}
      {!hideCategoryNav && (
        <aside className="lg:sticky lg:top-28 lg:self-start space-y-6">
          {searchBox}

          {/* Mobile / tablet: horizontal chips */}
          <div className="lg:hidden -mx-4 px-4 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            {[{ slug: "all", name: "All articles" }, ...groups.flatMap((g) => g.categories)].map((c) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => handleCategoryChange(c.slug)}
                aria-pressed={selectedCategory === c.slug}
                className={`shrink-0 px-4 py-2 rounded-full text-sm transition-colors ${
                  selectedCategory === c.slug ? "bg-rose-600 text-white" : "bg-zinc-900 text-zinc-300 border border-white/[0.08]"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          {/* Desktop: grouped vertical tabs */}
          <nav aria-label="Insight categories" className="hidden lg:block space-y-6 lg:border-r lg:border-white/[0.06] lg:pr-6">
            <button
              type="button"
              onClick={() => handleCategoryChange("all")}
              aria-pressed={selectedCategory === "all"}
              className={navItemClass(selectedCategory === "all")}
            >
              <Newspaper className="w-4 h-4 shrink-0" />
              <span className="truncate">All articles</span>
            </button>

            {groups.map((group) => (
              <div key={group.name} className="space-y-1.5">
                <p className="px-3.5 text-xs font-semibold uppercase tracking-widest text-zinc-500">{group.name}</p>
                {group.categories.map((cat) => {
                  const Icon = CATEGORY_ICONS[cat.slug] ?? Folder;
                  const active = selectedCategory === cat.slug;
                  return (
                    <button
                      key={cat.slug}
                      type="button"
                      onClick={() => handleCategoryChange(cat.slug)}
                      aria-pressed={active}
                      className={navItemClass(active)}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{cat.name}</span>
                    </button>
                  );
                })}
              </div>
            ))}
          </nav>
        </aside>
      )}

      {/* ===================== Posts ===================== */}
      <div className="min-w-0 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-light text-white tracking-wide">
              {heading ? (
                heading
              ) : selectedName ? (
                <>
                  Recent <span className="font-normal text-rose-500">{selectedName}</span>
                </>
              ) : (
                <>
                  All <span className="font-normal text-rose-500">Articles</span>
                </>
              )}
            </h2>
            <p className="text-[15px] text-zinc-400 mt-1">
              {subheading
                ? subheading
                : selectedName
                  ? `Expert articles and analysis on ${selectedName.toLowerCase()}.`
                  : "Browse every article across all topics."}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {hideCategoryNav && searchBox}
            {/* View switch */}
            <div role="group" aria-label="Layout" className="shrink-0 inline-flex p-1 rounded-xl bg-zinc-950 border border-white/[0.08]">
              {(
                [
                  { mode: "grid", Icon: LayoutGrid, label: "Grid view" },
                  { mode: "list", Icon: LayoutList, label: "List view" },
                ] as const
              ).map(({ mode, Icon, label }) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setView(mode)}
                  aria-pressed={view === mode}
                  aria-label={label}
                  title={label}
                  className={`p-2 rounded-lg transition-colors ${view === mode ? "bg-rose-600 text-white" : "text-zinc-400 hover:text-white"}`}
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {paginatedPosts.length > 0 ? (
          view === "list" ? (
            <div className="space-y-5">
              {paginatedPosts.map((post) => (
                <InsightsListCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {paginatedPosts.map((post) => (
                <InsightsCard key={post.id} post={post} />
              ))}
            </div>
          )
        ) : (
          <div className="text-center py-20 px-4 rounded-3xl bg-zinc-950/60 border border-white/[0.06] space-y-4">
            <Filter className="w-10 h-10 text-rose-500/50 mx-auto" />
            <h3 className="text-xl font-light text-white">No insights found</h3>
            <p className="text-[15px] text-zinc-400 max-w-md mx-auto">
              {searchQuery
                ? `No articles matched "${searchQuery}". Try terms like Azure, AWS, Kubernetes, FinOps or Security.`
                : "No articles are available in this category at the moment."}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                handleCategoryChange("all");
              }}
              className="px-6 py-2.5 rounded-full bg-rose-600 text-white text-sm font-medium hover:bg-rose-500 transition-colors"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="pt-6 flex items-center justify-between border-t border-white/[0.08]">
            <span className="text-sm text-zinc-500">
              Showing {(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, filteredPosts.length)} of {filteredPosts.length}{" "}
              articles
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goToPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-xl bg-zinc-900 border border-white/[0.08] text-zinc-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                aria-label="Previous page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-sm px-3 text-zinc-300">
                Page {currentPage} of {totalPages}
              </span>
              <button
                type="button"
                onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-xl bg-zinc-900 border border-white/[0.08] text-zinc-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                aria-label="Next page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
