import React from "react";
import Image from "next/image";

export const TrustBar: React.FC = () => {
  const certifiedPartners = [
    {
      name: "Microsoft Azure",
      role: "Solutions Partner",
      logo: "/assets/tech-logos/Microsoft-Azure.svg",
    },
    {
      name: "Amazon Web Services",
      role: "DevOps & Cloud Partner",
      logo: "/assets/tech-logos/AWS.svg",
    },
    {
      name: "Google Cloud",
      role: "Cloud Partner",
      logo: "/assets/tech-logos/Google_Cloud.svg",
    },
    {
      name: "Kubernetes",
      role: "CNCF Orchestration",
      logo: "/assets/tech-logos/Kubernetes.svg",
    },
    {
      name: "HashiCorp Terraform",
      role: "IaC Automation",
      logo: "/assets/tech-logos/HashiCorp.svg",
    },
    {
      name: "Datadog",
      role: "Observability Partner",
      logo: "/assets/tech-logos/Datadog.svg",
    },
    {
      name: "Cloudflare",
      role: "Zero Trust & Edge",
      logo: "/assets/tech-logos/Cloud_flaire.svg",
    },
    {
      name: "Docker",
      role: "Container Platform",
      logo: "/assets/tech-logos/Docker.svg",
    },
  ];

  const extendedEcosystem = [
    { name: "GitHub", logo: "/assets/tech-logos/GitHub.svg" },
    { name: "GitLab", logo: "/assets/tech-logos/GitLab.svg" },
    { name: "CNCF", logo: "/assets/tech-logos/cncf.svg" },
    { name: "ServiceNow", logo: "/assets/tech-logos/Service_now.svg" },
    { name: "Red Hat", logo: "/assets/tech-logos/red_hat.svg" },
    { name: "Databricks", logo: "/assets/tech-logos/Databricks.svg" },
    { name: "Snowflake", logo: "/assets/tech-logos/Snowflake.svg" },
    { name: "Elastic", logo: "/assets/tech-logos/Elastic.svg" },
    { name: "NinjaOne", logo: "/assets/partners/ninja-one.webp" },
    { name: "ThreatLocker", logo: "/assets/partners/threatlocker.webp" },
    { name: "SuperOps", logo: "/assets/partners/superops.webp" },
    { name: "PagerDuty", logo: "/assets/tech-logos/PagerDuty.svg" },
  ];

  return (
    <section className="relative py-12 sm:py-14 bg-black border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Label */}
        <div className="text-center mb-6 sm:mb-8">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-zinc-400">
            Enterprise Technology Ecosystem & Certified Operations
          </p>
        </div>

        {/* 8 Primary Certified Partner Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4 items-stretch">
          {certifiedPartners.map((tech) => (
            <div
              key={tech.name}
              className="group relative flex flex-col items-center justify-between p-3.5 sm:p-4 rounded-xl bg-zinc-900/40 hover:bg-zinc-900/80 border border-white/5 hover:border-zinc-700/80 transition-all duration-300 text-center min-h-[120px]"
            >
              <div className="flex-1 flex items-center justify-center w-full py-1">
                <div className="relative h-9 sm:h-10 w-full flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src={tech.logo}
                    alt={tech.name}
                    width={84}
                    height={36}
                    className="max-h-8 sm:max-h-9 w-auto max-w-[85%] object-contain filter brightness-95 group-hover:brightness-110 transition-all duration-300"
                    unoptimized
                  />
                </div>
              </div>
              <div className="w-full pt-2 border-t border-white/[0.04]">
                <p className="text-xs sm:text-sm font-semibold text-white truncate w-full group-hover:text-zinc-100 transition-colors">
                  {tech.name}
                </p>
                <p className="text-[11px] text-zinc-400 truncate w-full mt-0.5 font-medium">
                  {tech.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Extended Ecosystem Infinite Logo Marquee */}
        <div className="mt-8 pt-6 border-t border-white/[0.06]">
          <p className="text-center text-[11px] font-medium tracking-wide uppercase text-zinc-400 mb-4">
            Operational Stack, Cloud Governance & Security Partners
          </p>
          <div className="relative w-full overflow-hidden">
            {/* Left/Right Vignette Fades */}
            <div className="pointer-events-none absolute left-0 inset-y-0 w-16 sm:w-24 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
            <div className="pointer-events-none absolute right-0 inset-y-0 w-16 sm:w-24 bg-gradient-to-l from-black via-black/80 to-transparent z-10" />

            {/* Seamless Ticker */}
            <div className="animate-marquee flex items-center gap-10 sm:gap-14 py-2">
              {extendedEcosystem.concat(extendedEcosystem).map((item, idx) => (
                <div
                  key={`${item.name}-${idx}`}
                  className="flex items-center gap-2.5 shrink-0 opacity-70 hover:opacity-100 transition-opacity duration-200 cursor-default"
                >
                  <div className="h-6 sm:h-7 flex items-center justify-center">
                    <Image
                      src={item.logo}
                      alt={item.name}
                      width={80}
                      height={28}
                      className="max-h-6 sm:max-h-7 w-auto object-contain filter brightness-95"
                      unoptimized
                    />
                  </div>
                  <span className="text-xs font-medium text-zinc-400 whitespace-nowrap">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
