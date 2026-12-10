"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface IndustryItem {
  id: string;
  name: string;
  heading: string;
  description: React.ReactNode;
  href: string;
  image: string;
}

const industries: IndustryItem[] = [
  {
    id: "banking",
    name: "Banking & Finance",
    heading: "Banking & Finance",
    description:
      <>{"Execute mission-critical transactions with sub-millisecond reliability and institutional-grade "}<Link href="/cybersecurity-managed-services" className="contextual-internal-link">{"cyber resilience"}</Link>{". Built for FCA scrutiny and "}<Link href="/compliance-and-audits-managed-services" className="contextual-internal-link">{"PCI-DSS Level 1 compliance"}</Link>{", our specialized FinTech engineers keep your core banking infrastructure perpetually available and impenetrable."}</>,
    href: "/industries/financial-services",
    image: "/webp/assets/Industry/banking-finance.webp",
  },
  {
    id: "professional-services",
    name: "Professional Services",
    heading: "Professional Services",
    description:
      <>{"Protect privileged client communications and billable partner uptime with "}<Link href="/zero-trust-security-managed-services" className="contextual-internal-link">{"zero-trust workplace architecture"}</Link>{", automated data loss prevention, and "}<Link href="/compliance-and-audits-managed-services" className="contextual-internal-link">{"ISO 27001-certified governance"}</Link>{"."}</>,
    href: "/industries/professional-services",
    image: "/webp/assets/Industry/professional-services.webp",
  },
  {
    id: "public-sector",
    name: "Public Sector",
    heading: "Public Sector",
    description:
      <>{"Deliver resilient digital citizen services with "}<Link href="/hosting-managed-services" className="contextual-internal-link">{"sovereign cloud hosting"}</Link>{", "}<Link href="/cyber-essentials-certification-managed-services" className="contextual-internal-link">{"Cyber Essentials Plus"}</Link>{" alignment, and "}<Link href="/infrastructure-managed-services" className="contextual-internal-link">{"high-availability infrastructure"}</Link>{" engineered to withstand extreme public scrutiny."}</>,
    href: "/industries/public-sector",
    image: "/webp/assets/Industry/public-sector.webp",
  },
  {
    id: "healthcare",
    name: "Healthcare",
    heading: "Healthcare & Life Sciences",
    description:
      <>{"Fast-track clinical research timelines and improve patient outcomes with future-ready digital platforms. Sovereign architectures engineered for total privacy, "}<Link href="/compliance-and-audits-managed-services" className="contextual-internal-link">{"NHS DSPT readiness"}</Link>{", and zero clinical disruption."}</>,
    href: "/industries/healthcare",
    image: "/webp/assets/Industry/Healthcare.webp",
  },
  {
    id: "technology",
    name: "Technology",
    heading: "Technology & Software",
    description:
      <>{"Supercharge engineering velocity with self-healing "}<Link href="/kubernetes-managed-services" className="contextual-internal-link">{"Kubernetes clusters"}</Link>{", automated "}<Link href="/ci-cd-pipeline-managed-services" className="contextual-internal-link">{"GitOps CI/CD pipelines"}</Link>{", and 99.999% SLA availability. Devopstrio handles 24/7 "}<Link href="/sre-observability-managed-services" className="contextual-internal-link">{"SRE alerts"}</Link>{" so your developers can focus on shipping products users love."}</>,
    href: "/industries/technology-software",
    image: "/webp/assets/Industry/Technology.webp",
  },
  {
    id: "retail",
    name: "Retail & E-Commerce",
    heading: "Retail & E-Commerce",
    description:
      <>{"Handle record peak-season surges without a second of latency or inventory downtime. Intelligent "}<Link href="/cloud-infrastructure-managed-services" className="contextual-internal-link">{"cloud auto-scaling"}</Link>{" and global edge caching empower consumer brands to deliver flawless shopping journeys."}</>,
    href: "/industries/retail-ecommerce",
    image: "/webp/assets/Industry/retail-ecommerce.webp",
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    heading: "Manufacturing & Industrial",
    description:
      <>{"Bridge shop-floor operational technology with resilient cloud intelligence. We protect air-gapped industrial control systems and orchestrate "}<Link href="/cloud-observability-managed-services" className="contextual-internal-link">{"predictive telemetry"}</Link>{" for uninterrupted supply chains."}</>,
    href: "/industries/manufacturing",
    image: "/webp/assets/Industry/Manufacturing.webp",
  },
  {
    id: "education",
    name: "Education",
    heading: "Education & Research",
    description:
      <>{"Empower digital learning, research computing clusters, and student data protection across "}<Link href="/network-managed-services" className="contextual-internal-link">{"multi-campus networks"}</Link>{" with 24/7 "}<Link href="/cybersecurity-managed-services" className="contextual-internal-link">{"proactive security"}</Link>{" and scalable "}<Link href="/cloud-managed-services" className="contextual-internal-link">{"academic cloud operations"}</Link>{"."}</>,
    href: "/industries/education",
    image: "/webp/assets/Industry/Education.webp",
  },
  {
    id: "media",
    name: "Media & Creative",
    heading: "Media & Creative",
    description:
      <>{"Stream high-definition experiences and scale massive concurrency at global volume. Our ultra-low latency "}<Link href="/cloud-architecture-review-managed-services" className="contextual-internal-link">{"edge architectures"}</Link>{" handle sudden audience spikes seamlessly."}</>,
    href: "/industries/media-entertainment",
    image: "/webp/assets/Industry/media-creative.webp",
  },
];

