"use client";

import React, { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TransformedPost } from "@/lib/insightsApi";
import { FeaturedHighlight } from "./FeaturedHighlight";

interface FeaturedCarouselProps {
  posts: TransformedPost[];
  /** Milliseconds each slide stays before fading to the next. */
  interval?: number;
}

/**
 * Cross-fading slider for the top posts. Every slide is stacked in the same
 * spot; only the active one is opaque. Auto-advances, pauses on hover/focus,
 * and stays still for visitors who prefer reduced motion.
 */
export function FeaturedCarousel({ posts, interval = 6000 }: FeaturedCarouselProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const count = posts.length;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const go = useCallback((i: number) => setActive(((i % count) + count) % count), [count]);

  useEffect(() => {
    if (count < 2 || paused || reducedMotion) return;
    const id = window.setTimeout(() => go(active + 1), interval);
    return () => window.clearTimeout(id);
  }, [active, paused, reducedMotion, count, interval, go]);

  if (count === 0) return null;

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label="Top articles"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Slides: stacked in one grid cell so the tallest sets the height */}
      <div className="grid">
        {posts.map((post, i) => {
          const isActive = i === active;
          return (
            <div
              key={post.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              className={`[grid-area:1/1] transition-[opacity,transform] duration-700 ease-out ${
                isActive ? "opacity-100 scale-100 z-10" : "opacity-0 scale-[0.985] z-0 pointer-events-none"
              }`}
            >
              <FeaturedHighlight post={post} priority={i === 0} inactive={!isActive} />
            </div>
          );
        })}
      </div>

      {count > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => go(active - 1)}
            aria-label="Previous article"
            className="p-2.5 rounded-full bg-white/[0.06] text-zinc-300 hover:bg-white/[0.12] hover:text-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Choose article">
            {posts.map((post, i) => (
              <button
                key={post.id}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Show article ${i + 1}: ${post.title}`}
                onClick={() => go(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === active ? "w-8 bg-rose-500" : "w-2 bg-white/25 hover:bg-white/50"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => go(active + 1)}
            aria-label="Next article"
            className="p-2.5 rounded-full bg-white/[0.06] text-zinc-300 hover:bg-white/[0.12] hover:text-white transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
