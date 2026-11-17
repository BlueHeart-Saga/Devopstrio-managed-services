"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { caseStudiesData } from "@/data/caseStudiesData";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

export const CaseStudiesSection: React.FC = () => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const updateScrollState = useCallback(() => {
    if (!carouselRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);

    const card = carouselRef.current.firstElementChild as HTMLElement;
    if (card) {
      const cardWidth = card.offsetWidth + 24; // width + gap
      const newIndex = Math.round(scrollLeft / cardWidth);
      setActiveIndex(Math.min(Math.max(0, newIndex), caseStudiesData.length - 1));
    }
  }, []);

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

  // Auto-scroll effect: every 4.5 seconds advance to next card, loop at end
  useEffect(() => {
    if (isHovered) return;

    const interval = setInterval(() => {
      if (!carouselRef.current) return;
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      const card = carouselRef.current.firstElementChild as HTMLElement;
      if (!card) return;
      const cardWidth = card.offsetWidth + 24;

      // When reaching or near the end, loop back to start
      if (scrollLeft + clientWidth >= scrollWidth - 20) {
        carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        carouselRef.current.scrollBy({ left: cardWidth, behavior: "smooth" });
      }
    }, 4500);

    return () => clearInterval(interval);
  }, [isHovered]);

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
      className="py-12 sm:py-16 bg-black text-white relative overflow-hidden font-sans border-t border-white/[0.06]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background subtle ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-rose-600/[0.02] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Header Row: Title on Left, Carousel Controls on Right */}
        <div className="flex items-end justify-between mb-10 sm:mb-12">
          <div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-light text-white tracking-wide leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
              Our Managed Services <br />
              <span className="font-normal text-rose-500">in Action</span>
            </h2>
          </div>

          {/* Carousel Arrow Controls */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => scroll("left")}
              aria-label="Previous slide"
              className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 border bg-zinc-950/70 hover:bg-zinc-900 border-white/20 text-white shadow-md active:scale-95"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Next slide"
              className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 border bg-zinc-900 hover:bg-zinc-800 border-white/20 text-white shadow-md active:scale-95"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Track: Exactly 3 cards visible on desktop, no scrollbar kit */}
        <div
          ref={carouselRef}
          className="flex gap-6 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden scroll-smooth snap-x snap-mandatory pb-2"
        >
          {caseStudiesData.map((cs) => (
            <Link
              key={cs.id}
              href="/case-studies"
              className="w-[85vw] sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)] shrink-0 snap-start rounded-2xl bg-zinc-950/70 hover:bg-zinc-900/60 backdrop-blur-2xl border border-white/[0.08] hover:border-zinc-700/80 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col overflow-hidden group cursor-pointer"
            >
              {/* Card Image Banner */}
              <div className="relative w-full h-48 sm:h-52 overflow-hidden bg-zinc-900">
                <Image
                  src={cs.image || "/assets/industries/Banking-and-Finance.webp"}
                  alt={cs.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60" />
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                <div>
                  {/* Category / Sub-tag */}
                  <span className="text-xs sm:text-[13px] font-medium text-zinc-400 block mb-2.5">
                    {cs.clientIndustry}
                  </span>

                  {/* Title */}
                  <h3 className="text-base sm:text-lg font-medium text-white group-hover:text-rose-400 transition-colors line-clamp-2 leading-snug mb-4">
                    {cs.title}
                  </h3>
                </div>

                {/* Bottom Action Link */}
                <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs sm:text-sm font-semibold text-zinc-300 group-hover:text-white transition-colors">
                  <span className="flex items-center gap-1.5">
                    Read Case Study
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {caseStudiesData.map((_, i) => (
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

      </div>
    </section>
  );
};

export default CaseStudiesSection;
