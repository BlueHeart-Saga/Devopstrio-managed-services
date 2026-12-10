"use client";

import React from "react";

import { ClaimClassification } from "@/types";

export interface BenefitItem {
  metric: string;
  label: string;
  description: React.ReactNode;
  classification?: ClaimClassification;
}

export interface ServiceBenefitsProps {
  heading?: string;
  subheading?: string;
  benefits: BenefitItem[];
}

export const ServiceBenefits: React.FC<ServiceBenefitsProps> = ({
  heading = "Measurable Business Outcomes & Operational Value",
  subheading = "Proven results delivered to our enterprise clients through proactive stewardship, strict SLAs, and senior-led technical operations.",
  benefits,
}) => {
  return (
    <section className="pt-8 sm:pt-10 pb-12 sm:pb-16 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">
            {heading}
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            {subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl glass-card glass-card-hover flex flex-col justify-between text-center space-y-4 group"
            >
              <div>
                <p
                  className={`${
                    benefit.metric.length > 7
                      ? "text-2xl sm:text-3xl lg:text-3xl xl:text-4xl"
                      : "text-3xl sm:text-4xl lg:text-5xl"
                  } font-light text-rose-500 tracking-tight leading-none mb-3 break-words`}
                >
                  {benefit.metric}
                  {/* Typical client results are marked; see the footnote under the cards */}
                  {benefit.classification === "representative" && (
                    <sup className="ml-0.5 text-lg text-rose-300/80 align-super" aria-label="typical result, see note below">
                      *
                    </sup>
                  )}
                </p>
                <h3 className="text-lg sm:text-xl font-normal text-white tracking-wide mb-2">
                  {benefit.label}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed pt-2 border-t border-white/[0.06]">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {benefits.some((b) => b.classification === "representative") && (
          <p className="text-center text-sm text-zinc-500 -mt-8">
            * Typical results from client engagements. Your results depend on your starting environment.
          </p>
        )}
      </div>
    </section>
  );
};

export default ServiceBenefits;
