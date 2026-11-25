import React from "react";
import Link from "next/link";
import Image from "next/image";
import { BookOpen, Clock } from "lucide-react";
import { TransformedPost } from "@/lib/insightsApi";

/** Horizontal article card for the list view: image left, details right. */
export function InsightsListCard({ post }: { post: TransformedPost }) {
  const postUrl = `/insights/${post.category.slug || "blogs"}/${post.slug}`;

  return (
    <article className="group relative flex flex-col sm:flex-row gap-5 sm:gap-6 p-3 sm:p-4 rounded-2xl bg-zinc-950/80 border border-white/[0.08] hover:border-rose-500/40 hover:bg-zinc-900/50 transition-colors">
      {/* Cover image */}
      <Link
        href={postUrl}
        tabIndex={-1}
        aria-hidden="true"
        className="relative shrink-0 w-full sm:w-64 lg:w-72 aspect-[16/10] sm:aspect-[4/3] rounded-xl overflow-hidden bg-zinc-900"
      >
        {post.image ? (
          <Image
            src={post.image}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, 288px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            unoptimized={post.image.includes("/api/images/")}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-950 to-rose-950/30 flex items-center justify-center">
            <BookOpen className="w-10 h-10 text-rose-500/40" />
          </div>
        )}
      </Link>

      {/* Details */}
      <div className="flex flex-col flex-1 min-w-0 py-1 sm:py-2 sm:pr-2">
        <div className="flex items-center justify-between gap-4 text-sm text-zinc-400">
          <span>{post.date}</span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-rose-400" />
            {post.readTime} min
          </span>
        </div>

        <h3 className="mt-2 text-lg sm:text-xl font-medium text-white leading-snug line-clamp-2">
          <Link href={postUrl} className="hover:text-rose-400 transition-colors after:absolute after:inset-0 after:content-['']">
            {post.title}
          </Link>
        </h3>

        <p className="mt-2 inline-flex items-center gap-2 text-sm text-zinc-300">
          <span className="w-5 h-5 rounded-full bg-rose-500/20 text-rose-300 text-[11px] font-semibold flex items-center justify-center">
            {post.author.charAt(0).toUpperCase()}
          </span>
          {post.author}
        </p>

        <p className="mt-3 text-[15px] text-zinc-400 leading-relaxed line-clamp-3">{post.excerpt}</p>

        <div className="mt-auto pt-4">
          <span className="block w-full h-px mb-3 bg-gradient-to-r from-white/15 via-white/[0.06] to-transparent" />
          <span className="text-sm font-semibold uppercase tracking-wider text-rose-400 group-hover:text-rose-300 transition-colors">
            Read article <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </span>
        </div>
      </div>
    </article>
  );
}
