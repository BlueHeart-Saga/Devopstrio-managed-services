export type CloudProviderSlug = "aws" | "azure" | "gcp" | "hybrid-cloud" | "multi-cloud";

/**
 * Canonical flat root slugs (/<new-slug>) for active /managed-services/<old> pages (#7-#47 + 3 Option A services).
 */
export const FLAT_MANAGED_SERVICE_SLUGS: Record<string, string> = {
  "managed-it-services": "it-managed-services",
  "it-strategy-consulting": "it-strategy-consulting-managed-services",
  "it-support-services": "it-support-managed-services",
  "outsourced-it-support": "outsourced-it-support-managed-services",
  "co-managed-it-services": "co-managed-it-managed-services",
  "device-lifecycle-management": "device-lifecycle-managed-services",
  "remote-monitoring-management": "remote-monitoring-managed-services",
  "microsoft-365-management": "microsoft-365-managed-services",
  "cloud-managed-services": "cloud-managed-services",
  "cloud-consulting": "cloud-consulting-managed-services",
  "cloud-strategy": "cloud-strategy-managed-services",
  "cloud-architecture-review": "cloud-architecture-review-managed-services",
  "cloud-tco-assessment": "cloud-tco-assessment-managed-services",
  "cloud-migration": "cloud-migration-managed-services",
  "application-modernisation": "application-modernisation-managed-services",
  "cloud-governance": "cloud-governance-managed-services",
  "managed-finops": "finops-managed-services",
  "cloud-cost-optimization": "cloud-cost-optimization-managed-services",
  "managed-devops": "devops-managed-services",
  "platform-engineering": "platform-engineering-managed-services",
  "kubernetes-management": "kubernetes-managed-services",
  "cicd-pipeline-management": "ci-cd-pipeline-managed-services",
  "infrastructure-as-code": "infrastructure-as-code-managed-services",
  "sre-observability": "sre-observability-managed-services",
  "cloud-observability": "cloud-observability-managed-services",
  "managed-ai-operations": "ai-operations-managed-services",
  "managed-cybersecurity": "cybersecurity-managed-services",
  "managed-security-services": "security-managed-services",
  "managed-detection-response": "detection-response-managed-services",
  "cyber-essentials-certification": "cyber-essentials-certification-managed-services",
  "vulnerability-management": "vulnerability-managed-services",
  "cloud-security": "cloud-security-managed-services",
  "managed-infrastructure-services": "infrastructure-managed-services",
  "server-management": "server-managed-services",
  "network-management": "network-managed-services",
  "cloud-infrastructure-management": "cloud-infrastructure-managed-services",
  "database-management": "database-managed-services",
  "cloud-data-platform-management": "cloud-data-platform-managed-services",
  "backup-disaster-recovery": "backup-disaster-recovery-managed-services",
  "disaster-recovery-as-a-service": "draas-managed-services",
  "managed-hosting": "hosting-managed-services",
  // 3 newly added dedicated pages (Option A)
  "endpoint-security": "endpoint-security-managed-services",
  "zero-trust-security": "zero-trust-security-managed-services",
  "compliance-and-audits": "compliance-and-audits-managed-services",
};

/**
 * Legacy /managed-services/<slug> pages that 301 directly to dedicated cloud sub-service flat slugs.
 */
export const LEGACY_MANAGED_TO_FLAT_SLUGS: Record<string, string> = {
  "azure-managed-services": "azure-managed-services",
  "aws-managed-services": "aws-managed-services",
  "google-cloud-managed-services": "gcp-managed-services",
  "azure-virtual-desktop": "azure-virtual-desktop-managed-services",
  "azure-cloud-migration": "azure-cloud-migration-managed-services",
  "azure-consulting-services": "azure-consulting-managed-services",
  "azure-finops-optimization": "azure-cost-optimization-managed-services",
  "azure-kubernetes-aks": "azure-kubernetes-managed-services",
  "azure-security-governance": "azure-security-managed-services",
};

/**
 * Canonical flat root slugs (/<new-slug>) for cloud provider sub-services (#48-#140).
 */
