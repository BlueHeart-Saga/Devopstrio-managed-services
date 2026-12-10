import React from "react";
import type { HubCategory } from "@/data/managedServicesHub";
import { CardCta, GLASS_CARD, HubSectionHeading } from "./HubSectionHeading";

export function ServiceCategoryTiles({ categories }: { categories: HubCategory[] }) {
  return (
    <section aria-labelledby="service-categories-heading" className="scroll-mt-28">
      <HubSectionHeading
        id="service-categories-heading"
        title="Explore Service Categories"
        subtitle="Everything from day-to-day IT support to cloud, security and platform engineering. Pick a category to see its services."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {categories.map((cat) => (
          <div key={cat.id} className={`group relative p-7 sm:p-8 flex flex-col ${GLASS_CARD}`}>
            <a
              href={`#directory-${cat.id}`}
              aria-label={`${cat.name} — View services`}
              className="absolute inset-0 z-0 rounded-[inherit]"
            />
            <h3 className="relative z-10 pointer-events-none text-xl sm:text-2xl font-light text-white tracking-wide mb-3 group-hover:text-rose-400 transition-colors">
              {cat.name}
            </h3>
            <p className="relative z-10 text-base text-zinc-300/90 leading-relaxed mb-6">{cat.description}</p>

            <ul className="relative z-10 pointer-events-none text-[15px] text-zinc-400 space-y-2 mb-8">
              {cat.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-rose-500/70 shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <CardCta label="View services" className="relative z-10 pointer-events-none" />
          </div>
        ))}
      </div>
    </section>
  );
}
