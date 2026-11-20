"use client";

import React from "react";
import { Cpu } from "lucide-react";

export interface TechGroup {
  groupName: string;
  technologies: string[];
}

export interface ServiceTechStackProps {
  heading?: string;
  subheading?: string;
  techGroups: TechGroup[];
}

export const ServiceTechStack: React.FC<ServiceTechStackProps> = ({
  heading = "Integrated Technology & Software Ecosystem",
  subheading = "We leverage industry-standard platforms with zero proprietary lock-in, ensuring you retain 100% root sovereignty over all accounts.",
  techGroups,
}) => {
  return (
    <section className="py-20 sm:py-24 bg-black border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 text-rose-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">
            <Cpu className="w-4 h-4" />
            <span>Technology Ecosystem</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">
            {heading}
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            {subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {techGroups.map((group, idx) => (
            <div
              key={idx}
              className="p-7 rounded-3xl bg-zinc-950/70 border border-white/[0.08] space-y-4"
            >
              <h3 className="text-sm font-mono uppercase tracking-wider text-rose-400 font-semibold border-b border-white/[0.06] pb-3">
                {group.groupName}
              </h3>

              <div className="flex flex-wrap gap-2 pt-1">
                {group.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 rounded-lg bg-zinc-900 border border-white/[0.08] text-xs sm:text-sm font-medium text-zinc-200 hover:text-white hover:border-zinc-700 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceTechStack;
