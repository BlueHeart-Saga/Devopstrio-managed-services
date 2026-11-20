"use client";

import React, { useState } from "react";
import { HelpCircle, ChevronDown } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceFaqProps {
  serviceTitle: string;
  faqs: FaqItem[];
}

export const ServiceFaq: React.FC<ServiceFaqProps> = ({ serviceTitle, faqs }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="py-20 sm:py-24 bg-black border-b border-white/[0.08]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 text-rose-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">
            <HelpCircle className="w-4 h-4" />
            <span>Operational Questions</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">
            Frequently Asked <span className="font-normal text-rose-500">Questions</span>
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Straightforward answers regarding onboarding timelines, device procurement, SLAs, and operational governance for {serviceTitle}.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-zinc-950/70 border border-white/[0.08] overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full p-6 sm:p-7 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-light text-white tracking-wide">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full bg-white/[0.04] flex items-center justify-center text-zinc-400 shrink-0 transition-transform ${
                      isOpen ? "rotate-180 text-rose-500 bg-rose-500/10" : ""
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 sm:px-7 sm:pb-7 text-sm sm:text-base text-zinc-300 font-normal leading-relaxed border-t border-white/[0.06] pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServiceFaq;
