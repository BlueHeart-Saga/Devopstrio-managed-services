"use client";

import React, { useEffect, useId, useState } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, ChevronDown, Info, Sparkles } from "lucide-react";
import { getPlainText } from "@/components/seo/Schemas";

export interface ServiceOverviewProps {
  serviceTitle: string;
  overviewParagraphs: React.ReactNode[];
  challenges: React.ReactNode[];
  solutionHeading: string;
  solutionDescription: React.ReactNode;
  differentiatorBullets: React.ReactNode[];
}

interface Topic {
  id: string;
  label: string; // pill + accordion title
  icon: React.ComponentType<{ className?: string }>;
  paragraphs?: React.ReactNode[];
  bullets?: React.ReactNode[];
  link?: { label: string; href: string };
  /** Short lines shown on the visual card on the right. */
  preview: string[];
}

/** First full sentence, so the visual card never shows a cut-off line. */
const firstSentence = (node: React.ReactNode) => {
  const text = getPlainText(node).trim();
  return text.match(/^.+?[.!?](?=\s+[A-Z]|$)/)?.[0] ?? text;
};

/** How long each topic stays open before the next one opens automatically. */
const AUTO_ADVANCE_MS = 6000;

/**
 * Overview: a single-open accordion on the left that steps through the topics one by one
 * (pauses on hover/focus, stops once the visitor clicks, stays still for reduced motion),
 * and a layered glass visual on the right that reflects the open topic.
 * Clicking a row opens it; clicking the open row closes it.
 */