export const IndustryGrid: React.FC = () => {
  const [activeId, setActiveId] = useState<string>("healthcare");
  const [isHovered, setIsHovered] = useState<boolean>(false);

  // Auto-change card smoothly one by one every 3.8 seconds when not hovered
  useEffect(() => {
    if (isHovered) return;

    const interval = setInterval(() => {
      setActiveId((prevId) => {
        const currentIndex = industries.findIndex((item) => item.id === prevId);
        const nextIndex = (currentIndex + 1) % industries.length;
        return industries[nextIndex].id;
      });
    }, 3800);

    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <section 
      className="pt-10 sm:pt-14 pb-20 sm:pb-24 bg-black text-white relative font-sans overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Single-Line Quote Feel-Good Heading */}
        <div className="text-center max-w-5xl mx-auto mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
            “Experts who understand your industry from the inside”
          </h2>
        </div>

        {/* 3-Column Seamless Layout on Pure Black Background */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
          {/* Left Column: Requested 9 Industry Names (Short Text, moved inside towards the right) */}
          <div className="lg:col-span-3 xl:col-span-3 flex flex-col space-y-2.5 sm:space-y-3.5 pl-4 sm:pl-6 lg:pl-10 xl:pl-14">
            {industries.map((industry) => {
              const isActive = industry.id === activeId;
              return (
                <button
                  key={industry.id}
                  onClick={() => setActiveId(industry.id)}
                  onMouseEnter={() => {
                    setActiveId(industry.id);
                    setIsHovered(true);
                  }}
                  className={`text-left text-base sm:text-lg lg:text-xl whitespace-nowrap transition-all duration-300 cursor-pointer select-none ${
                    isActive
                      ? "text-rose-500 font-semibold translate-x-2"
                      : "text-zinc-400 hover:text-white font-normal"
                  }`}
                  aria-pressed={isActive}
                >
                  {industry.name}
                </button>
              );
            })}
          </div>

          {/* Center Column: 3D Render on Pure Black Background (Red glow & red shadow completely removed) */}
          <div className="lg:col-span-5 xl:col-span-5 flex items-center justify-center relative py-4 lg:py-0 bg-black">
            <div className="relative w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[480px] xl:max-w-[520px] aspect-square flex items-center justify-center bg-black">
              {industries.map((industry) => {
                const isCurrent = industry.id === activeId;
                return (
                  <div
                    key={industry.id}
                    className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ease-in-out ${
                      isCurrent
                        ? "opacity-100 scale-100 pointer-events-auto"
                        : "opacity-0 scale-95 pointer-events-none"
                    }`}
                  >
                    <Image
                      src={industry.image}
                      alt={`${industry.heading} 3D Glassic Element`}
                      width={600}
                      height={600}
                      priority={industry.id === "healthcare" || industry.id === "banking"}
                      className="w-full h-auto object-contain select-none drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)]"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Industry Content with Smooth Layered Crossfade on Pure Black Canvas */}
          <div className="lg:col-span-4 xl:col-span-4 relative min-h-[280px] sm:min-h-[300px] flex flex-col justify-center lg:pl-2">
            {industries.map((industry) => {
              const isCurrent = industry.id === activeId;
              return (
                <div
                  key={industry.id}
                  className={`flex flex-col justify-center space-y-5 transition-all duration-700 ease-in-out ${
                    isCurrent
                      ? "opacity-100 pointer-events-auto relative"
                      : "opacity-0 pointer-events-none absolute inset-0"
                  }`}
                >
                  <div>
                    <h3 className="text-3xl sm:text-4xl lg:text-5xl font-light text-rose-500 tracking-tight leading-tight">
                      {industry.heading}
                    </h3>
                  </div>

                  <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
                    {isCurrent || !React.isValidElement<{ children: React.ReactNode }>(industry.description) ? industry.description : React.Children.map(industry.description.props.children, (child) => React.isValidElement<{ children: React.ReactNode }>(child) ? child.props.children : child)}
                  </p>

                  {/* Reference-Style Dual Action Button */}
                  <div className="pt-2 flex items-center gap-2">
                    <Link
                      href={industry.href}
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
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustryGrid;
