#!/usr/bin/env node
/**
 * Writes src/data/generated/lastmod.json: for each group of sitemap pages, the date of
 * the last git commit that touched the files that page group's content comes from.
 *
 * The sitemap uses these dates as <lastmod> so it reflects real content changes instead
 * of the deploy time (Google ignores lastmod values that change on every build).
 *
 * Runs before `next build` / `next dev` (npm pre-scripts). Needs full git history
 * (CI checks out with fetch-depth: 0). If git or history is unavailable it writes {}
 * and the sitemap simply leaves lastmod out, which Google treats as "unknown".
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const OUT = path.join(process.cwd(), "src/data/generated/lastmod.json");

const cloudFiles = {
  azure: "src/data/cloud/azureServices.tsx",
  aws: "src/data/cloud/awsServices.tsx",
  gcp: "src/data/cloud/gcpServices.tsx",
  "hybrid-cloud": "src/data/cloud/hybridServices.tsx",
  "multi-cloud": "src/data/cloud/multiCloudServices.tsx",
};

/** Sitemap key -> files/folders whose changes alter that page's main content. */
const GROUPS = {
  "page:/": ["src/app/page.tsx", "src/components/home"],
  "page:/pricing": ["src/app/pricing/page.tsx", "src/components/pricing", "src/data/pricingData.tsx", "src/lib/msp-pricing.json"],
  "page:/pricing/it-support-london-pricing": ["src/app/pricing/it-support-london-pricing"],
  "page:/managed-services": ["src/app/managed-services", "src/data/managedServicesHub.tsx"],
  "page:/industries": ["src/app/industries/page.tsx", "src/data/industriesData.tsx"],
  "page:/locations": ["src/app/locations/page.tsx", "src/data/locationsData.tsx", "src/data/localCities.tsx", "src/data/localCountries.tsx"],
  "page:/service-finder": ["src/app/service-finder"],
  "page:/request-consultation": ["src/app/request-consultation", "src/components/consultation"],
  "page:/request-it-assessment": ["src/app/request-it-assessment"],
  "page:/service-level-agreements": ["src/app/service-level-agreements"],
  "page:/how-we-work": ["src/app/how-we-work"],
  "page:/case-studies": ["src/app/case-studies", "src/data/caseStudiesData.tsx"],
  "page:/about": ["src/app/about", "src/components/about"],
  "page:/contact": ["src/app/contact", "src/components/contact"],
  "page:/sitemap": ["src/app/sitemap", "src/components/sitemap"],
  "page:/privacy-policy": ["src/app/privacy-policy"],
  "page:/cookie-policy": ["src/app/cookie-policy"],
  "page:/terms-of-service": ["src/app/terms-of-service"],
  "page:/disclaimer": ["src/app/disclaimer"],
  "page:/gdpr": ["src/app/gdpr"],
  services: ["src/app/[slug]", "src/components/services", "src/data/servicesData.tsx"],
  industry: ["src/app/industries/[slug]", "src/components/industries", "src/data/industriesData.tsx"],
  location: ["src/app/locations/[slug]", "src/components/locations", "src/data/locationsData.tsx"],
  local: ["src/app/locations/[slug]", "src/components/locations", "src/data/localPages.ts", "src/data/localSeo.ts",
    "src/data/localSeoOverrides.ts", "src/data/localServiceCopy.tsx", "src/data/localCities.tsx"],
  country: ["src/app/locations/[slug]", "src/components/locations", "src/data/localCountries.tsx", "src/data/localCities.tsx"],
  ...Object.fromEntries(
    Object.entries(cloudFiles).flatMap(([provider, file]) => [
      [`provider:${provider}`, [`src/app/${provider}/page.tsx`, "src/components/cloud", "src/data/cloud/cloudProviders.tsx", file]],
      [`cloud:${provider}`, [`src/app/${provider}/[slug]`, "src/app/[slug]", "src/components/cloud", file]],
    ]),
  ),
};

function git(args) {
  return execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
}

const result = {};
try {
  if (git(["rev-parse", "--is-shallow-repository"]) === "true") {
    console.warn("[lastmod] shallow git clone: sitemap lastmod dates left out (use fetch-depth: 0)");
  } else {
    for (const [key, paths] of Object.entries(GROUPS)) {
      const date = git(["log", "-1", "--format=%cI", "--", ...paths]);
      if (date) result[key] = date;
    }
  }
} catch {
  console.warn("[lastmod] git unavailable: sitemap lastmod dates left out");
}

mkdirSync(path.dirname(OUT), { recursive: true });
writeFileSync(OUT, JSON.stringify(result, null, 2) + "\n");
console.log(`[lastmod] wrote ${Object.keys(result).length} dates to ${path.relative(process.cwd(), OUT)}`);
