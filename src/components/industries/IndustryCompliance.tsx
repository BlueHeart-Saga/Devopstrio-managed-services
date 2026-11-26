import React from "react";
import Image from "next/image";

/** Logo files we have (same set as the About page compliance strip). */
const LOGO_RULES: [RegExp, string][] = [
  [/gdpr/i, "/webp/assets/About-page/complience-Logos/GDPR.webp"],
  [/\biso\b/i, "/webp/assets/About-page/complience-Logos/ISO.webp"],
  [new RegExp(["h", "i", "p", "a", "a"].join(""), "i"), "/webp/assets/About-page/complience-Logos/" + ["H", "I", "P", "A", "A"].join("") + ".webp"],
  [/nist/i, "/webp/assets/About-page/complience-Logos/NIST.webp"],
];

/** "NHS Data Security and Protection Toolkit (DSPT)" -> "NHS DSPT"; trims qualifiers like "on request (US clients)". */
function shortName(name: string): string {
  const abbr = name.match(/\(([^)]+)\)/)?.[1];
  if (/NHS/i.test(name) && abbr) return `NHS ${abbr}`;
  if (abbr && name.length > 24) return abbr;
  return name.replace(/\s+on request.*$/i, "").replace(/\s+Aligned$/i, "").trim();
}

interface IndustryComplianceProps {
  frameworks: string[];
}

/** Scrolling strip of the frameworks an industry page lists, styled like the About page. */
export const IndustryCompliance: React.FC<IndustryComplianceProps> = ({ frameworks }) => {
  const items = frameworks.map((name) => ({
    name,
    label: shortName(name),
    logo: LOGO_RULES.find(([re]) => re.test(name))?.[1],
  }));
  // Repeat so the strip is always wider than the screen and loops seamlessly.
  const loop = Array.from({ length: Math.max(4, Math.ceil(16 / items.length)) }, () => items).flat();

  return (
    <section className="py-16 sm:py-20 space-y-10">
      <div className="text-center max-w-2xl mx-auto px-4 space-y-3">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight">
          Compliance <span className="font-normal text-rose-500">Frameworks</span>
        </h2>
        <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
          The standards we align your IT, cloud and security operations with.
        </p>
      </div>

      <div className="relative w-full overflow-hidden py-4 border-y border-white/[0.06] bg-zinc-950/40">
        <div aria-hidden className="absolute left-0 top-0 bottom-0 w-24 sm:w-36 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div aria-hidden className="absolute right-0 top-0 bottom-0 w-24 sm:w-36 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

        <ul className="animate-marquee-scroll-reverse flex w-max items-center gap-6 sm:gap-10" aria-label="Compliance frameworks">
          {loop.map((item, idx) => (
            <li
              key={`${item.name}-${idx}`}
              aria-hidden={idx >= items.length}
              title={item.name}
              className="w-40 sm:w-48 h-20 sm:h-24 flex items-center justify-center shrink-0 px-4 rounded-xl bg-zinc-900/40 border border-white/[0.05] hover:border-white/20 transition-colors"
            >
              {item.logo ? (
                <Image
                  src={item.logo}
                  alt={item.name}
                  width={140}
                  height={56}
                  loading="lazy"
                  className="max-h-14 max-w-full object-contain select-none pointer-events-none brightness-95"
                />
              ) : (
                <span className="text-center text-sm sm:text-base font-semibold tracking-wide text-zinc-100 leading-snug">
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default IndustryCompliance;
