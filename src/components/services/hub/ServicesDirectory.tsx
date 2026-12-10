"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import type { HubCard, HubCategoryId } from "@/data/managedServicesHub";
import { CardCta, GLASS_CARD, HubSectionHeading } from "./HubSectionHeading";
import { getPlainText } from "@/components/seo/Schemas";

interface DirectoryCategory {
  id: HubCategoryId;
  name: string;
  shortName: string;
}

interface ServicesDirectoryProps {
  cards: HubCard[];
  categories: DirectoryCategory[];
}

type Filter = HubCategoryId | "all";

const HASH_PREFIX = "#directory-";

export function ServicesDirectory({ cards, categories }: ServicesDirectoryProps) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const sectionRef = useRef<HTMLElement>(null);

  // Category tiles link to #directory-<category>: apply that filter and scroll here.
  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash;
      if (!hash.startsWith(HASH_PREFIX)) return;
      const id = hash.slice(HASH_PREFIX.length) as HubCategoryId;
      if (categories.some((c) => c.id === id)) {
        setFilter(id);
        setQuery("");
        sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [categories]);

  const categoryName = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.id, c.name])) as Record<HubCategoryId, string>,
    [categories],
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cards.filter((card) => {
      if (filter !== "all" && card.categoryId !== filter) return false;
      if (!q) return true;
      return [card.title, card.description, card.badge, categoryName[card.categoryId]]
        .filter(Boolean)
        .some((text) => getPlainText(text).toLowerCase().includes(q));
    });
  }, [cards, filter, query, categoryName]);

  // Clear a #directory-<category> hash once the user changes the filter here,
  // so clicking the same category tile again re-applies it.
  const clearDirectoryHash = () => {
    if (window.location.hash.startsWith(HASH_PREFIX)) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  };

  const chooseFilter = (f: Filter) => {
    setFilter(f);
    clearDirectoryHash();
  };

  const reset = () => {
    setQuery("");
    chooseFilter("all");
  };

  const tabs: { id: Filter; label: string }[] = [
    { id: "all", label: "All" },
    ...categories.map((c) => ({ id: c.id, label: c.shortName })),
  ];

  return (
    <section ref={sectionRef} id="services-directory" aria-labelledby="services-directory-heading" className="scroll-mt-28">
      <HubSectionHeading
        id="services-directory-heading"
        title="Complete Services Directory"
        subtitle="Search every managed service we offer, or browse by category."
      />

      {/* Search (left) + category tabs (right) */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-center gap-3 mb-10">
        <label className="relative block w-full lg:w-72 shrink-0">
          <span className="sr-only">Search services</span>
          <Search className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services"
            className="w-full pl-11 pr-10 py-3 rounded-full bg-white/[0.05] backdrop-blur-xl text-[15px] text-white placeholder:text-zinc-500 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] focus:outline-none focus:bg-white/[0.08] focus:ring-2 focus:ring-rose-500/40"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-zinc-500 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </label>

        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {tabs.map((c) => {
            const active = filter === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => chooseFilter(c.id)}
                aria-pressed={active}
                className={`px-4 py-2 rounded-full text-sm transition-all ${
                  active
                    ? "bg-rose-500 text-white shadow-[0_8px_24px_-8px_rgba(244,63,94,0.6)]"
                    : "bg-white/[0.05] text-zinc-300 hover:bg-white/[0.1] hover:text-white"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} of {cards.length} services
      </p>

      {/* Results */}
      {visible.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {visible.map((card) => (
            <Link key={card.key} href={card.href} className={`group p-7 flex flex-col ${GLASS_CARD}`}>
              <h3 className="text-xl font-light text-white tracking-wide group-hover:text-rose-400 transition-colors mb-3">
                {card.title}
              </h3>
              <p className="text-[15px] text-zinc-400 leading-relaxed mb-6 line-clamp-3">{card.description}</p>
              <CardCta label="Explore service" />
            </Link>
          ))}
        </div>
      ) : (
        <div className={`p-10 text-center space-y-3 ${GLASS_CARD}`}>
          <p className="text-base text-zinc-300">No services match &ldquo;{query}&rdquo;.</p>
          <button type="button" onClick={reset} className="text-[15px] font-medium text-rose-400 hover:text-rose-300">
            Show all services
          </button>
        </div>
      )}
    </section>
  );
}
