import React from "react";
import Image from "next/image";

export const TrustBar: React.FC = () => {
  // Row 1 - Cloud, Workplace, ITSM & Monitoring Leaders
  const row1 = [
    { name: "Microsoft Azure", logo: "/assets/tech-logos/azure-full.svg" },
    { name: "Amazon Web Services", logo: "/assets/tech-logos/AWS.svg" },
    { name: "Microsoft 365", logo: "/assets/tech-logos/microsoft-365.svg", featured: true },
    { name: "NinjaOne", logo: "/assets/tech-logos/ninja-one.svg" },
    { name: "Datadog", logo: "/assets/tech-logos/Datadog.svg" },
    { name: "ServiceNow", logo: "/assets/tech-logos/Service_now.svg" },
    { name: "Google Cloud", logo: "/assets/tech-logos/Google_Cloud.svg" },
    { name: "Cloudflare", logo: "/assets/tech-logos/Cloud_flaire.svg" },
    { name: "Red Hat", logo: "/assets/tech-logos/red_hat.svg" },
    { name: "Docker", logo: "/assets/tech-logos/Docker.svg" },
  ];

  // Row 2 - Cybersecurity, Backup, Virtualization & Platform Ecosystem
  const row2 = [
    { name: "CrowdStrike", logo: "/assets/tech-logos/crowdstrike.svg" },
    { name: "Microsoft Defender", logo: "/assets/tech-logos/microsoft-defender.svg" },
    { name: "Veeam", logo: "/assets/tech-logos/veeam.svg" },
    { name: "Acronis", logo: "/assets/tech-logos/acronis.svg" },
    { name: "VMware", logo: "/assets/tech-logos/vmware.svg" },
    { name: "Nutanix", logo: "/assets/tech-logos/Nutinix.svg" },
    { name: "Kubernetes", logo: "/assets/tech-logos/Kubernetes.svg" },
    { name: "HashiCorp", logo: "/assets/tech-logos/HashiCorp.svg" },
    { name: "ThreatLocker", logo: "/assets/partners/threatlocker.webp" },
    { name: "SuperOps", logo: "/assets/partners/superops.webp" },
    { name: "GitLab", logo: "/assets/tech-logos/GitLab.svg" },
    { name: "GitHub", logo: "/assets/tech-logos/GitHub.svg" },
  ];

  const renderCard = (
    item: { name: string; logo: string; featured?: boolean },
    key: string
  ) => (
    <div
      key={key}
      className={`relative group shrink-0 w-[190px] sm:w-[220px] md:w-[240px] h-[78px] sm:h-[86px] px-6 py-4 bg-white border rounded-xl transition-all duration-300 flex items-center justify-center cursor-default overflow-hidden ${
        item.featured
          ? "border-indigo-400 shadow-md"
          : "border-slate-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-lg hover:border-slate-300 hover:-translate-y-0.5"
      }`}
      title={item.name}
    >
      {/* Top Accent Indicator - Purple/Indigo line matching the Microsoft card in reference design */}
      <div
        className={`absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 transition-opacity duration-200 ${
          item.featured ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
      />

      {/* Centered Brand Logo */}
      <div className="relative w-full h-full flex items-center justify-center">
        <Image
          src={item.logo}
          alt={item.name}
          width={150}
          height={48}
          className="max-h-8 sm:max-h-9 w-auto max-w-[85%] object-contain filter group-hover:scale-105 transition-transform duration-300"
          unoptimized
        />
      </div>
    </div>
  );

  return (
    <section className="w-full bg-[#F8FAFC] border-y border-slate-200/80 py-14 sm:py-18 relative overflow-hidden">
      {/* Centered Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 px-4">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
          Some of our valuable clients
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-2 font-medium">
          Technologies and platforms powering our managed IT services
        </p>
      </div>

      {/* 2-Row Dual-Direction Staggered Marquee */}
      <div className="relative w-full overflow-hidden flex flex-col gap-4 sm:gap-5">
        {/* Left and Right Soft Edge Vignettes for Seamless Fade-In/Out */}
        <div className="pointer-events-none absolute left-0 inset-y-0 w-20 sm:w-36 bg-gradient-to-r from-[#F8FAFC] via-[#F8FAFC]/80 to-transparent z-20" />
        <div className="pointer-events-none absolute right-0 inset-y-0 w-20 sm:w-36 bg-gradient-to-l from-[#F8FAFC] via-[#F8FAFC]/80 to-transparent z-20" />

        {/* Row 1 - Smooth Left Flow */}
        <div className="animate-marquee flex items-center gap-4 sm:gap-5">
          {row1
            .concat(row1)
            .map((item, idx) => renderCard(item, `row1-${item.name}-${idx}`))}
        </div>

        {/* Row 2 - Smooth Reverse Flow (Staggered Brick Layout) */}
        <div className="animate-marquee-reverse flex items-center gap-4 sm:gap-5">
          {row2
            .concat(row2)
            .map((item, idx) => renderCard(item, `row2-${item.name}-${idx}`))}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
