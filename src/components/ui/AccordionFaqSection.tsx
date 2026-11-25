"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

export interface FaqItemWithTags {
  question: string;
  answer: React.ReactNode;
  tags?: string[];
}

export interface AccordionFaqSectionProps {
  title?: string;
  subtitle?: string;
  items: FaqItemWithTags[];
  className?: string;
  containerClassName?: string;
  /** Alignment of the title and subtitle. Defaults to "left". */
  headerAlign?: "left" | "center";
}

export const AccordionFaqSection: React.FC<AccordionFaqSectionProps> = ({
  title = "Questions we get asked every day.",
  subtitle = "Everything you need to know before we start working together. Can't find what you're looking for? Our team responds to every question — usually within the hour.",
  items,
  className = "",
  containerClassName = "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8",
  headerAlign = "left",
}) => {
  // First item open by default like the reference image
  const [openIdx, setOpenIdx] = useState<number | null>(1);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className={`py-16 sm:py-24 bg-black text-white relative font-sans ${className}`}>
      <div className={containerClassName}>
        {/* Section Header matching user reference image */}
        <div className={`mb-10 sm:mb-14 space-y-3 sm:space-y-4 ${headerAlign === "center" ? "text-center" : ""}`}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
            {title}
          </h2>
          {subtitle && (
            <p className={`text-sm sm:text-base md:text-lg text-zinc-400 font-light max-w-3xl leading-relaxed ${headerAlign === "center" ? "mx-auto" : ""}`}>
              {subtitle}
            </p>
          )}
        </div>

        {/* Minimal Accordion List with Hairline Dividers */}
        <div className="border-t border-white/10 divide-y divide-white/10">
          {items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={idx} className="transition-colors group">
                {/* Question Row */}
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left cursor-pointer focus:outline-none transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg md:text-xl font-light text-white tracking-wide group-hover:text-rose-400 transition-colors">
                    {item.question}
                  </span>
                  <div className="w-6 h-6 flex items-center justify-center text-zinc-400 group-hover:text-white shrink-0 transition-colors">
                    {isOpen ? (
                      <Minus className="w-4 h-4 stroke-[1.5]" />
                    ) : (
                      <Plus className="w-4 h-4 stroke-[1.5]" />
                    )}
                  </div>
                </button>

                {/* Collapsible Answer & Tags (Rendered in server HTML for SEO crawlability) */}
                <div
                  className={`space-y-4 ${
                    isOpen ? "block pb-6 sm:pb-7 animate-in fade-in duration-200" : "hidden"
                  }`}
                  aria-hidden={!isOpen}
                >
                  <div className="text-sm sm:text-base md:text-lg text-zinc-300 font-light leading-relaxed max-w-4xl">
                    {item.answer}
                  </div>

                  {/* Tag Pills */}
                  {item.tags && item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 sm:gap-2.5 pt-2">
                      {item.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-3 sm:px-3.5 py-1 rounded-full bg-zinc-900/90 text-zinc-300 border border-white/10 text-xs font-mono font-light tracking-wide shadow-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
