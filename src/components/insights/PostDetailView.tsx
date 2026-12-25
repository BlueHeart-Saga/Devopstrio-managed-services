"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Calendar,
  Clock,
  Heart,
  Share2,
  Check,
  ArrowLeft,
  BookOpen,
  User,
  ShieldCheck,

  ExternalLink,
  Download,
  Maximize2,
  FileText
} from "lucide-react";
import { TransformedPost, insightsApi } from "@/lib/insightsApi";
import { InsightsCard } from "./InsightsCard";
import { PdfReaderModal } from "./PdfReaderModal";
import { RichText, parseSafeUrl } from "./RichText";
import { NewsletterSubscription } from "@/components/NewsletterSubscription";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { RepresentativeCTA } from "@/components/ui/RepresentativeCTA";

interface PostDetailViewProps {
  post: TransformedPost;
  relatedPosts: TransformedPost[];
}

export function PostDetailView({ post, relatedPosts }: PostDetailViewProps) {
  const [likes, setLikes] = useState(post.likes);
  const [hasLiked, setHasLiked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activePdfUrl, setActivePdfUrl] = useState<string | null>(null);
  const [activePdfTitle, setActivePdfTitle] = useState<string>("");

  const fullscreenReaderUrl = `/insights/${post.category.slug || "blogs"}/${post.slug}/reader`;

  const handleOpenPdf = (url: string, title?: string) => {
    setActivePdfUrl(url);
    setActivePdfTitle(title || post.title);
  };

  const handleLike = async () => {
    if (hasLiked) return;
    try {
      setHasLiked(true);
      setLikes((prev) => prev + 1);
      await insightsApi.registerLike(post.id);
    } catch {
      // Keep optimistic like
    }
  };

  const handleShare = async () => {
    if (typeof window === "undefined") return;
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url,
        });
        return;
      } catch {
        // fall back to clipboard
      }
    }
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <article className="min-h-screen bg-black text-white selection:bg-rose-500 selection:text-white pb-24">
      {/* Top Breadcrumb Header */}
      <section className="pt-8 pb-4 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <Breadcrumbs
          className="mb-6"
          currentPath={`/insights/${post.category.slug || "blogs"}/${post.slug}`}
          items={[
            { name: "Insights", href: "/insights" },
            { name: post.category.name, href: `/insights/${post.category.slug}` },
            { name: post.title },
          ]}
        />

        {/* Category & Date Meta */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-rose-500/15 text-rose-400 border border-rose-500/30 font-semibold">
              {post.category.name}
            </span>
            <span className="flex items-center gap-1.5 text-xs font-mono text-zinc-400">
              <Calendar className="w-3.5 h-3.5 text-rose-500" />
              {post.date}
            </span>
            <span className="flex items-center gap-1.5 text-xs font-mono text-zinc-400">
              <Clock className="w-3.5 h-3.5 text-zinc-500" />
              {post.readTime} min read
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-light text-white leading-tight tracking-wide">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed border-l-2 border-rose-500/60 pl-4 py-1 italic">
              <RichText text={post.excerpt} />
            </p>
          )}

          {/* Author and Engagement bar */}
          <div className="pt-4 pb-6 border-b border-white/[0.08] flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400 font-bold text-sm">
                {post.author.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <p className="text-sm font-medium text-white">{post.author}</p>
                <p className="text-xs text-zinc-400 font-mono">Devopstrio Managed Services</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleLike}
                disabled={hasLiked}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono border transition-all cursor-pointer ${
                  hasLiked
                    ? "bg-rose-500/20 border-rose-500/50 text-rose-400 cursor-default"
                    : "bg-zinc-900 border-white/[0.1] text-zinc-300 hover:text-white hover:border-rose-500/40"
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${hasLiked ? "fill-rose-500 text-rose-500" : ""}`} />
                <span>{likes}</span>
              </button>

              <button
                onClick={handleShare}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono bg-zinc-900 border border-white/[0.1] text-zinc-300 hover:text-white hover:border-white/30 transition-all cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Share</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Cover Image */}
      {post.image && (
        <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto my-8">
          <div className="relative aspect-[21/9] w-full rounded-3xl overflow-hidden bg-zinc-900 border border-white/[0.08] shadow-2xl">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1024px"
              className="object-cover"
              unoptimized={post.image.includes("/api/images/")}
            />
          </div>
        </section>
      )}

      {/* Content Body */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8 text-zinc-300 leading-relaxed font-normal">
        {post.rawBlocks && post.rawBlocks.length > 0 ? (
          <div className="space-y-6">
            {post.rawBlocks.map((block, idx) => {
              switch (block.type) {
                case "heading":
                  return (
                    <h2
                      key={idx}
                      className="text-2xl sm:text-3xl font-light text-white tracking-wide pt-6 pb-2 border-b border-white/[0.08]"
                    >
                      <RichText text={block.data.value} />
                    </h2>
                  );
                case "subheading":
                  return (
                    <h3
                      key={idx}
                      className="text-xl sm:text-2xl font-light text-rose-400 tracking-wide pt-4"
                    >
                      <RichText text={block.data.value} />
                    </h3>
                  );
                case "quote":
                  return (
                    <blockquote
                      key={idx}
                      className="p-6 rounded-2xl bg-zinc-950/80 border-l-4 border-rose-500 border-y border-r border-white/[0.06] text-zinc-200 text-lg italic leading-relaxed my-6"
                    >
                      &ldquo;<RichText text={block.data.value} />&rdquo;
                      {block.data.author && (
                        <footer className="mt-2 text-sm not-italic text-zinc-400 font-mono">
                          — {block.data.author}
                        </footer>
                      )}
                    </blockquote>
                  );
                case "pull-quote":
                  return (
                    <aside
                      key={idx}
                      className="my-8 py-6 px-6 border-y border-rose-500/30 text-center text-xl sm:text-2xl font-light text-white italic leading-relaxed"
                    >
                      &ldquo;<RichText text={block.data.value} />&rdquo;
                    </aside>
                  );
                case "callout": {
                  const tone = (block.data.tone || block.data.variant || "info").toLowerCase();
                  const toneStyles =
                    tone === "warning"
                      ? "bg-amber-500/10 border-amber-500/30 text-amber-100"
                      : tone === "tip" || tone === "success"
                        ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-100"
                        : "bg-zinc-900/90 border-rose-500/30 text-zinc-200";
                  return (
                    <div
                      key={idx}
                      className={`my-6 p-5 rounded-2xl border ${toneStyles} text-base leading-relaxed`}
                    >
                      <RichText text={block.data.value} />
                    </div>
                  );
                }
                case "code":
                  return (
                    <pre
                      key={idx}
                      className="my-6 p-5 rounded-2xl bg-zinc-950 border border-white/[0.08] overflow-x-auto text-sm font-mono text-zinc-200 leading-relaxed"
                    >
                      <code>{block.data.value}</code>
                    </pre>
                  );
                case "cta": {
                  const safeCta = parseSafeUrl(block.data.url || "");
                  const label = block.data.value || block.data.label || "Learn More";
                  if (!safeCta) return null;
                  return (
                    <div key={idx} className="my-6">
                      {safeCta.isInternalRoute ? (
                        <Link
                          href={safeCta.href}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-sm font-medium transition-colors"
                        >
                          {label}
                        </Link>
                      ) : (
                        <a
                          href={safeCta.href}
                          target={safeCta.isSameSite ? undefined : "_blank"}
                          rel={safeCta.isSameSite ? undefined : "noopener noreferrer"}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-sm font-medium transition-colors"
                        >
                          {label}
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  );
                }
                case "divider":
                  return <hr key={idx} className="my-8 border-white/[0.08]" />;
                case "bullet-list":
                case "list":
                  return (
                    <ul key={idx} className="space-y-2.5 my-4 pl-4 list-disc marker:text-rose-500">
                      {block.data.items?.map((item, itemIdx) => (
                        <li key={itemIdx} className="text-zinc-300 leading-relaxed text-base">
                          <RichText text={item} />
                        </li>
                      ))}
                    </ul>
                  );
                case "numbered-list":
                  return (
                    <ol
                      key={idx}
                      className="space-y-2.5 my-4 pl-4 list-decimal marker:text-rose-500 marker:font-mono"
                    >
                      {block.data.items?.map((item, itemIdx) => (
                        <li key={itemIdx} className="text-zinc-300 leading-relaxed text-base">
                          <RichText text={item} />
                        </li>
                      ))}
                    </ol>
                  );
                case "video":
                case "embed": {
                  const rawUrl = (block.data.url || block.data.value || "").trim();
                  if (!rawUrl) return null;
                  const ytMatch = rawUrl.match(
                    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{6,})/
                  );
                  const vimeoMatch = rawUrl.match(/vimeo\.com\/(\d+)/);
                  const embedSrc = ytMatch
                    ? `https://www.youtube.com/embed/${ytMatch[1]}`
                    : vimeoMatch
                      ? `https://player.vimeo.com/video/${vimeoMatch[1]}`
                      : null;
                  if (embedSrc) {
                    return (
                      <div key={idx} className="my-8 aspect-video rounded-2xl overflow-hidden bg-zinc-900 border border-white/[0.08]">
                        <iframe
                          src={embedSrc}
                          title="Embedded Video"
                          className="w-full h-full border-0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    );
                  }
                  return (
                    <p key={idx} className="text-zinc-300 text-base sm:text-lg leading-relaxed">
                      <RichText text={`[Watch media](${rawUrl})`} />
                    </p>
                  );
                }
                case "image":
                  const imgUrl = block.data.file_id
                    ? insightsApi.getImageUrl(block.data.file_id)
                    : block.data.url;
                  return (
                    <figure key={idx} className="my-8 space-y-2">
                      <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-zinc-900 border border-white/[0.08]">
                        <Image
                          src={imgUrl || ""}
                          alt={block.data.alt || "Article diagram"}
                          fill
                          sizes="(max-width: 1024px) 100vw, 800px"
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                      {block.data.alt && (
                        <figcaption className="text-center text-xs font-mono text-zinc-500">
                          {block.data.alt}
                        </figcaption>
                      )}
                    </figure>
                  );
                case "document":
                  // One card per real attachment; skip blocks without a file rather than
                  // pointing readers at an unrelated placeholder PDF.
                  const docUrl = insightsApi.getDocumentUrl(block.data.file_id, block.data.url);
                  if (!docUrl) return null;
                  const docName = block.data.title || `${post.title} (PDF)`;
                  return (
                    // Frosted glass card, no border lines; actions always stay on one row.
                    <div
                      key={idx}
                      className="my-8 p-5 sm:p-6 rounded-3xl backdrop-blur-2xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.10),0_24px_48px_-24px_rgba(0,0,0,0.9)] bg-[radial-gradient(130%_90%_at_0%_0%,rgba(244,63,94,0.14)_0%,rgba(255,255,255,0.04)_45%,rgba(255,255,255,0.015)_100%)] flex flex-col md:flex-row md:items-center justify-between gap-5"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-12 h-12 rounded-2xl bg-rose-500/15 flex items-center justify-center text-rose-400 shrink-0 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]">
                          <FileText className="w-6 h-6" />
                        </div>
                        <div className="min-w-0 space-y-1">
                          <p className="text-base sm:text-lg font-medium text-white leading-snug line-clamp-2 break-words">
                            {docName}
                          </p>
                          <p className="text-sm text-zinc-400">PDF document</p>
                        </div>
                      </div>

                      <div className="flex flex-nowrap items-center gap-2.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleOpenPdf(docUrl, docName)}
                          className="flex-1 md:flex-initial whitespace-nowrap px-5 py-3 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors shadow-[0_8px_24px_-8px_rgba(225,29,72,0.6)] cursor-pointer"
                        >
                          <BookOpen className="w-4 h-4" />
                          <span>Open Reader</span>
                        </button>

                        {/* Icon-only actions: names live in aria-label (screen readers) and title (hover tooltip) */}
                        <Link
                          href={fullscreenReaderUrl}
                          aria-label="Open in fullscreen reader"
                          title="Fullscreen"
                          className="shrink-0 w-11 h-11 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-zinc-200 hover:text-white flex items-center justify-center transition-colors shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]"
                        >
                          <Maximize2 className="w-4 h-4" />
                        </Link>

                        <a
                          href={docUrl}
                          download
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Download PDF"
                          title="Download"
                          className="shrink-0 w-11 h-11 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-zinc-200 hover:text-white flex items-center justify-center transition-colors shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]"
                        >
                          <Download className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  );
                case "text":
                case "paragraph":
                default:
                  if (!block.data?.value) return null;
                  return (
                    <p key={idx} className="text-base sm:text-lg text-zinc-300 leading-relaxed">
                      <RichText text={block.data.value} />
                    </p>
                  );
              }
            })}
          </div>
        ) : (
          <div className="prose prose-invert max-w-none space-y-6">
            {post.content.split(/\n{2,}/).map((para, i) => (
              <p key={i} className="text-zinc-300 text-base sm:text-lg leading-relaxed">
                <RichText text={para.trim()} />
              </p>
            ))}
          </div>
        )}

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="pt-8 border-t border-white/[0.08] flex items-center gap-2 flex-wrap">
            <span className="text-xs font-mono uppercase tracking-wider text-zinc-500 mr-2">
              Tags:
            </span>
            {post.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg text-xs font-mono bg-zinc-900 border border-white/[0.08] text-zinc-400"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Back Link and Author Footer Card */}
        <div className="p-8 rounded-3xl bg-zinc-950/80 border border-white/[0.08] my-12 flex flex-col sm:flex-row items-center gap-6">
          <div className="w-16 h-16 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-500 text-2xl font-bold shrink-0">
            {post.author.slice(0, 2).toUpperCase()}
          </div>
          <div className="space-y-2 text-center sm:text-left flex-1">
            <h4 className="text-lg font-light text-white tracking-wide">
              Written by <span className="font-normal text-rose-400">{post.author}</span>
            </h4>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Devopstrio Managed Services Practice. Continuous Senior-Level Technology Stewardship, 24/7/365 follow-the-sun cloud infrastructure management, SRE governance, and cybersecurity operations.
            </p>
          </div>
        </div>

        {/* Navigation Return Button */}
        <div className="pt-4 flex justify-center">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-mono uppercase tracking-wider border border-white/[0.1] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to All Insights</span>
          </Link>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mt-16">
        <NewsletterSubscription />
      </section>

      {/* Related Posts */}
      {relatedPosts && relatedPosts.length > 0 && (
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mt-20 pt-16 border-t border-white/[0.08] space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl sm:text-3xl font-light text-white tracking-wide">
              Related <span className="font-normal text-rose-500">Publications</span>
            </h3>
            <Link
              href={`/insights/${post.category.slug}`}
              className="text-xs sm:text-sm font-mono text-rose-400 hover:text-rose-300 transition-colors"
            >
              View More in {post.category.name} &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {relatedPosts.slice(0, 3).map((rel) => (
              <InsightsCard key={rel.id} post={rel} />
            ))}
          </div>
        </section>
      )}
            {/* Representative CTA */}
      <div className="mt-16">
        <RepresentativeCTA
          title="Turn These Engineering Insights"
          highlightText="Into Operational Reality."
          description="Collaborate with Devopstrio principal architects to implement resilient infrastructure patterns, automated deployments, and 24/7 managed support."
          primaryButtonText="Book Architecture Review"
          primaryButtonLink="/request-consultation"
          secondaryButtonText="Request Scope Assessment"
          secondaryButtonLink="/request-it-assessment"
        />
      </div>

      {/* Interactive Document Reader Modal */}
      {activePdfUrl && (
        <PdfReaderModal
          isOpen={Boolean(activePdfUrl)}
          onClose={() => setActivePdfUrl(null)}
          pdfUrl={activePdfUrl}
          title={activePdfTitle}
          fullscreenUrl={fullscreenReaderUrl}
        />
      )}
    </article>
  );
}
