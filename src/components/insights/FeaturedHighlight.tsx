import React from "react";
import Link from "next/link";
import Image from "next/image";
import { TransformedPost } from "@/lib/insightsApi";

interface FeaturedHighlightProps {
  post: TransformedPost;
  /** Load the cover image eagerly (only the first visible slide should). */
  priority?: boolean;
  /** Hidden slides in a carousel: removed from tab order and screen readers. */
  inactive?: boolean;
}

// Progressive blur: stacked backdrop-blur layers, each masked to a lower band,
// so the image softens gradually towards the bottom where the text sits.
const BLUR_LAYERS = [
  { blur: "backdrop-blur-[2px]", mask: "[mask-image:linear-gradient(to_bottom,transparent_40%,black_60%)]" },
  { blur: "backdrop-blur-[6px]", mask: "[mask-image:linear-gradient(to_bottom,transparent_55%,black_75%)]" },
  { blur: "backdrop-blur-[14px]", mask: "[mask-image:linear-gradient(to_bottom,transparent_68%,black_88%)]" },
  { blur: "backdrop-blur-[24px]", mask: "[mask-image:linear-gradient(to_bottom,transparent_80%,black_100%)]" },
];

export function FeaturedHighlight({ post, priority = true, inactive = false }: FeaturedHighlightProps) {
  const postUrl = `/insights/${post.category.slug || "blogs"}/${post.slug}`;

  return (
    <Link
      href={postUrl}
      tabIndex={inactive ? -1 : undefined}
      aria-hidden={inactive || undefined}
      className="group relative block w-full overflow-hidden rounded-[28px] sm:rounded-[36px] bg-zinc-900 aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/7] focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
    >
      {/* Full-bleed cover image */}
      {post.image ? (
        <Image
          src={post.image}
          alt=""
          fill
          sizes="(max-width: 1280px) 100vw, 1280px"
          priority={priority}
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
          unoptimized={post.image.includes("/api/images/")}
        />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_70%_20%,rgba(225,29,72,0.35),transparent_60%),linear-gradient(to_bottom,#18181b,#09090b)]" />
      )}

      {/* Top shade keeps the corner labels readable */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/55 to-transparent" />

      {/* Progressive blur + dark wash behind the text */}
      {BLUR_LAYERS.map((layer) => (
        <div key={layer.blur} aria-hidden="true" className={`absolute inset-0 ${layer.blur} ${layer.mask}`} />
      ))}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 via-45% to-black/85"
      />

      {/* Top corners: category + date */}
      <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-6 sm:p-8">
        <span className="text-base sm:text-lg font-semibold tracking-wide text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.6)]">
          {post.category.name}
        </span>
        <span className="text-sm sm:text-base text-white/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.6)]">{post.date}</span>
      </div>

      {/* Bottom: title, excerpt, CTA */}
      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 sm:gap-8">
        <div className="max-w-3xl space-y-2 sm:space-y-3">
          <h3 className="text-2xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight leading-[1.1] line-clamp-3">
            {post.title}
          </h3>
          <p className="text-base sm:text-lg lg:text-xl text-white/85 leading-snug line-clamp-2">{post.excerpt}</p>
        </div>

        <span className="shrink-0 self-start sm:self-auto inline-flex items-center px-6 py-3 rounded-full bg-white/15 backdrop-blur-xl text-[15px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition-colors group-hover:bg-white/25">
          Read article
        </span>
      </div>
    </Link>
  );
}
