"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Calendar, Printer, Mail, Phone, Clock, ArrowUpRight, ListChecks } from "lucide-react";
import { RepresentativeCTA } from "@/components/ui/RepresentativeCTA";
import { siteConfig } from "@/lib/site";

interface Section {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface LegalPageLayoutProps {
  title: string;
  /** One-sentence summary shown under the title. */
  subtitle?: string;
  lastUpdated: string;
  sections: Section[];
  /** Key points shown in an "At a glance" box before the first section. */
  summary?: string[];
  /** Optional FAQ block (AccordionFaqSection) rendered above the bottom CTA. */
  faq?: React.ReactNode;
}

const LEGAL_NAV_ITEMS = [
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Cookie Policy", href: "/cookie-policy" },
  { name: "Terms of Service", href: "/terms-of-service" },
  { name: "GDPR Compliance", href: "/gdpr" },
  { name: "Disclaimer", href: "/disclaimer" },
];

export function LegalPageLayout({ title, subtitle, lastUpdated, sections, summary, faq }: LegalPageLayoutProps) {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>(sections[0]?.id || "");
  const [progress, setProgress] = useState(0);
  const observer = useRef<IntersectionObserver | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Highlight the section currently in view
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => el !== null);
    if (els.length === 0) return;
    observer.current = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: [0.05, 0.2] }
    );
    els.forEach((el) => observer.current?.observe(el));
    return () => observer.current?.disconnect();
  }, [sections]);

  // Reading progress through the policy content
  useEffect(() => {
    const onScroll = () => {
      const el = contentRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.6;
      const read = Math.min(Math.max(-rect.top + window.innerHeight * 0.2, 0), Math.max(total, 1));
      setProgress(Math.round((read / Math.max(total, 1)) * 100));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Approximate reading time from the rendered text
  const [minutes, setMinutes] = useState<number | null>(null);
  useEffect(() => {
    const words = contentRef.current?.innerText.split(/\s+/).length ?? 0;
    setMinutes(Math.max(1, Math.round(words / 220)));
  }, [sections]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 110;
    window.scrollTo({ top: y, behavior: "smooth" });
    setActiveSection(id);
  };

  return (
    <div className="relative bg-[#030303] text-zinc-300 font-sans select-text">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 pb-20">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-500 overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight size={12} className="text-zinc-600" aria-hidden="true" />
          <span>Legal</span>
          <ChevronRight size={12} className="text-zinc-600" aria-hidden="true" />
          <span className="text-white">{title}</span>
        </nav>

        {/* Title block */}
        <header className="mt-6 sm:mt-8 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-white leading-tight">{title}</h1>
            {subtitle && <p className="mt-3 text-lg sm:text-xl font-light text-zinc-400 leading-relaxed">{subtitle}</p>}
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-400 shrink-0">
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={14} className="text-zinc-500" aria-hidden="true" />
              Last updated {lastUpdated}
            </span>
            {minutes !== null && (
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} className="text-zinc-500" aria-hidden="true" />
                {minutes} min read
              </span>
            )}
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 border border-white/15 px-3 py-1.5 font-semibold uppercase tracking-wider text-zinc-200 hover:border-white/40 hover:text-white transition-colors cursor-pointer print:hidden"
            >
              <Printer size={13} aria-hidden="true" />
              Print / PDF
            </button>
          </div>
        </header>

        {/* Policy switcher: flat tabs with an underline on the current policy */}
        <nav aria-label="Legal policies" className="mt-8 border-b border-white/10 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden print:hidden">
          <ul className="flex min-w-max">
            {LEGAL_NAV_ITEMS.map((item) => {
              const current = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={`relative block px-4 py-3 text-[15px] transition-colors ${
                      current ? "text-white font-semibold" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {item.name}
                    {current && <span className="absolute inset-x-3 -bottom-px h-0.5 bg-rose-500" aria-hidden="true" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile: section jump list */}
        <details className="md:hidden mt-6 border border-white/10 bg-zinc-950/60 print:hidden">
          <summary className="flex cursor-pointer items-center justify-between px-4 py-3 text-base font-semibold text-white list-none [&::-webkit-details-marker]:hidden">
            <span className="inline-flex items-center gap-2">
              <ListChecks size={16} className="text-rose-500" aria-hidden="true" />
              On this page
            </span>
            <span className="text-sm text-zinc-500">{sections.length} sections</span>
          </summary>
          <ol className="border-t border-white/10">
            {sections.map((s) => (
              <li key={s.id}>
                <button
                  onClick={() => scrollToSection(s.id)}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left text-[15px] text-zinc-300 hover:bg-white/[0.04] hover:text-white cursor-pointer"
                >
                  {s.title}
                </button>
              </li>
            ))}
          </ol>
        </details>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left navigation */}
          <aside className="hidden md:block md:col-span-4 xl:col-span-3 sticky top-28 self-start print:hidden">
            <div className="border border-white/10 bg-zinc-950/60">
              <div className="flex items-center justify-between px-5 pt-5 pb-3">
                <span className="text-[15px] font-semibold text-white">On this page</span>
                <span className="text-xs text-zinc-500">{progress}% read</span>
              </div>
              {/* Reading progress */}
              <div className="mx-5 h-px bg-white/10" aria-hidden="true">
                <div className="h-px bg-rose-500 transition-[width] duration-150" style={{ width: `${progress}%` }} />
              </div>

              <nav aria-label="Sections" className="max-h-[calc(100vh-22rem)] overflow-y-auto custom-scrollbar py-2">
                <ol>
                  {sections.map((section) => {
                    const isActive = activeSection === section.id;
                    return (
                      <li key={section.id}>
                        <button
                          onClick={() => scrollToSection(section.id)}
                          aria-current={isActive ? "location" : undefined}
                          className={`group flex w-full items-start border-l-2 px-5 py-2.5 text-left text-[15px] leading-snug transition-colors cursor-pointer ${
                            isActive
                              ? "border-rose-500 bg-white/[0.04] text-white font-medium"
                              : "border-transparent text-zinc-400 hover:border-white/20 hover:text-white"
                          }`}
                        >
                          <span>{section.title}</span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </nav>

              {/* Related policies */}
              <div className="border-t border-white/10 px-5 py-4">
                <p className="text-[15px] font-semibold text-white">Related policies</p>
                <ul className="mt-2.5 space-y-1.5">
                  {LEGAL_NAV_ITEMS.filter((i) => i.href !== pathname).map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="group inline-flex items-center gap-1 text-sm text-zinc-400 hover:text-white transition-colors">
                        {item.name}
                        <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact */}
              <div className="border-t border-white/10 px-5 py-4 space-y-2">
                <p className="text-[15px] font-semibold text-white">Questions?</p>
                <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 text-sm text-white hover:text-rose-400 transition-colors break-all">
                  <Mail size={13} className="text-zinc-500 shrink-0" aria-hidden="true" />
                  {siteConfig.email}
                </a>
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 text-sm text-white hover:text-rose-400 transition-colors">
                  <Phone size={13} className="text-zinc-500 shrink-0" aria-hidden="true" />
                  {siteConfig.phoneDisplay}
                </a>
              </div>
            </div>
          </aside>

          {/* Policy content */}
          <div ref={contentRef} className="md:col-span-8 xl:col-span-9 min-w-0">
            {summary && summary.length > 0 && (
              <div className="mb-10 border-l-2 border-rose-500 bg-white/[0.03] px-5 sm:px-6 py-5">
                <p className="text-lg font-medium text-white">Key points</p>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {summary.map((point) => (
                    <li key={point} className="flex gap-2.5 text-base leading-relaxed text-zinc-300">
                      <span className="mt-[11px] h-1.5 w-1.5 shrink-0 bg-rose-500" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="divide-y divide-white/[0.07]">
              {sections.map((section) => (
                <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-28 py-9 sm:py-11 first:pt-0">
                  <h2 id={`${section.id}-title`} className="text-2xl sm:text-3xl font-light tracking-tight text-white">
                    {section.title}
                  </h2>
                  <div
                    className="mt-5 max-w-3xl space-y-4 text-base sm:text-[17px] font-light leading-[1.75] text-zinc-300
                      [&_h3]:text-white [&_h3]:font-medium [&_h3]:text-lg sm:[&_h3]:text-xl
                      [&_a]:text-white [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-rose-400
                      [&_strong]:font-medium
                      [&_table]:w-full [&_table]:text-[15px] [&_th]:text-left [&_th]:font-medium [&_th]:text-white [&_th]:border-b [&_th]:border-white/15 [&_th]:py-2 [&_th]:pr-4
                      [&_td]:border-b [&_td]:border-white/[0.07] [&_td]:py-2.5 [&_td]:pr-4 [&_td]:align-top"
                  >
                    {section.content}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>

        {faq}

        <div className="w-full mt-12 sm:mt-16 print:hidden">
          <RepresentativeCTA
            title="Have Questions About Our"
            highlightText="Terms Or Compliance?"
            description="Our governance and compliance team can help with any question about data protection, service commitments or how we handle your information."
            primaryBtnText="CONTACT LEGAL & TRUST"
            primaryBtnHref="/contact"
            secondaryBtnText="VIEW PRIVACY POLICY"
            secondaryBtnHref="/privacy-policy"
          />
        </div>
      </div>
    </div>
  );
}

export default LegalPageLayout;
