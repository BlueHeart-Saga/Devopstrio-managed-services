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
    <div className="w-full relative z-10 pt-2 pb-2">
      {/* Header Label */}
      <div className="text-center mb-6 sm:mb-8">
        <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-zinc-400">
          Enterprise Technology Ecosystem & Certified Operations
        </p>
      </div>

      {/* 8 Primary Certified Partner Logos - Clean, Frameless Floating Directly on Hero Background (No Cards UI / No Box Background) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 sm:gap-6 items-center justify-items-center">
        {certifiedPartners.map((tech) => (
          <div
            key={tech.name}
            className="group flex flex-col items-center justify-center p-2 text-center transition-all duration-300 w-full cursor-default"
            title={tech.name}
          >
            <div className="relative h-10 sm:h-12 w-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
              <Image
                src={tech.logo}
                alt={tech.name}
                width={96}
                height={44}
                className="max-h-8 sm:max-h-10 w-auto max-w-[90%] object-contain filter brightness-90 group-hover:brightness-110 transition-all duration-300"
                unoptimized
              />
            </div>
            <p className="text-xs font-semibold text-zinc-400 group-hover:text-white transition-colors mt-2 truncate w-full text-center">
              {tech.name}
            </p>
          </div>
        ))}
      </div>

      {/* Extended Ecosystem Infinite Logo Marquee - Frameless on Hero Background */}
      <div className="mt-8 pt-6 border-t border-white/[0.08]">
        <p className="text-center text-xs font-bold tracking-wider uppercase text-zinc-400 mb-4">
          Operational Stack, Cloud Governance & Security Partners
        </p>
        <div className="relative w-full overflow-hidden">
          {/* Left/Right Vignette Fades */}
          <div className="pointer-events-none absolute left-0 inset-y-0 w-16 sm:w-24 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 inset-y-0 w-16 sm:w-24 bg-gradient-to-l from-black/80 via-black/40 to-transparent z-10" />

          {/* Seamless Ticker - Logos Only */}
          <div className="animate-marquee flex items-center gap-12 sm:gap-16 py-2">
            {extendedEcosystem.concat(extendedEcosystem).map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="flex items-center shrink-0 opacity-75 hover:opacity-100 transition-opacity duration-200 cursor-default"
                title={item.name}
              >
                <div className="h-7 sm:h-8 flex items-center justify-center">
                  <Image
                    src={item.logo}
                    alt={item.name}
                    width={90}
                    height={32}
                    className="max-h-7 sm:max-h-8 w-auto object-contain filter brightness-90 hover:brightness-110 transition-all duration-200"
                    unoptimized
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustBar;