export const FLAT_CLOUD_SERVICE_SLUGS: Record<CloudProviderSlug, Record<string, string>> = {
  aws: {
    "managed-services": "aws-managed-services",
    "consulting-services": "aws-consulting-managed-services",
    "architecture-advisory": "aws-architecture-advisory-managed-services",
    "cost-optimization": "aws-cost-optimization-managed-services",
    "finops-services": "aws-finops-managed-services",
    "infrastructure-management": "aws-infrastructure-managed-services",
    "network-management": "aws-network-managed-services",
    "cloud-migration": "aws-cloud-migration-managed-services",
    "application-modernisation": "aws-application-modernisation-managed-services",
    "security-management": "aws-security-managed-services",
    "threat-detection": "aws-threat-detection-managed-services",
    "governance": "aws-governance-managed-services",
    "devops-management": "aws-devops-managed-services",
    "ci-cd-pipelines": "aws-ci-cd-pipelines-managed-services",
    "infrastructure-as-code": "aws-infrastructure-as-code-managed-services",
    "kubernetes-management": "aws-kubernetes-managed-services",
    "container-management": "aws-container-managed-services",
    "database-management": "aws-database-managed-services",
    "aurora-management": "aws-aurora-managed-services",
    "backup-disaster-recovery": "aws-backup-disaster-recovery-managed-services",
    "disaster-recovery": "aws-disaster-recovery-managed-services",
    "hybrid-cloud-management": "aws-hybrid-cloud-managed-services",
    "outposts-operations": "aws-outposts-operations-managed-services",
  },
  azure: {
    "managed-services": "azure-managed-services",
    "consulting-services": "azure-consulting-managed-services",
    "cloud-strategy-advisory": "azure-cloud-strategy-advisory-managed-services",
    "cost-optimization": "azure-cost-optimization-managed-services",
    "finops-services": "azure-finops-managed-services",
    "infrastructure-management": "azure-infrastructure-managed-services",
    "network-operations": "azure-network-operations-managed-services",
    "cloud-migration": "azure-cloud-migration-managed-services",
    "application-modernisation": "azure-application-modernisation-managed-services",
    "security-management": "azure-security-managed-services",
    "sentinel-managed-siem": "azure-sentinel-siem-managed-services",
    "governance": "azure-governance-managed-services",
    "devops-management": "azure-devops-managed-services",
    "platform-engineering": "azure-platform-engineering-managed-services",
    "kubernetes-management": "azure-kubernetes-managed-services",
    "virtual-desktop": "azure-virtual-desktop-managed-services",
    "database-management": "azure-database-managed-services",
    "data-platform-management": "azure-data-platform-managed-services",
    "backup-disaster-recovery": "azure-backup-disaster-recovery-managed-services",
    "disaster-recovery": "azure-disaster-recovery-managed-services",
    "hybrid-cloud-management": "azure-hybrid-cloud-managed-services",
    "arc-management": "azure-arc-managed-services",
  },
  gcp: {
    "managed-services": "gcp-managed-services",
    "consulting-services": "gcp-consulting-managed-services",
    "architecture-advisory": "gcp-architecture-advisory-managed-services",
    "cost-optimization": "gcp-cost-optimization-managed-services",
    "finops-services": "gcp-finops-managed-services",
    "infrastructure-management": "gcp-infrastructure-managed-services",
    "network-management": "gcp-network-managed-services",
    "cloud-migration": "gcp-cloud-migration-managed-services",
    "application-modernisation": "gcp-application-modernisation-managed-services",
    "security-management": "gcp-security-managed-services",
    "governance": "gcp-governance-managed-services",
    "devops-management": "gcp-devops-managed-services",
    "ci-cd-pipelines": "gcp-ci-cd-pipelines-managed-services",
    "automation": "gcp-automation-managed-services",
    "kubernetes-management": "gcp-kubernetes-managed-services",
    "database-management": "gcp-database-managed-services",
    "alloydb-management": "gcp-alloydb-managed-services",
    "bigquery-management": "gcp-bigquery-managed-services",
    "backup-disaster-recovery": "gcp-backup-disaster-recovery-managed-services",
    "disaster-recovery": "gcp-disaster-recovery-managed-services",
    "hybrid-cloud-management": "gcp-hybrid-cloud-managed-services",
    "gke-enterprise-hybrid": "gcp-gke-enterprise-hybrid-managed-services",
  },
  "hybrid-cloud": {
    "managed-services": "hybrid-cloud-managed-services",
    "consulting-services": "hybrid-cloud-consulting-managed-services",
    "workload-placement": "hybrid-cloud-workload-placement-managed-services",
    "infrastructure-management": "hybrid-cloud-infrastructure-managed-services",
    "interconnect-management": "hybrid-cloud-interconnect-managed-services",
    "cloud-migration": "hybrid-cloud-migration-managed-services",
    "security-management": "hybrid-cloud-security-managed-services",
    "zero-trust-security": "hybrid-cloud-zero-trust-security-managed-services",
    "identity-management": "hybrid-cloud-identity-managed-services",
    "network-management": "hybrid-cloud-network-managed-services",
    "sd-wan-management": "hybrid-cloud-sd-wan-managed-services",
    "backup-disaster-recovery": "hybrid-cloud-backup-disaster-recovery-managed-services",
    "disaster-recovery-as-a-service": "hybrid-cloud-draas-managed-services",
    "cost-optimization": "hybrid-cloud-cost-optimization-managed-services",
    "tco-assessment": "hybrid-cloud-tco-assessment-managed-services",
  },
  "multi-cloud": {
    "managed-services": "multi-cloud-managed-services",
    "governance": "multi-cloud-governance-managed-services",
    "consulting-services": "multi-cloud-consulting-managed-services",
    "architecture": "multi-cloud-architecture-managed-services",
    "strategy": "multi-cloud-strategy-managed-services",
    "cost-optimization": "multi-cloud-cost-optimization-managed-services",
    "finops-services": "multi-cloud-finops-managed-services",
    "kubernetes-management": "multi-cloud-kubernetes-managed-services",
    "platform-engineering": "multi-cloud-platform-engineering-managed-services",
    "monitoring-observability": "multi-cloud-monitoring-observability-managed-services",
    "observability": "multi-cloud-observability-managed-services",
  },
};

