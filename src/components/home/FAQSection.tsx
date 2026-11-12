"use client";

import React, { useState } from "react";
import { faqData } from "@/data/faqData";
import { ChevronDown, HelpCircle } from "lucide-react";

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-20 bg-black relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 mt-3 font-semibold leading-relaxed">
            Everything you need to know about partnering with Devopstrio as your global Managed Services Provider.
          </p>
        </div>

        <div className="space-y-3">
          {faqData.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-zinc-900/40 hover:bg-zinc-900/60 overflow-hidden transition-all duration-200"
            >
              <button
                type="button"
                onClick={() => toggle(idx)}
                className="w-full p-6 text-left flex items-center justify-between gap-4 transition-colors"
                aria-expanded={openIndex === idx}
              >
                <span className="text-base sm:text-lg font-bold text-white flex items-center gap-3">
                  <HelpCircle className="w-5 h-5 text-brand-red shrink-0" />
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-zinc-400 transition-transform duration-200 shrink-0 ${
                    openIndex === idx ? "rotate-180 text-brand-red" : ""
                  }`}
                />
              </button>

              {openIndex === idx && (
                <div className="px-6 pb-6 pt-1 text-base text-zinc-200 leading-relaxed border-t border-zinc-850 animate-in fade-in duration-150 font-semibold">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
