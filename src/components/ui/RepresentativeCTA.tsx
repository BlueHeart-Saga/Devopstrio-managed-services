"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export interface RepresentativeCTAProps {
  title?: React.ReactNode;
  highlightText?: string;
  description?: React.ReactNode;
  primaryBtnText?: string;
  primaryBtnHref?: string;
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryBtnText?: string;
  secondaryBtnHref?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  imageSrc?: string;
  imageAlt?: string;
  theme?: "rose" | "emerald";
  hideImageOnMobile?: boolean;
}

export function RepresentativeCTA({
  title = "Have Questions About Our",
  highlightText = "Terms Or Practices?",
  description = "Our dedicated trust, risk, and compliance department is here to help address any inquiries regarding data protection, security controls, or service definitions.",
  primaryBtnText,
  primaryBtnHref,
  primaryButtonText,
  primaryButtonLink,
  secondaryBtnText,
  secondaryBtnHref,
  secondaryButtonText,
  secondaryButtonLink,
  imageSrc = "/webp/assets/components/cta-img-001.webp",
  imageAlt = "Devopstrio Representative",
  theme = "rose",
  hideImageOnMobile = false,
}: RepresentativeCTAProps) {
  const isEmerald = theme === "emerald";
  const highlightColor = isEmerald
    ? "text-emerald-400 font-bold"
    : "text-rose-400 font-semibold";

  const resolvedPrimaryText = primaryBtnText || primaryButtonText || "CONTACT TRUST TEAM";
  const resolvedPrimaryHref = primaryBtnHref || primaryButtonLink || "/contact";
  const resolvedSecondaryText = secondaryBtnText || secondaryButtonText;
  const resolvedSecondaryHref = secondaryBtnHref || secondaryButtonLink || "/privacy-policy";

  return (
    <section className="w-full pt-14 sm:pt-20 pb-4 bg-black relative font-sans overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal>
          <div className="bg-[#080808] border border-zinc-800/80 rounded-3xl p-6 sm:p-10 lg:p-12 relative shadow-2xl flex flex-col lg:flex-row items-stretch justify-between gap-8 min-h-[300px]">
            {/* Left Content Column */}
            <div className="w-full lg:w-[58%] xl:w-[60%] z-20 flex flex-col justify-between items-start text-left relative py-2">
              <div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light tracking-tight text-white leading-[1.2] font-sans mb-4">
                  {title}{" "}
                  {highlightText && (
                    <span className={`${highlightColor} block sm:inline mt-1 sm:mt-0 font-medium`}>
                      {highlightText}
                    </span>
                  )}
                </h2>
                {description && (
                  <p className="text-sm sm:text-base text-zinc-400 font-light leading-relaxed max-w-xl">
                    {description}
                  </p>
                )}
              </div>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                {resolvedPrimaryText && (
                  <Link
                    href={resolvedPrimaryHref}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase bg-white text-black hover:bg-zinc-200 transition-all duration-300 shadow-md group"
                  >
                    <span>{resolvedPrimaryText}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                )}

                {resolvedSecondaryText && (
                  <Link
                    href={resolvedSecondaryHref}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase border border-zinc-700 hover:border-zinc-500 bg-transparent text-zinc-300 hover:text-white transition-all duration-300 group"
                  >
                    <span>{resolvedSecondaryText}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                )}
              </div>
            </div>

            {/* Right Representative Image */}
            <div
              className={`${
                hideImageOnMobile ? "hidden lg:flex" : "flex"
              } lg:absolute lg:bottom-0 lg:right-2 xl:right-6 w-full sm:w-[420px] lg:w-[540px] xl:w-[620px] justify-center lg:justify-end items-end pointer-events-none z-10 mt-6 lg:mt-0`}
            >
              <div className="relative w-full h-[260px] sm:h-[320px] lg:h-[390px] xl:h-[440px]">
                <Image
                  src={imageSrc}
                  alt={imageAlt}
                  fill
                  priority
                  className="object-contain object-bottom pointer-events-none drop-shadow-[0_25px_50px_rgba(0,0,0,0.95)]"
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 540px, 620px"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default RepresentativeCTA;
