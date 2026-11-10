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
    <section className="py-20 bg-[#0c0c10] border-t border-border-subtle relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-red">
            Clarity & Transparency
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-text-secondary mt-3">
            Everything you need to know about partnering with Devopstrio as your global Managed Services Provider.
          </p>
        </div>

        <div className="space-y-4">
          {faqData.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-card border border-border-subtle overflow-hidden transition-all duration-200"
            >
              <button
                type="button"
                onClick={() => toggle(idx)}
                className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-card-surface/50 transition-colors"
                aria-expanded={openIndex === idx}
              >
                <span className="text-sm sm:text-base font-bold text-white flex items-center gap-3">
                  <HelpCircle className="w-4 h-4 text-brand-red shrink-0" />
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-text-muted transition-transform duration-200 shrink-0 ${
                    openIndex === idx ? "rotate-180 text-brand-red" : ""
                  }`}
                />
              </button>

              {openIndex === idx && (
                <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-text-secondary leading-relaxed border-t border-border-subtle/50 animate-in fade-in duration-150">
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
