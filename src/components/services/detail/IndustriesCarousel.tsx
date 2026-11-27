"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";

export interface IndustryCard {
  key: string;
  name: string;
  href: string;
  image: string;
  /** Short context line above the title, e.g. "FCA · DORA". */
  label: string;
}

/** Horizontal scroll-snap row of image cards with prev/next buttons (OneDrive "Discover more" style). */
export function IndustriesCarousel({ cards }: { cards: IndustryCard[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap || "0") || 0;
    el.scrollBy({ left: dir * (card.getBoundingClientRect().width + gap), behavior: "smooth" });
  };

  return (
    <div>
      <ul
        ref={trackRef}
        className="flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {cards.map((card) => (
          <li
            key={card.key}
            className="snap-start shrink-0 w-[85%] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
          >
            <Link href={card.href} className="group h-full p-3 rounded-3xl glass-card glass-card-hover flex flex-col">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-zinc-900">
                <Image
                  src={card.image}
                  alt=""
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 400px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col flex-1 px-3 pt-5 pb-3">
                <p className="text-sm text-zinc-400">{card.label}</p>
                <h3 className="mt-1.5 text-xl font-medium text-white leading-snug line-clamp-2 min-h-[2lh] group-hover:text-rose-300 transition-colors">
                  {card.name}
                </h3>
                <span className="mt-6 inline-flex items-center gap-3 text-[15px] font-medium text-zinc-200">
                  <span className="w-8 h-8 rounded-lg bg-white text-black flex items-center justify-center transition-colors group-hover:bg-rose-500 group-hover:text-white">
                    <ChevronRight className="w-4 h-4" />
                  </span>
                  Learn more
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {(canPrev || canNext) && (
        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!canPrev}
            aria-label="Previous industries"
            className="w-12 h-12 rounded-full flex items-center justify-center text-white bg-white/[0.06] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)] hover:bg-white/[0.12] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!canNext}
            aria-label="Next industries"
            className="w-12 h-12 rounded-full flex items-center justify-center text-white bg-white/[0.06] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)] hover:bg-white/[0.12] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
