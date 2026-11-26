import React from "react";
import Image from "next/image";
import { vendorLogos, type VendorKey } from "@/data/techLogos";

/**
 * Technology vendors we run for each industry: 12 per industry so the grid
 * fills every row at 2, 3 and 4 columns. These are platforms we manage, not
 * client logos, so the section never implies a customer relationship.
 */
const INDUSTRY_VENDORS: Record<string, VendorKey[]> = {
  "financial-services": ["azure", "aws", "m365", "defender", "crowdstrike", "cyberark", "splunk", "paloalto", "fortinet", "okta", "qualys", "veeam"],
  healthcare: ["azure", "m365", "defender", "crowdstrike", "fortinet", "cisco", "vmware", "okta", "servicenow", "qualys", "veeam", "datto"],
  "retail-ecommerce": ["aws", "gcp", "azure", "cloudflare", "akamai", "kubernetes", "datadog", "pagerduty", "mongodb", "postgresql", "redis", "crowdstrike"],
  "professional-services": ["m365", "azure", "defender", "okta", "cyberark", "crowdstrike", "fortinet", "veeam", "datto", "ninjaone", "apple", "teamviewer"],
  manufacturing: ["azure", "aws", "sap", "cisco", "fortinet", "paloalto", "vmware", "nutanix", "dell", "splunk", "crowdstrike", "veeam"],
  "technology-software": ["aws", "gcp", "azure", "kubernetes", "docker", "github", "gitlab", "hashicorp", "datadog", "pagerduty", "snowflake", "cloudflare"],
  "logistics-transportation": ["azure", "aws", "m365", "sap", "cisco", "fortinet", "ubiquiti", "vmware", "dell", "datadog", "crowdstrike", "veeam"],
  education: ["m365", "azure", "gcp", "apple", "defender", "okta", "cisco", "ubiquiti", "fortinet", "ninjaone", "teamviewer", "veeam"],
  "public-sector": ["azure", "aws", "m365", "defender", "redhat", "vmware", "paloalto", "cyberark", "splunk", "qualys", "servicenow", "veeam"],
  "media-entertainment": ["aws", "gcp", "azure", "nvidia", "apple", "dell", "netapp", "cloudflare", "akamai", "slack", "jira", "veeam"],
  "energy-utilities": ["azure", "aws", "sap", "cisco", "fortinet", "paloalto", "splunk", "elastic", "redhat", "vmware", "crowdstrike", "veeam"],
  "construction-engineering": ["m365", "azure", "apple", "dell", "cisco", "ubiquiti", "fortinet", "ninjaone", "teamviewer", "slack", "datto", "veeam"],
  "non-profit-charities": ["m365", "azure", "defender", "okta", "fortinet", "ubiquiti", "apple", "ninjaone", "teamviewer", "slack", "datto", "veeam"],
};

interface IndustryTechLogosProps {
  slug: string;
  industryName: string;
}

export const IndustryTechLogos: React.FC<IndustryTechLogosProps> = ({ slug, industryName }) => {
  const keys = INDUSTRY_VENDORS[slug];
  if (!keys) return null;
  const logos = vendorLogos(keys);

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-6xl mx-auto">
        {/* Clean title only, same as the homepage logo grid */}
        <div className="text-center mx-auto mb-10 sm:mb-12">
          <h2 className="text-[1.65rem] leading-tight sm:text-4xl md:text-5xl font-light text-white tracking-tight whitespace-nowrap">
            Technologies We <span className="font-normal text-rose-500">Manage</span>
          </h2>
        </div>

        {/* 4 × 3 checkerboard mosaic (3 × 4 on tablet, 2 × 6 on mobile), matching the homepage TrustBar */}
        <div className="border-t border-l border-white/[0.12] rounded-2xl overflow-hidden shadow-2xl backdrop-blur-xl bg-black/50">
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" aria-label={`Technologies we manage for ${industryName}`}>
            {logos.map((logo, idx) => {
              const light4 = (Math.floor(idx / 4) + (idx % 4)) % 2 === 0;
              const light3 = idx % 2 === 0;
              const light2 = (Math.floor(idx / 2) + (idx % 2)) % 2 === 0;
              return (
                <li
                  key={logo.key}
                  title={logo.name}
                  className={`group h-28 sm:h-32 md:h-36 lg:h-40 flex items-center justify-center p-4 sm:p-6 lg:p-8 border-r border-b border-white/[0.08] transition-colors duration-300 ${
                    light4 ? "lg:bg-white/[0.055] lg:hover:bg-white/[0.09]" : "lg:bg-white/[0.018] lg:hover:bg-white/[0.06]"
                  } ${
                    light3
                      ? "sm:max-lg:bg-white/[0.055] sm:max-lg:hover:bg-white/[0.09]"
                      : "sm:max-lg:bg-white/[0.018] sm:max-lg:hover:bg-white/[0.06]"
                  } ${
                    light2
                      ? "max-sm:bg-white/[0.055] max-sm:hover:bg-white/[0.09]"
                      : "max-sm:bg-white/[0.018] max-sm:hover:bg-white/[0.06]"
                  }`}
                >
                  <div className="relative h-12 sm:h-14 md:h-16 w-full flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                    {logo.src.includes("/si-") ? (
                      // Symbol-only icons are paired with the brand name so they read like wordmarks.
                      <span className="flex items-center gap-2.5 max-w-full">
                        <Image src={logo.src} alt="" width={32} height={32} unoptimized className="h-7 w-7 sm:h-8 sm:w-8 shrink-0" />
                        <span className="text-base sm:text-lg md:text-xl font-semibold tracking-tight text-zinc-100 truncate">
                          {logo.short ?? logo.name}
                        </span>
                      </span>
                    ) : (
                      <Image
                        src={logo.src}
                        alt={logo.name}
                        width={140}
                        height={50}
                        unoptimized
                        className="max-h-9 sm:max-h-11 md:max-h-12 w-auto max-w-[76%] object-contain brightness-95 group-hover:brightness-110 transition-[filter] duration-300"
                      />
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default IndustryTechLogos;
