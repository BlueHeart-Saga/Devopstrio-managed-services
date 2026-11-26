/**
 * Legacy /managed-services/<slug> pages that 301 to the dedicated cloud routes
 * (see redirects() in next.config.mjs). Keep them out of the sitemap and out of
 * "related services" cards so we never link to a redirect.
 */
export const REDIRECTING_SERVICE_SLUGS = new Set([
  "azure-managed-services",
  "aws-managed-services",
  "google-cloud-managed-services",
  "azure-virtual-desktop",
  "azure-cloud-migration",
  "azure-consulting-services",
  "azure-security-governance",
  "azure-kubernetes-aks",
  "azure-finops-optimization",
]);
