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
    <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-sm font-light uppercase tracking-widest text-rose-500">Technology</span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight text-balance">
          Technology We Run for <span className="font-normal text-rose-500">{industryName}</span>
        </h2>
        <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
          The platforms our engineers manage, secure and support every day for {industryName.toLowerCase()} organisations.
        </p>
      </div>

      <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4" aria-label={`Technology we manage for ${industryName}`}>
        {logos.map((logo) => (
          <li
            key={logo.key}
            title={logo.name}
            className="group h-24 sm:h-28 lg:h-32 rounded-xl bg-white/[0.04] border border-white/[0.06] hover:bg-white/[0.07] hover:border-white/[0.12] transition-colors flex items-center justify-center px-4"
          >
            {logo.src.includes("/si-") ? (
              // Symbol-only icons are paired with the brand name so they read like wordmarks.
              <span className="flex items-center gap-2.5 max-w-full">
                <Image src={logo.src} alt="" width={28} height={28} unoptimized className="h-6 w-6 sm:h-7 sm:w-7 shrink-0" />
                <span className="text-base sm:text-lg font-semibold tracking-tight text-zinc-100 truncate">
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
                className="max-h-8 sm:max-h-10 w-auto max-w-[70%] object-contain brightness-95 group-hover:brightness-110 transition-[filter] duration-300"
              />
            )}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default IndustryTechLogos;
