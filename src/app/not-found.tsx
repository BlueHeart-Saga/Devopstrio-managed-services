import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found | Devopstrio",
  description: "The page you are looking for doesn't exist or has been moved.",
  robots: { index: false, follow: true },
};

const QUICK_LINKS = [
  { label: "Managed Services", href: "/managed-services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Industries", href: "/industries" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

/** Line-art of an unplugged cable: plug on the left, socket on the right, sparks between. */
function UnpluggedCable() {
  const line = "stroke-zinc-300";
  return (
    <svg
      viewBox="0 0 800 200"
      className="w-full h-auto overflow-visible"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="nf-fade-l" x1="0" x2="1">
          <stop offset="0" stopColor="#d4d4d8" stopOpacity="0" />
          <stop offset="0.35" stopColor="#d4d4d8" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="nf-fade-r" x1="1" x2="0">
          <stop offset="0" stopColor="#d4d4d8" stopOpacity="0" />
          <stop offset="0.35" stopColor="#d4d4d8" stopOpacity="1" />
        </linearGradient>
        <radialGradient id="nf-glow">
          <stop offset="0" stopColor="#f43f5e" stopOpacity="0.45" />
          <stop offset="1" stopColor="#f43f5e" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Glow behind the gap */}
      <circle cx="400" cy="100" r="70" fill="url(#nf-glow)" className="nf-glow" />

      {/* Left: cable + plug */}
      <g className="nf-plug-left">
        <path d="M0 128 C 120 128, 170 100, 262 100" stroke="url(#nf-fade-l)" strokeWidth="3" />
        <path d="M0 122 C 120 122, 170 94, 262 94" stroke="url(#nf-fade-l)" strokeWidth="1.5" opacity="0.5" />
        {/* strain relief */}
        <path d="M262 90 h14 a4 4 0 0 1 4 4 v12 a4 4 0 0 1 -4 4 h-14 z" className={line} strokeWidth="3" fill="#000" />
        {/* body */}
        <rect x="280" y="74" width="62" height="52" rx="8" className={line} strokeWidth="3" fill="#000" />
        <path d="M296 88 v24 M306 88 v24 M316 88 v24" className={line} strokeWidth="2.5" />
        <path d="M342 82 h8 a4 4 0 0 1 4 4 v28 a4 4 0 0 1 -4 4 h-8" className={line} strokeWidth="3" fill="#000" />
        {/* prongs */}
        <path d="M354 90 h20 M354 110 h20" className={line} strokeWidth="5" />
      </g>

      {/* Sparks */}
      <g className="nf-sparks stroke-rose-500" strokeWidth="3">
        <path d="M400 62 v-16" />
        <path d="M378 70 l-9 -12" />
        <path d="M422 70 l9 -12" />
        <path d="M400 138 v16" />
        <path d="M378 130 l-9 12" />
        <path d="M422 130 l9 12" />
      </g>

      {/* Right: socket + cable */}
      <g className="nf-plug-right">
        <path d="M800 72 C 680 72, 630 100, 538 100" stroke="url(#nf-fade-r)" strokeWidth="3" />
        <path d="M800 78 C 680 78, 630 106, 538 106" stroke="url(#nf-fade-r)" strokeWidth="1.5" opacity="0.5" />
        {/* strain relief */}
        <path d="M538 90 h-14 a4 4 0 0 0 -4 4 v12 a4 4 0 0 0 4 4 h14 z" className={line} strokeWidth="3" fill="#000" />
        {/* body */}
        <rect x="446" y="70" width="74" height="60" rx="10" className={line} strokeWidth="3" fill="#000" />
        <path d="M494 86 v28 M504 86 v28" className={line} strokeWidth="2.5" />
        {/* receptacle slots */}
        <rect x="456" y="85" width="22" height="10" rx="3" className={line} strokeWidth="2.5" />
        <rect x="456" y="105" width="22" height="10" rx="3" className={line} strokeWidth="2.5" />
      </g>
    </svg>
  );
}

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-black text-white min-h-[80vh] flex items-center">
      {/* Background: faint grid + vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at center, #000 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, #000 30%, transparent 75%)",
        }}
      />
      <div aria-hidden="true" className="absolute left-1/2 top-1/3 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-rose-600/10 blur-3xl" />

      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
        <div className="mx-auto max-w-3xl">
          <UnpluggedCable />
        </div>

        <p className="mt-6 sm:mt-8 font-mono text-[11px] sm:text-xs uppercase tracking-[0.3em] text-rose-500">
          Error 404 · Connection lost
        </p>

        <h1 className="mt-3 text-[5.5rem] leading-none sm:text-[8rem] md:text-[10rem] font-extralight tracking-tighter bg-gradient-to-b from-white via-white to-zinc-600 bg-clip-text text-transparent">
          404
        </h1>
        <div aria-hidden="true" className="mx-auto mt-2 h-px w-40 sm:w-56 bg-gradient-to-r from-transparent via-zinc-500 to-transparent" />

        <h2 className="mt-6 text-2xl sm:text-3xl md:text-4xl font-light tracking-tight">
          Oops! Page not found.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base md:text-lg font-light leading-relaxed text-zinc-400">
          Looks like this link came unplugged. The page you&apos;re looking for doesn&apos;t exist, has moved, or
          the address was mistyped. Our engineers keep everything else running 24/7.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-full border-2 border-white px-7 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-black"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            Go back home
          </Link>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-rose-600 px-7 py-3 text-sm font-semibold uppercase tracking-wider text-white shadow-[0_8px_30px_rgba(225,29,72,0.35)] transition-colors hover:bg-rose-500"
          >
            Talk to an engineer
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <nav aria-label="Popular pages" className="mt-12 sm:mt-14">
          <p className="text-[11px] uppercase tracking-[0.25em] text-zinc-500">Or try one of these</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-2 sm:gap-2.5">
            {QUICK_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-block rounded-full border border-white/10 bg-zinc-950/80 px-4 py-1.5 text-xs sm:text-sm font-light text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