export type FlatRouteTarget =
  | { kind: "managed"; serviceSlug: string }
  | { kind: "cloud"; provider: CloudProviderSlug; serviceSlug: string };

const REVERSE_FLAT_MAP: Record<string, FlatRouteTarget> = (() => {
  const map: Record<string, FlatRouteTarget> = {};
  for (const [serviceSlug, flatSlug] of Object.entries(FLAT_MANAGED_SERVICE_SLUGS)) {
    map[flatSlug] = { kind: "managed", serviceSlug };
  }
  for (const [provider, entries] of Object.entries(FLAT_CLOUD_SERVICE_SLUGS) as [
    CloudProviderSlug,
    Record<string, string>,
  ][]) {
    for (const [serviceSlug, flatSlug] of Object.entries(entries)) {
      map[flatSlug] = { kind: "cloud", provider, serviceSlug };
    }
  }
  return map;
})();

/** Resolve a root-level flat slug (e.g. "it-managed-services") back to its backing service item. */
export function resolveFlatSlug(flatSlug: string): FlatRouteTarget | null {
  return REVERSE_FLAT_MAP[flatSlug] ?? null;
}

/** All 137 root-level flat service slugs. */
export function getAllFlatSlugs(): string[] {
  return Object.keys(REVERSE_FLAT_MAP);
}

/** Return the showcased canonical URL path for a managed service slug (e.g. "/it-managed-services"). */
export function serviceHref(oldSlug: string): string {
  const flat = FLAT_MANAGED_SERVICE_SLUGS[oldSlug] ?? LEGACY_MANAGED_TO_FLAT_SLUGS[oldSlug];
  return flat ? `/${flat}` : `/managed-services/${oldSlug}`;
}

/** Return the showcased canonical URL path for a cloud sub-service (e.g. "/aws-consulting-managed-services"). */
export function cloudServiceHref(providerSlug: string, oldSlug: string): string {
  const providerMap = FLAT_CLOUD_SERVICE_SLUGS[providerSlug as CloudProviderSlug];
  const flat = providerMap?.[oldSlug];
  return flat ? `/${flat}` : `/${providerSlug}/${oldSlug}`;
}
