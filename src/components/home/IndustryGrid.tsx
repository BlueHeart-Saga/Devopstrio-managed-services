"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface IndustryItem {
  id: string;
  name: string;
  heading: string;
  description: string;
  href: string;
  image: string;
}

const industries: IndustryItem[] = [
  {
    id: "banking",
    name: "Banking & Finance",
    heading: "Banking & Finance",
    description:
      "Execute mission-critical transactions with sub-millisecond reliability and institutional-grade cyber resilience. Built for FCA scrutiny and PCI-DSS Level 1 compliance, our specialized FinTech engineers keep your core banking infrastructure perpetually available and impenetrable.",
    href: "/industries/financial-services",
    image: "/webp/assets/Industry/banking-finance.webp",
  },
  {
    id: "professional-services",
    name: "Professional Services",
    heading: "Professional Services",
    description:
      "Protect privileged client communications and billable partner uptime with zero-trust workplace architecture, automated data loss prevention, and ISO 27001-certified governance.",
    href: "/industries/professional-services",
    image: "/webp/assets/Industry/professional-services.webp",
  },
  {
    id: "public-sector",
    name: "Public Sector",
    heading: "Public Sector",
    description:
      "Deliver resilient digital citizen services with sovereign cloud hosting, Cyber Essentials Plus alignment, and high-availability infrastructure engineered to withstand extreme public scrutiny.",
    href: "/industries/public-sector",
    image: "/webp/assets/Industry/public-sector.webp",
  },
  {
    id: "healthcare",
    name: "Healthcare",
    heading: "Healthcare & Life Sciences",
    description:
      "Fast-track clinical research timelines and improve patient outcomes with future-ready digital platforms. Sovereign architectures engineered for total privacy, NHS DSPT readiness, and zero clinical disruption.",
    href: "/industries/healthcare",
    image: "/webp/assets/Industry/Healthcare.webp",
  },
  {
    id: "technology",
    name: "Technology",
    heading: "Technology & Software",
    description:
      "Supercharge engineering velocity with self-healing Kubernetes clusters, automated GitOps CI/CD pipelines, and 99.999% SLA availability. Devopstrio handles 24/7 SRE alerts so your developers can focus on shipping products users love.",
    href: "/industries/technology-software",
    image: "/webp/assets/Industry/Technology.webp",
  },
  {
    id: "retail",
    name: "Retail & E-Commerce",
    heading: "Retail & E-Commerce",
    description:
      "Handle record peak-season surges without a second of latency or inventory downtime. Intelligent cloud auto-scaling and global edge caching empower consumer brands to deliver flawless shopping journeys.",
    href: "/industries/retail-ecommerce",
    image: "/webp/assets/Industry/retail-ecommerce.webp",
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    heading: "Manufacturing & Industrial",
    description:
      "Bridge shop-floor operational technology with resilient cloud intelligence. We protect air-gapped industrial control systems and orchestrate predictive telemetry for uninterrupted supply chains.",
    href: "/industries/manufacturing",
    image: "/webp/assets/Industry/Manufacturing.webp",
  },
  {
    id: "education",
    name: "Education",
    heading: "Education & Research",
    description:
      "Empower digital learning, research computing clusters, and student data protection across multi-campus networks with 24/7 proactive security and scalable academic cloud operations.",
    href: "/industries/education",
    image: "/webp/assets/Industry/Education.webp",
  },
  {
    id: "media",
    name: "Media & Creative",
    heading: "Media & Creative",
    description:
      "Stream high-definition experiences and scale massive concurrency at global volume. Our ultra-low latency edge architectures handle sudden audience spikes seamlessly.",
    href: "/industries/media-entertainment",
    image: "/webp/assets/Industry/media-creative.webp",
  },
];

export const IndustryGrid: React.FC = () => {
  const [activeId, setActiveId] = useState<string>("healthcare");

  const current =
    industries.find((item) => item.id === activeId) || industries[3];

  return (
    <section className="pt-10 sm:pt-14 pb-20 sm:pb-24 bg-black text-white relative font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Single-Line Quote Feel-Good Heading */}
        <div className="text-center max-w-5xl mx-auto mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
            “Experts who understand your industry from the inside”
          </h2>
        </div>

        {/* 3-Column Seamless Layout on Black Background (No Box UI) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
          {/* Left Column: Requested 9 Industry Names (Short Text, No Dot UI) */}
          <div className="lg:col-span-3 xl:col-span-3 flex flex-col space-y-2.5 sm:space-y-3.5">
            {industries.map((industry) => {
              const isActive = industry.id === activeId;
              return (
                <button
                  key={industry.id}
                  onClick={() => setActiveId(industry.id)}
                  onMouseEnter={() => setActiveId(industry.id)}
                  className={`text-left text-base sm:text-lg lg:text-xl transition-all duration-200 cursor-pointer select-none ${
                    isActive
                      ? "text-rose-500 font-semibold translate-x-1"
                      : "text-zinc-400 hover:text-white font-normal"
                  }`}
                  aria-pressed={isActive}
                >
                  {industry.name}
                </button>
              );
            })}
          </div>

          {/* Center Column: Unique Red Glassic 3D Render on Solid Black */}
          <div className="lg:col-span-5 xl:col-span-5 flex items-center justify-center relative py-4 lg:py-0">
            {/* Subtle atmospheric glow behind image */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-80 h-80 sm:w-96 sm:h-96 rounded-full bg-rose-600/[0.1] blur-3xl" />
            </div>

            <div className="relative w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[480px] xl:max-w-[520px] aspect-square flex items-center justify-center">
              <Image
                key={current.image}
                src={current.image}
                alt={`${current.heading} 3D Glassic Element`}
                width={600}
                height={600}
                priority
                className="w-full h-auto object-contain transition-all duration-500 hover:scale-105 select-none drop-shadow-[0_20px_50px_rgba(225,29,72,0.15)] animate-in fade-in zoom-in-95"
              />
            </div>
          </div>

          {/* Right Column: Industry Content with Natural Content-Based Height Adjust */}
          <div className="lg:col-span-4 xl:col-span-4 flex flex-col justify-center space-y-5 lg:pl-2 transition-all duration-300">
            <div>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-light text-rose-500 tracking-tight leading-tight">
                {current.heading}
              </h3>
            </div>

            <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
              {current.description}
            </p>

            {/* Reference-Style Dual Action Button */}
            <div className="pt-2 flex items-center gap-2">
              <Link
                href={current.href}
                className="inline-flex items-center gap-3 group"
              >
                <span className="px-6 py-2.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white border border-white/10 text-sm font-medium transition-all">
                  Learn more
                </span>
                <span className="w-10 h-10 rounded-full border border-rose-500/40 group-hover:border-rose-500 flex items-center justify-center text-rose-400 group-hover:text-white group-hover:bg-rose-600 transition-all shadow-sm">
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustryGrid;
