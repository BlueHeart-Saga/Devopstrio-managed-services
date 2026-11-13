import React from "react";
import Image from "next/image";

export const TrustBar: React.FC = () => {
  // 12 Managed Services Technology Platforms across 6 critical MSP pillars
  const mspTechnologies = [
    {
      name: "Microsoft Azure",
      category: "Cloud Management",
      logo: "/assets/tech-logos/Microsoft-Azure.svg",
    },
    {
      name: "AWS",
      category: "Cloud Operations",
      logo: "/assets/tech-logos/AWS.svg",
    },
    {
      name: "Microsoft 365",
      category: "Workplace Management",
      logo: "/assets/tech-logos/microsoft-365.svg",
    },
    {
      name: "NinjaOne",
      category: "Remote Monitoring (RMM)",
      logo: "/assets/tech-logos/ninja-one.svg",
    },
    {
      name: "Datadog",
      category: "Infrastructure Monitoring",
      logo: "/assets/tech-logos/Datadog.svg",
    },
    {
      name: "ServiceNow",
      category: "IT Service Management",
      logo: "/assets/tech-logos/Service_now.svg",
    },
    {
      name: "Veeam",
      category: "Backup & Recovery",
      logo: "/assets/tech-logos/veeam.svg",
    },
    {
      name: "Acronis",
      category: "Cyber Protection",
      logo: "/assets/tech-logos/acronis.svg",
    },
    {
      name: "Microsoft Defender",
      category: "Endpoint Security",
      logo: "/assets/tech-logos/microsoft-defender.svg",
    },
    {
      name: "CrowdStrike",
      category: "Threat Detection & EDR",
      logo: "/assets/tech-logos/crowdstrike.svg",
    },
    {
      name: "VMware",
      category: "Virtual Infrastructure",
      logo: "/assets/tech-logos/vmware.svg",
    },
    {
      name: "Nutanix",
      category: "Hybrid Infrastructure",
      logo: "/assets/tech-logos/Nutinix.svg",
    },
  ];

  // Extended ecosystem ticker items (logos only, no text labels)
  const extendedEcosystem = [
    { name: "Microsoft Azure", logo: "/assets/tech-logos/Microsoft-Azure.svg" },
    { name: "AWS", logo: "/assets/tech-logos/AWS.svg" },
    { name: "Google Cloud", logo: "/assets/tech-logos/Google_Cloud.svg" },
    { name: "Kubernetes", logo: "/assets/tech-logos/Kubernetes.svg" },
    { name: "HashiCorp", logo: "/assets/tech-logos/HashiCorp.svg" },
    { name: "Cloudflare", logo: "/assets/tech-logos/Cloud_flaire.svg" },
    { name: "Docker", logo: "/assets/tech-logos/Docker.svg" },
    { name: "GitHub", logo: "/assets/tech-logos/GitHub.svg" },
    { name: "GitLab", logo: "/assets/tech-logos/GitLab.svg" },
    { name: "CNCF", logo: "/assets/tech-logos/cncf.svg" },
    { name: "ServiceNow", logo: "/assets/tech-logos/Service_now.svg" },
    { name: "Red Hat", logo: "/assets/tech-logos/red_hat.svg" },
    { name: "Databricks", logo: "/assets/tech-logos/Databricks.svg" },
    { name: "Snowflake", logo: "/assets/tech-logos/Snowflake.svg" },
    { name: "Elastic", logo: "/assets/tech-logos/Elastic.svg" },
    { name: "NinjaOne", logo: "/assets/tech-logos/ninja-one.svg" },
    { name: "ThreatLocker", logo: "/assets/partners/threatlocker.webp" },
    { name: "SuperOps", logo: "/assets/partners/superops.webp" },
    { name: "PagerDuty", logo: "/assets/tech-logos/PagerDuty.svg" },
    { name: "CrowdStrike", logo: "/assets/tech-logos/crowdstrike.svg" },
    { name: "Veeam", logo: "/assets/tech-logos/veeam.svg" },
  ];

  return (
    <div className="w-full relative z-10 pt-4 pb-2">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 px-4">
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-white mb-2">
          Technologies Powering Our Managed IT Services
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400">
          Supporting enterprise IT environments with leading cloud, monitoring, cybersecurity and infrastructure technologies.
        </p>
      </div>

      {/* 12 Core MSP Technologies - Frameless, Floating on Hero Background (No Cards UI, No Box Background) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-6 gap-y-8 items-center justify-items-center max-w-6xl mx-auto px-4">
        {mspTechnologies.map((tech) => (
          <div
            key={tech.name}
            className="group flex flex-col items-center justify-center text-center transition-all duration-300 w-full cursor-default"
            title={`${tech.name} - ${tech.category}`}
          >
            <div className="relative h-11 sm:h-12 w-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
              <Image
                src={tech.logo}
                alt={tech.name}
                width={120}
                height={48}
                className="max-h-8 sm:max-h-10 w-auto max-w-[85%] object-contain filter brightness-95 group-hover:brightness-110 transition-all duration-300"
                unoptimized
              />
            </div>
            <p className="text-xs font-semibold text-zinc-200 group-hover:text-white transition-colors mt-2.5 truncate w-full">
              {tech.name}
            </p>
            <span className="text-[10px] sm:text-[11px] font-medium text-emerald-400/90 tracking-wide mt-0.5 truncate w-full">
              {tech.category}
            </span>
          </div>
        ))}
      </div>

      {/* Extended Ecosystem Infinite Logo Marquee - Logos Only (No Text) */}
      <div className="mt-10 pt-6 border-t border-white/[0.08]">
        <div className="relative w-full overflow-hidden">
          {/* Left/Right Vignette Fades */}
          <div className="pointer-events-none absolute left-0 inset-y-0 w-16 sm:w-28 bg-gradient-to-r from-[#030712] via-[#030712]/60 to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 inset-y-0 w-16 sm:w-28 bg-gradient-to-l from-[#030712] via-[#030712]/60 to-transparent z-10" />

          {/* Seamless Ticker - Logos Only */}
          <div className="animate-marquee flex items-center gap-12 sm:gap-16 py-2">
            {extendedEcosystem.concat(extendedEcosystem).map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="flex items-center shrink-0 opacity-70 hover:opacity-100 transition-opacity duration-200 cursor-default"
                title={item.name}
              >
                <div className="h-7 sm:h-8 flex items-center justify-center">
                  <Image
                    src={item.logo}
                    alt={item.name}
                    width={96}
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
