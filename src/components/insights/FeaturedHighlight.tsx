"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Sparkles, Calendar, Clock, ArrowRight, BookOpen } from "lucide-react";
import { TransformedPost } from "@/lib/insightsApi";

interface FeaturedHighlightProps {
  post: TransformedPost;
}

export function FeaturedHighlight({ post }: FeaturedHighlightProps) {
  const postUrl = `/insights/${post.category.slug || "blogs"}/${post.slug}`;

  return (
    <div className="relative rounded-3xl bg-zinc-950 border border-white/[0.1] hover:border-rose-500/40 transition-all overflow-hidden group">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-600/[0.08] rounded-full blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 lg:p-12">
        {/* Left Column: Post Details */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-rose-500/15 text-rose-400 border border-rose-500/30 font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Featured Deep-Dive
            </span>
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/[0.05] text-zinc-300 border border-white/[0.08]">
              {post.category.name}
            </span>
          </div>

          <Link href={postUrl} className="block group-hover:text-rose-400 transition-colors">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light text-white leading-tight tracking-wide">
              {post.title}
            </h2>
          </Link>

          <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed line-clamp-4">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm font-mono text-zinc-400 pt-2">
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-rose-500" />
              {post.date}
            </span>
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-zinc-500" />
              {post.readTime} min read
            </span>
            <span className="text-zinc-500">
              By <strong className="text-zinc-300 font-medium">{post.author}</strong>
            </span>
          </div>

          <div className="pt-2">
            <Link
              href={postUrl}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-semibold shadow-[0_0_20px_rgba(225,29,72,0.35)] transition-all group/btn"
            >
              <span>Read Full Publication</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Right Column: Hero Cover Image */}
        <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-square w-full rounded-2xl overflow-hidden bg-zinc-900 border border-white/[0.08]">
          {post.image ? (
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              priority
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              unoptimized={post.image.includes("/api/images/")}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-950 to-rose-950/30 flex items-center justify-center">
              <BookOpen className="w-16 h-16 text-rose-500/40" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
