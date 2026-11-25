import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { HubCloudProvider } from "@/data/managedServicesHub";
import { CardCta, GLASS_CARD, HubSectionHeading } from "./HubSectionHeading";

export function CloudEcosystem({ providers }: { providers: HubCloudProvider[] }) {
  return (
    <section aria-labelledby="cloud-ecosystem-heading" className="scroll-mt-28">
      <HubSectionHeading
        id="cloud-ecosystem-heading"
        title="Cloud Provider Ecosystem"
        subtitle="Dedicated practices for Microsoft Azure, AWS and Google Cloud, plus hybrid and multi-cloud operations."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
        {providers.map((p) => (
          <Link
            key={p.slug}
            href={`/${p.slug}`}
            className={`group relative p-7 flex flex-col items-center text-center overflow-hidden ${GLASS_CARD}`}
          >
            {/* Soft brand-colour glow behind the logo */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 w-48 h-32 rounded-full blur-3xl opacity-20"
              style={{ backgroundColor: p.accentColor }}
            />

            {/* Real provider logos */}
            <div className="relative h-14 mt-2 mb-6 flex items-center justify-center gap-4">
              {p.logos.map((logo) => (
                <Image
                  key={logo.src}
                  src={logo.src}
                  alt={logo.alt}
                  width={p.logos.length > 1 ? 40 : 56}
                  height={p.logos.length > 1 ? 32 : 44}
                  className={`object-contain w-auto ${p.logos.length > 1 ? "h-7 max-w-[64px]" : "h-10 max-w-[88px]"}`}
                />
              ))}
            </div>

            <h3 className="relative text-xl font-light text-white tracking-wide mb-8 group-hover:text-rose-400 transition-colors">
              {p.name}
            </h3>

            <CardCta label="Explore" className="relative w-full" centered />
          </Link>
        ))}
      </div>
    </section>
  );
}
