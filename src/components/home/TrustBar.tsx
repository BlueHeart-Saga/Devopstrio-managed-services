import React from "react";
import Image from "next/image";

export const TrustBar: React.FC = () => {
  const certifiedPartners = [
    {
      name: "Microsoft Azure",
      logo: "/assets/tech-logos/Microsoft-Azure.svg",
    },
    {
      name: "Amazon Web Services",
      logo: "/assets/tech-logos/AWS.svg",
    },
    {
      name: "Google Cloud",
      logo: "/assets/tech-logos/Google_Cloud.svg",
    },
    {
      name: "Kubernetes",
      logo: "/assets/tech-logos/Kubernetes.svg",
    },
    {
      name: "HashiCorp Terraform",
      logo: "/assets/tech-logos/HashiCorp.svg",
    },
    {
      name: "Datadog",
      logo: "/assets/tech-logos/Datadog.svg",
    },
    {
      name: "Cloudflare",
      logo: "/assets/tech-logos/Cloud_flaire.svg",
    },
    {
      name: "Docker",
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
    <section className="relative py-10 sm:py-12 bg-black border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Label */}
        <div className="text-center mb-6 sm:mb-8">
          <p className="text-sm font-bold uppercase tracking-wider text-zinc-300">
            Enterprise Technology Ecosystem & Certified Operations
          </p>
        </div>

        {/* 8 Primary Certified Partner Cards - Clean Logos with Partner Names (No Description Subtexts) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4 items-stretch">
          {certifiedPartners.map((tech) => (
            <div
              key={tech.name}
              className="group relative flex flex-col items-center justify-center p-3.5 sm:p-4 rounded-xl bg-zinc-900/40 hover:bg-zinc-900/80 border border-white/5 hover:border-zinc-700/80 transition-all duration-300 text-center min-h-[96px]"
            >
              <div className="flex-1 flex items-center justify-center w-full py-1">
                <div className="relative h-10 sm:h-11 w-full flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src={tech.logo}
                    alt={tech.name}
                    width={88}
                    height={40}
                    className="max-h-8 sm:max-h-9 w-auto max-w-[85%] object-contain filter brightness-95 group-hover:brightness-110 transition-all duration-300"
                    unoptimized
                  />
                </div>
              </div>
              <div className="w-full pt-1.5 border-t border-white/[0.04]">
                <p className="text-xs sm:text-sm font-bold text-white truncate w-full group-hover:text-zinc-100 transition-colors">
                  {tech.name}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Extended Ecosystem Infinite Logo Marquee - Logos Only (No Scrolling Text) */}
        <div className="mt-8 pt-6 border-t border-white/[0.06]">
          <p className="text-center text-xs sm:text-sm font-bold tracking-wider uppercase text-zinc-300 mb-4">
            Operational Stack, Cloud Governance & Security Partners
          </p>
          <div className="relative w-full overflow-hidden">
            {/* Left/Right Vignette Fades */}
            <div className="pointer-events-none absolute left-0 inset-y-0 w-16 sm:w-24 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
            <div className="pointer-events-none absolute right-0 inset-y-0 w-16 sm:w-24 bg-gradient-to-l from-black via-black/80 to-transparent z-10" />

            {/* Seamless Ticker - Logos Only */}
            <div className="animate-marquee flex items-center gap-12 sm:gap-16 py-2">
              {extendedEcosystem.concat(extendedEcosystem).map((item, idx) => (
                <div
                  key={`${item.name}-${idx}`}
                  className="flex items-center shrink-0 opacity-80 hover:opacity-100 transition-opacity duration-200 cursor-default"
                  title={item.name}
                >
                  <div className="h-7 sm:h-8 flex items-center justify-center">
                    <Image
                      src={item.logo}
                      alt={item.name}
                      width={90}
                      height={32}
                      className="max-h-7 sm:max-h-8 w-auto object-contain filter brightness-95 hover:brightness-110 transition-all duration-200"
                      unoptimized
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
