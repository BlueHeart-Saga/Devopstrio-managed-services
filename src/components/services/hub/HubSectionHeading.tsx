import React from "react";

interface HubSectionHeadingProps {
  title: string;
  subtitle: string;
  id?: string;
}

export function HubSectionHeading({ title, subtitle, id }: HubSectionHeadingProps) {
  return (
    <div className="mb-10 sm:mb-14 text-center max-w-3xl mx-auto space-y-4">
      <h2 id={id} className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight">
        {title}
      </h2>
      <p className="text-base sm:text-lg text-zinc-400 font-light leading-relaxed">{subtitle}</p>
    </div>
  );
}

/**
 * Frosted-glass card surface shared by the hub sections.
 * Soft top-lit sheen + top highlight edge; no border lines and no hover shadow.
 * Hover only brightens the glass slightly.
 */
export const GLASS_CARD =
  "rounded-3xl backdrop-blur-2xl transition-colors duration-300 " +
  "bg-[radial-gradient(130%_80%_at_50%_0%,rgba(255,255,255,0.09)_0%,rgba(255,255,255,0.03)_55%,rgba(255,255,255,0.015)_100%)] " +
  "hover:bg-[radial-gradient(130%_80%_at_50%_0%,rgba(255,255,255,0.13)_0%,rgba(255,255,255,0.05)_55%,rgba(255,255,255,0.025)_100%)] " +
  "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.10)]";

/** Card call-to-action pinned to the bottom, with a short divider above it. */
export function CardCta({
  label,
  className = "",
  centered = false,
}: {
  label: string;
  className?: string;
  /** Fade the divider out at both ends (for centred cards). */
  centered?: boolean;
}) {
  return (
    <span className={`mt-auto block pt-2 ${className}`}>
      <span
        aria-hidden="true"
        className={`block w-full h-px mb-4 bg-gradient-to-r ${
          centered ? "from-transparent via-white/20 to-transparent" : "from-white/20 via-white/10 to-transparent"
        }`}
      />
      <span className="text-[15px] font-medium text-rose-400 group-hover:text-rose-300 transition-colors">
        {label} <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
      </span>
    </span>
  );
}