export const ServiceOverview: React.FC<ServiceOverviewProps> = ({
  serviceTitle,
  overviewParagraphs,
  challenges,
  solutionHeading,
  solutionDescription,
  differentiatorBullets,
}) => {
  const baseId = useId();

  const topics: Topic[] = [
    {
      id: "what",
      // The section H2 already asks "What is …?", so this row must not repeat it.
      label: "What it covers",
      icon: Info,
      paragraphs: overviewParagraphs,
      preview: overviewParagraphs.slice(0, 1).map(firstSentence),
    },
    {
      id: "challenges",
      label: "Common challenges",
      icon: AlertTriangle,
      bullets: challenges,
      preview: challenges.slice(0, 3).map(firstSentence),
    },
    {
      id: "solution",
      label: solutionHeading,
      icon: Sparkles,
      paragraphs: [solutionDescription],
      link: { label: "Talk to an engineer", href: "/request-consultation" },
      preview: [firstSentence(solutionDescription)],
    },
    {
      id: "benefits",
      label: "What you get",
      icon: CheckCircle2,
      bullets: differentiatorBullets,
      link: { label: "See pricing", href: "/pricing" },
      preview: differentiatorBullets.slice(0, 3).map(firstSentence),
    },
  ].filter((t) => (t.paragraphs?.some(Boolean) ?? false) || (t.bullets?.length ?? 0) > 0);

  const [openId, setOpenId] = useState<string | null>(topics[0]?.id ?? null);
  // The visual keeps showing the last opened topic, even when every row is closed.
  const [visualId, setVisualId] = useState<string>(topics[0]?.id ?? "what");
  const [autoplay, setAutoplay] = useState(true);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const running = autoplay && !reducedMotion && openId !== null && topics.length > 1;
  const topicIds = topics.map((t) => t.id).join("|");

  // Advance when the progress bar finishes, so hover-pause and resume stay in sync with it.
  const advance = () => {
    const ids = topicIds.split("|");
    const next = ids[(ids.indexOf(openId as string) + 1) % ids.length];
    setOpenId(next);
    setVisualId(next);
  };

  const toggle = (id: string) => {
    setAutoplay(false); // the visitor has taken control
    if (openId === id) {
      setOpenId(null);
    } else {
      setOpenId(id);
      setVisualId(id);
    }
  };

  const active = topics.find((t) => t.id === visualId) ?? topics[0];
  if (!active) return null;

  return (
    <section className="pt-8 sm:pt-10 pb-12 sm:pb-16 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide leading-tight">
            What Is <span className="font-normal text-rose-500">{serviceTitle}</span>?
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: single-open accordion (auto-advances; pauses on hover/focus) */}
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            <style>{`@keyframes overview-progress { from { transform: scaleY(0); } to { transform: scaleY(1); } }`}</style>
            {topics.map((t) => {
              const open = t.id === openId;
              return (
                <div key={t.id} className="border-b border-white/[0.08] last:border-b-0">
                  <h3>
                    <button
                      type="button"
                      id={`${baseId}-btn-${t.id}`}
                      aria-expanded={open}
                      aria-controls={`${baseId}-panel-${t.id}`}
                      onClick={() => toggle(t.id)}
                      className={`w-full flex items-center justify-between gap-4 py-5 text-left text-lg sm:text-xl transition-colors ${open ? "text-white font-medium" : "text-zinc-300 hover:text-white"
                        }`}
                    >
                      <span>{t.label}</span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-zinc-400 transition-transform duration-300 ${open ? "rotate-180 text-rose-400" : ""}`}
                      />
                    </button>
                  </h3>

                  {/*
                    SEO: every panel's text is always rendered in the HTML (no `hidden`/display:none).
                    Closed panels collapse to zero height with CSS and are `inert`, so keyboard and
                    screen-reader users skip them while crawlers still read all four topics.
                  */}
                  <div
                    id={`${baseId}-panel-${t.id}`}
                    role="region"
                    aria-labelledby={`${baseId}-btn-${t.id}`}
                    inert={!open}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                  >
                    <div className="overflow-hidden">
                      <div className="relative pl-5 pb-7 -mt-1">
                        {/* Accent bar: a track, plus a fill that shows time until the next topic while auto-playing */}
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-0 bottom-7 w-[3px] rounded-full bg-rose-500/25 overflow-hidden"
                        >
                          <span
                            key={running ? `run-${t.id}` : "static"}
                            className="block h-full w-full bg-rose-500 origin-top"
                            onAnimationEnd={running ? advance : undefined}
                            style={
                              running
                                ? {
                                  animation: `overview-progress ${AUTO_ADVANCE_MS}ms linear forwards`,
                                  animationPlayState: paused ? "paused" : "running",
                                }
                                : undefined
                            }
                          />
                        </span>
                        <div className="space-y-3 text-base sm:text-[17px] text-zinc-300 leading-relaxed">
                          {t.paragraphs?.filter(Boolean).map((p, i) => (
                            <p key={i}>{p}</p>
                          ))}
                          {t.bullets && t.bullets.length > 0 && (
                            <ul className="space-y-2.5">
                              {t.bullets.map((b, i) => (
                                <li key={i} className="flex items-start gap-3">
                                  <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
                                  <span>{b}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                        {t.link && (
                          <Link
                            href={t.link.href}
                            className="inline-block mt-5 text-[15px] font-medium text-white underline underline-offset-4 decoration-white/40 hover:decoration-rose-400 hover:text-rose-300 transition-colors"
                          >
                            {t.link.label}
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: layered glass visual reflecting the open topic (decorative) */}
          <div aria-hidden="true" className="relative mx-auto w-full max-w-[560px] aspect-[5/4] select-none">
            {/* Back sheets */}
            <div className="absolute left-[4%] top-[6%] w-[70%] h-[74%] rounded-[28px] bg-gradient-to-br from-rose-500/35 via-rose-600/20 to-rose-900/10 -rotate-6 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]" />
            <div className="absolute right-[2%] bottom-[4%] w-[62%] h-[62%] rounded-[28px] bg-gradient-to-br from-zinc-500/25 via-zinc-700/20 to-zinc-900/10 rotate-3 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]" />

            {/* Main glass card */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[78%] rounded-3xl bg-zinc-950/80 backdrop-blur-2xl p-6 sm:p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_40px_80px_-30px_rgba(0,0,0,0.9)]">
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                <span className="truncate">Devopstrio · {serviceTitle}</span>
              </div>

              <div key={active.id} className="animate-fadeIn">
                <p className="mt-4 text-lg sm:text-xl font-medium text-white text-center leading-snug">
                  {active.id === "what" ? serviceTitle : active.label}
                </p>

                <div className="my-6 flex justify-center">
                  <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-rose-500/30 to-rose-900/20 flex items-center justify-center shadow-[0_0_60px_rgba(244,63,94,0.35),inset_0_1px_0_rgba(255,255,255,0.2)]">
                    <active.icon className="w-9 h-9 text-rose-300" />
                  </div>
                </div>

                {/* Repeats the accordion text, so phones skip it: the card would outgrow its box */}
                <ul className="hidden sm:block space-y-2">
                  {active.preview.map((line, i) => (
                    <li key={i} className="text-[13px] text-zinc-400 leading-relaxed text-center">
                      {line}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2.5 text-[13px] font-medium">
                <span className="rounded-lg bg-rose-600 text-white py-2.5 text-center">Get started</span>
                <span className="rounded-lg bg-white/[0.08] text-zinc-200 py-2.5 text-center">Learn more</span>
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute left-[-2%] bottom-[18%] w-14 h-14 rounded-2xl bg-zinc-900/80 backdrop-blur-xl flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_16px_32px_-12px_rgba(0,0,0,0.8)] -rotate-6">
              <CheckCircle2 className="w-6 h-6 text-rose-300" />
            </div>
            <div className="absolute right-[0%] top-[22%] w-14 h-14 rounded-2xl bg-zinc-900/80 backdrop-blur-xl flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_16px_32px_-12px_rgba(0,0,0,0.8)] rotate-6">
              <Sparkles className="w-6 h-6 text-zinc-200" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceOverview;
