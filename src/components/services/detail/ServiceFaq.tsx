"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
  tags?: string[];
}

export interface ServiceFaqProps {
  serviceTitle: string;
  faqs: FaqItem[];
}

export const ServiceFaq: React.FC<ServiceFaqProps> = ({ serviceTitle, faqs }) => {
  // Generate 8-10 items by blending custom faqs with operational service standards
  const defaultComplementaryFaqs: FaqItem[] = [
    {
      question: `What makes Devopstrio different from other consultancies for ${serviceTitle}?`,
      answer: `We reject junior triage scripts and slow ticketing queues. Every ${serviceTitle} engagement is steered directly by certified principal architects and senior SRE directors with 24/7 follow-the-sun global coverage.`,
      tags: ["Principal-Led", "Zero Tier-1 Scripts", "Follow-the-Sun SRE"],
    },
    {
      question: `How do you price and structure agreements for ${serviceTitle}?`,
      answer: `We provide flat, transparent monthly pricing with zero surprise invoices. Our global delivery model typically delivers 15–50% direct savings compared to in-house hiring or legacy consultancy retainers.`,
      tags: ["15–50% Direct Savings", "Fixed-Scope Available", "Transparent Billing"],
    },
    {
      question: `What contractual SLAs do you commit to for ${serviceTitle}?`,
      answer: `We guarantee under 15-minute response times for critical production outages with 99.99% availability targets, backed by legally binding Master Services Agreement credits.`,
      tags: ["< 15-Min Critical SLA", "99.99% Availability", "Contractual Credits"],
    },
    {
      question: `Do we retain 100% ownership of our code, infrastructure, and accounts?`,
      answer: `Yes. You retain 100% root ownership of all cloud subscriptions, repositories, and configurations. We operate strictly via open-source and standard tooling with zero proprietary lock-in.`,
      tags: ["100% Client Sovereignty", "Zero Vendor Lock-in", "Root Ownership"],
    },
    {
      question: `How quickly can Devopstrio onboard our environment for ${serviceTitle}?`,
      answer: `Standard onboarding takes 7 to 14 business days. We initiate with a non-intrusive discovery audit under mutual NDA, configure continuous observability, and integrate without workflow disruption.`,
      tags: ["7–14 Day Fast Track", "Non-Intrusive Intake", "Mutual NDA"],
    },
    {
      question: `How do you ensure data security, privacy, and compliance?`,
      answer: `We are ISO 27001 aligned and Cyber Essentials accredited. Every access credential, architecture diagram, and pipeline is secured under strict zero-trust access controls.`,
      tags: ["ISO 27001 Aligned", "Zero-Trust Security", "Cyber Essentials"],
    },
    {
      question: `Can you co-manage our existing setup alongside our internal developers?`,
      answer: `Yes. We provide flexible co-managed arrangements where our engineers augment your internal team, taking on 24/7 shifts, deep infrastructure plumbing, and incident escalations.`,
      tags: ["Co-Managed Model", "Team Augmentation", "24/7 Escalation Desk"],
    },
    {
      question: `How do you handle cloud cost optimization and FinOps for this service?`,
      answer: `Every engagement includes ongoing FinOps governance to eliminate idle compute, configure automated rightsizing, and leverage reservation discounts, regularly cutting OPEX by 25–40%.`,
      tags: ["25–40% OPEX Reduction", "Continuous Rightsizing", "FinOps Governance"],
    },
  ];

  // Combine and deduplicate to ensure 8 to 10 Q&As
  const combinedFaqs: FaqItem[] = [];
  const existingQuestions = new Set<string>();

  (faqs || []).forEach((f) => {
    if (!existingQuestions.has(f.question.toLowerCase())) {
      existingQuestions.add(f.question.toLowerCase());
      combinedFaqs.push({
        ...f,
        tags: f.tags || ["Specialized Practice", "Enterprise SLA", "Dedicated Team"],
      });
    }
  });

  defaultComplementaryFaqs.forEach((f) => {
    if (!existingQuestions.has(f.question.toLowerCase()) && combinedFaqs.length < 10) {
      existingQuestions.add(f.question.toLowerCase());
      combinedFaqs.push(f);
    }
  });

  const [openIdx, setOpenIdx] = useState<number | null>(1);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="pt-8 sm:pt-10 pb-12 sm:pb-16 bg-black text-white relative font-sans">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header matching user reference image */}
        <div className="mb-10 sm:mb-14 space-y-3 sm:space-y-4 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
            Questions we get asked every day.
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-zinc-400 font-light max-w-3xl mx-auto leading-relaxed">
            Everything you need to know about {serviceTitle} before we start working together. Can&apos;t find what you&apos;re looking for? Our team responds to every question — usually within the hour.
          </p>
        </div>

        {/* Minimal Accordion List with Hairline Dividers */}
        <div className="border-t border-white/10 divide-y divide-white/10">
          {combinedFaqs.map((item, idx) => {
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

export default ServiceFaq;
