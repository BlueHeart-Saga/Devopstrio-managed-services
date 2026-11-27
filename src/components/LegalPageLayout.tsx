"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ChevronRight, Calendar, ArrowUp, Printer, Mail } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { RepresentativeCTA } from "@/components/ui/RepresentativeCTA";

interface Section {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface LegalPageLayoutProps {
  title: string;
  subtitle?: string;
  lastUpdated: string;
  sections: Section[];
  /** Optional FAQ block (AccordionFaqSection) rendered above the bottom CTA. */
  faq?: React.ReactNode;
}

const LEGAL_NAV_ITEMS = [
  { name: "Disclaimer", href: "/disclaimer" },
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Terms of Service", href: "/terms-of-service" },
  { name: "Cookie Policy", href: "/cookie-policy" },
  { name: "GDPR Compliance", href: "/gdpr" },
];

export function LegalPageLayout({
  title,
  lastUpdated,
  sections,
  faq,
}: LegalPageLayoutProps) {
  const [activeSection, setActiveSection] = useState<string>(sections[0]?.id || "");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    const sectionEls = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sectionEls.length > 0) {
      observer.current = new IntersectionObserver(
        (entries) => {
          const visibleEntries = entries.filter((entry) => entry.isIntersecting);
          if (visibleEntries.length > 0) {
            const sorted = visibleEntries.sort(
              (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
            );
            setActiveSection(sorted[0].target.id);
          }
        },
        {
          rootMargin: "-15% 0px -65% 0px",
          threshold: [0.05, 0.2],
        }
      );

      sectionEls.forEach((el) => observer.current?.observe(el));
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (observer.current) {
        observer.current.disconnect();
      }
    };
  }, [sections]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -110;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      setActiveSection(id);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#030303] text-zinc-300 pt-28 sm:pt-36 pb-24 px-4 sm:px-6 lg:px-8 xl:px-12 relative font-sans select-text">
      {/* Background Decorative Grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#080808_1px,transparent_1px),linear-gradient(to_bottom,#080808_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs font-mono text-zinc-500 mb-6 overflow-x-auto whitespace-nowrap py-1">
          <Link href="/" className="hover:text-white transition-colors">
            HOME
          </Link>
          <ChevronRight size={12} className="text-zinc-600" />
          <span className="text-zinc-500">LEGAL</span>
          <ChevronRight size={12} className="text-zinc-600" />
          <span className="text-white uppercase font-semibold">{title}</span>
        </nav>

        {/* Hero Banner Header */}
        <div className="border-b border-zinc-900 pb-8 mb-10 relative">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-3xl">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-white leading-tight">
                  {title}
                </h1>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
                <div className="flex items-center gap-2 bg-zinc-950/80 border border-zinc-800/80 px-4 py-2.5 rounded-xl text-xs font-mono text-zinc-300 shadow-sm">
                  <Calendar size={14} className="text-zinc-400" />
                  <span>Last Updated: {lastUpdated}</span>
                </div>
                <button
                  onClick={handlePrint}
                  className="gap-2 inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wider uppercase border border-zinc-800 hover:border-zinc-700 bg-zinc-950/80 hover:bg-zinc-900 text-zinc-200 hover:text-white transition-all duration-300 shadow-sm cursor-pointer"
                  title="Print / Save PDF"
                >
                  <Printer size={14} className="text-zinc-400" />
                  <span>Print Document</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Legal Policies Navigation Strip */}
        <div className="mb-12 overflow-x-auto pb-2 scrollbar-none">
          <div className="flex items-center gap-2 min-w-max py-1">
            {LEGAL_NAV_ITEMS.map((item) => {
              const isCurrent =
                title.toLowerCase().includes(item.name.toLowerCase()) ||
                (item.href === "/gdpr" && title.toLowerCase().includes("gdpr"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium px-4 py-2 rounded-xl transition-all duration-200 ${
                    isCurrent
                      ? "bg-white/10 text-white border border-white/20 font-semibold shadow-sm"
                      : "text-zinc-400 hover:text-white hover:bg-zinc-900/50"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Mobile On This Page Jump Strip */}
        <div className="md:hidden mb-8 overflow-x-auto pb-2 scrollbar-none">
          <div className="flex items-center gap-2 min-w-max py-1">
            <span className="text-xs font-mono text-zinc-500 uppercase mr-1">On This Page:</span>
            {sections.map((section, idx) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                  activeSection === section.id
                    ? "bg-white text-black border-white font-medium shadow-sm"
                    : "bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-white"
                }`}
              >
                {String(idx + 1).padStart(2, "0")}. {section.title}
              </button>
            ))}
          </div>
        </div>

        {/* Content Layout: Sticky Left TOC and Right Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-start relative">
          {/* Table of Contents - Left Column (Visible on Tablet & Desktop) */}
          <aside className="md:col-span-5 lg:col-span-4 xl:col-span-3 hidden md:block sticky top-28 self-start z-20">
            <div className="bg-zinc-950/60 border border-zinc-900 rounded-2xl p-4 sm:p-5 max-h-[calc(100vh-8.5rem)] overflow-y-auto custom-scrollbar">
              <div className="text-xs font-bold tracking-wider text-zinc-400 mb-3.5 uppercase px-3 flex items-center justify-between">
                <span>Sections</span>
                <span className="text-xs font-mono text-zinc-500 font-normal">On This Page</span>
              </div>

              <nav className="flex flex-col gap-1.5">
                {sections.map((section, idx) => {
                  const isActive = activeSection === section.id;
                  return (
                    <button
                      key={section.id}
                      onClick={() => scrollToSection(section.id)}
                      className={`w-full flex items-center justify-between text-left py-2.5 sm:py-3 px-3.5 rounded-xl text-[14px] tracking-wide transition-all duration-200 cursor-pointer ${
                        isActive
                          ? "bg-white/[0.06] text-white border-l-2 border-white pl-4 font-semibold"
                          : "text-zinc-400 hover:text-white hover:bg-zinc-900/40 border-l-2 border-transparent font-medium"
                      }`}
                    >
                      <span className="leading-snug pr-2.5">{section.title}</span>
                      <span
                        className={`text-xs font-mono px-2 py-0.5 rounded-md flex-shrink-0 ${
                          isActive ? "bg-white/15 text-white font-bold" : "bg-zinc-900 text-zinc-500"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </button>
                  );
                })}
              </nav>

              {/* Legal Assistance Note */}
              <div className="mt-6 pt-5 border-t border-zinc-900/80 px-3">
                <div className="flex items-center gap-1.5 text-zinc-300 text-xs font-bold uppercase tracking-wider mb-2 font-mono">
                  <Mail size={13} />
                  <span>Legal Assistance</span>
                </div>
                <p className="text-[13px] text-zinc-400 leading-relaxed mb-2.5 font-light">
                  For regulatory filings or compliance inquiries, reach out to our team.
                </p>
                <a
                  href="mailto:info@devopstrioglobal.com"
                  className="text-xs font-mono text-white hover:underline transition-colors break-all inline-block"
                >
                  info@devopstrioglobal.com
                </a>
              </div>
            </div>
          </aside>

          {/* Main Legal Content - Right Column */}
          <main className="md:col-span-7 lg:col-span-8 xl:col-span-9 space-y-12 sm:space-y-16">
            {sections.map((section, idx) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-32 border-b border-zinc-900/80 last:border-b-0 pb-12 sm:pb-16 last:pb-0"
              >
                <Reveal delay={0.02 * idx}>
                  <h2 className="text-xl sm:text-2xl font-light text-white tracking-tight mb-5 flex items-center gap-3.5">
                    <span className="text-xs font-mono font-bold text-white w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0 shadow-sm">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{section.title}</span>
                  </h2>
                  <div className="text-zinc-300 text-sm sm:text-base leading-relaxed font-light space-y-4">
                    {section.content}
                  </div>
                </Reveal>
              </section>
            ))}
          </main>
        </div>

        {faq}

        {/* Full-Width Representative CTA at Bottom */}
        <div className="w-full mt-16 sm:mt-24">
          <RepresentativeCTA
            title="Have Questions About Our"
            highlightText="Terms Or Compliance?"
            description="Our dedicated technical operations, governance, and compliance teams are available 24/7 to address any inquiries regarding data protection, service commitments, and infrastructure controls."
            primaryBtnText="CONTACT LEGAL & TRUST"
            primaryBtnHref="/contact"
            secondaryBtnText="VIEW PRIVACY POLICY"
            secondaryBtnHref="/privacy-policy"
          />
        </div>
      </div>

      {/* Floating Back to Top Button */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 z-50 p-3.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-full shadow-[0_0_20px_rgba(0,0,0,0.5)] transition-all cursor-pointer border border-zinc-600/30 hover:scale-105 active:scale-95"
          title="Back to top"
        >
          <ArrowUp size={16} />
        </button>
      )}
    </div>
  );
}

export default LegalPageLayout;
