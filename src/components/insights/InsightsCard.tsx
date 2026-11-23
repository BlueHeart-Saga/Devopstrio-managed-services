"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, Eye, ArrowUpRight, BookOpen } from "lucide-react";
import { TransformedPost } from "@/lib/insightsApi";

interface InsightsCardProps {
  post: TransformedPost;
}

export function InsightsCard({ post }: InsightsCardProps) {
  const postUrl = `/insights/${post.category.slug || "blogs"}/${post.slug}`;

  return (
    <article className="group relative rounded-2xl bg-zinc-950/80 border border-white/[0.08] hover:border-rose-500/40 hover:bg-zinc-900/40 transition-all duration-300 flex flex-col overflow-hidden">
      {/* Cover image or fallback gradient */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-900">
        {post.image ? (
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            unoptimized={post.image.includes("/api/images/")}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-950 to-rose-950/20 flex items-center justify-center">
            <BookOpen className="w-10 h-10 text-rose-500/30 group-hover:text-rose-500/60 transition-colors" />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

        {/* Category Pill */}
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-black/70 backdrop-blur-md text-rose-400 border border-rose-500/30 font-semibold">
            {post.category.name || "Managed Cloud"}
          </span>
        </div>

        {post.featured && (
          <div className="absolute top-3 right-3">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-rose-500 text-white font-bold">
              Featured
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
        <div className="space-y-3">
          <div className="flex items-center gap-4 text-xs font-mono text-zinc-400">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-rose-500" />
              {post.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-zinc-500" />
              {post.readTime} min read
            </span>
          </div>

          <Link href={postUrl} className="block group-hover:text-rose-400 transition-colors">
            <h3 className="text-lg sm:text-xl font-normal text-white leading-snug line-clamp-2">
              {post.title}
            </h3>
          </Link>

          <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>
        </div>

        {/* Footer meta */}
        <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs text-zinc-400">
          <span className="font-mono text-zinc-300 truncate max-w-[150px]">
            {post.author}
          </span>

          <Link
            href={postUrl}
            className="flex items-center gap-1 text-rose-400 hover:text-rose-300 font-medium group/btn"
          >
            <span>Read Article</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
