import React from "react";
import Image from "next/image";
import { buildTechStackTiles } from "@/lib/techStackTiles";

export interface TechGroup {
  groupName: string;
  technologies: string[];
}

export interface ServiceTechStackProps {
  heading?: string;
  subheading?: string;
  techGroups: TechGroup[];
}

/**
 * Brand-logo grid in the homepage TrustBar style: 12 vendor logos (4×3 on desktop) on a
 * checkerboard of glass cells. The page's own vendors come first, then the most related
 * vendors from the rest of the site's service data fill the grid (see techStackTiles).
 * Server component: the full service data never ships to the browser.
 */
export const ServiceTechStack: React.FC<ServiceTechStackProps> = ({
  heading = "Integrated Technology & Software Ecosystem",
  subheading = "We leverage industry-standard platforms with zero proprietary lock-in, ensuring you retain 100% root sovereignty over all accounts.",
  techGroups,
}) => {
  const allTech = Array.from(new Set(techGroups.flatMap((g) => g.technologies)));
  const tiles = buildTechStackTiles(allTech);
  if (tiles.length === 0) return null;

  return (
    <section className="pt-8 sm:pt-10 pb-12 sm:pb-16 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">{heading}</h2>
          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">{subheading}</p>
        </div>

        <div className="max-w-6xl mx-auto border-t border-l border-white/[0.12] rounded-2xl overflow-hidden shadow-2xl backdrop-blur-xl bg-black/50">
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" aria-label="Technology partners and platforms">
            {tiles.map((tile, idx) => {
              // Checkerboard per breakpoint, matching the homepage TrustBar.
              const light4 = (Math.floor(idx / 4) + (idx % 4)) % 2 === 0;
              const light3 = idx % 2 === 0;
              const light2 = (Math.floor(idx / 2) + (idx % 2)) % 2 === 0;
              const label = tile.products.length > 0 ? `${tile.name}: ${tile.products.join(", ")}` : tile.name;
              return (
                <li
                  key={tile.key}
                  title={label}
                  className={`group h-28 sm:h-32 md:h-36 lg:h-40 flex items-center justify-center p-4 sm:p-6 lg:p-8 border-r border-b border-white/[0.08] transition-colors duration-300 ${
                    light4 ? "lg:bg-white/[0.055] lg:hover:bg-white/[0.09]" : "lg:bg-white/[0.018] lg:hover:bg-white/[0.06]"
                  } ${
                    light3
                      ? "sm:max-lg:bg-white/[0.055] sm:max-lg:hover:bg-white/[0.09]"
                      : "sm:max-lg:bg-white/[0.018] sm:max-lg:hover:bg-white/[0.06]"
                  } ${
                    light2
                      ? "max-sm:bg-white/[0.055] max-sm:hover:bg-white/[0.09]"
                      : "max-sm:bg-white/[0.018] max-sm:hover:bg-white/[0.06]"
                  }`}
                >
                  <div className="relative h-12 sm:h-14 md:h-16 w-full flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                    {tile.src.includes("/si-") ? (
                      // Simple Icons are symbol-only marks: pair them with the brand name so they
                      // read like the full wordmark logos on the homepage grid.
                      <span className="flex items-center gap-2.5 max-w-full">
                        <Image src={tile.src} alt="" width={32} height={32} unoptimized className="h-7 w-7 sm:h-8 sm:w-8 shrink-0" />
                        <span className="text-base sm:text-lg md:text-xl font-semibold tracking-tight text-zinc-100 truncate">
                          {tile.short ?? tile.name}
                        </span>
                      </span>
                    ) : (
                      <Image
                        src={tile.src}
                        alt={tile.name}
                        width={140}
                        height={50}
                        unoptimized
                        className="max-h-9 sm:max-h-11 md:max-h-12 w-auto max-w-[76%] object-contain brightness-95 group-hover:brightness-110 transition-[filter] duration-300"
                      />
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Full technology list (including tools without a logo) for screen readers and SEO */}
        <p className="sr-only">Technologies we work with: {allTech.join(", ")}.</p>
      </div>
    </section>
  );
};

export default ServiceTechStack;
