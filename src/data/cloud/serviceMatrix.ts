/**
 * Single source of truth linking cloud-agnostic service pages
 * (/managed-services/<general>) to each cloud's dedicated page (/<cloud>/<slug>).
 *
 * Used by:
 *  - the hub grid on /managed-services/cloud-managed-services
 *  - the "Choose your cloud" strip on each general page
 *  - the "Across all clouds" back-link on each cloud service page
 */

export type CloudSlug = "azure" | "aws" | "gcp" | "hybrid-cloud" | "multi-cloud";

export interface MatrixRow {
  label: string;
  /** Cloud-agnostic page slug under /managed-services, if one exists. */
  general?: string;
  slugs: Partial<Record<CloudSlug, string>>;
}

export interface MatrixGroup {
  group: string;
  rows: MatrixRow[];
}

export const SERVICE_MATRIX: MatrixGroup[] = [
  {
    group: "Operations",
    rows: [
      { label: "Managed Services", general: "cloud-managed-services", slugs: { azure: "managed-services", aws: "managed-services", gcp: "managed-services", "hybrid-cloud": "managed-services", "multi-cloud": "managed-services" } },
      { label: "Infrastructure Management", general: "cloud-infrastructure-management", slugs: { azure: "infrastructure-management", aws: "infrastructure-management", gcp: "infrastructure-management", "hybrid-cloud": "infrastructure-management" } },
      { label: "Networking", general: "network-management", slugs: { azure: "network-operations", aws: "network-management", gcp: "network-management", "hybrid-cloud": "network-management" } },
      { label: "Monitoring", general: "sre-observability", slugs: { "multi-cloud": "monitoring-observability" } },
      { label: "Observability", general: "cloud-observability", slugs: { "multi-cloud": "observability" } },
    ],
  },
  {
    group: "Advisory",
    rows: [
      { label: "Consulting", general: "cloud-consulting", slugs: { azure: "consulting-services", aws: "consulting-services", gcp: "consulting-services", "hybrid-cloud": "consulting-services", "multi-cloud": "consulting-services" } },
      { label: "Cloud Strategy", general: "cloud-strategy", slugs: { azure: "cloud-strategy-advisory", "multi-cloud": "strategy" } },
      { label: "Architecture", general: "cloud-architecture-review", slugs: { aws: "architecture-advisory", gcp: "architecture-advisory", "multi-cloud": "architecture" } },
      { label: "Workload Placement", slugs: { "hybrid-cloud": "workload-placement" } },
    ],
  },
  {
    group: "Cost",
    rows: [
      { label: "Cost Optimization", general: "cloud-cost-optimization", slugs: { azure: "cost-optimization", aws: "cost-optimization", gcp: "cost-optimization", "multi-cloud": "cost-optimization" } },
      { label: "FinOps", general: "managed-finops", slugs: { azure: "finops-services", aws: "finops-services", gcp: "finops-services", "hybrid-cloud": "cost-optimization", "multi-cloud": "finops-services" } },
      { label: "TCO Assessment", general: "cloud-tco-assessment", slugs: { "hybrid-cloud": "tco-assessment" } },
    ],
  },
  {
    group: "Migration",
    rows: [
      { label: "Cloud Migration", general: "cloud-migration", slugs: { azure: "cloud-migration", aws: "cloud-migration", gcp: "cloud-migration", "hybrid-cloud": "cloud-migration" } },
      { label: "Application Modernisation", general: "application-modernisation", slugs: { azure: "application-modernisation", aws: "application-modernisation", gcp: "application-modernisation" } },
    ],
  },
  {
    group: "Security",
    rows: [
      { label: "Security Management", general: "cloud-security", slugs: { azure: "security-management", aws: "security-management", gcp: "security-management", "hybrid-cloud": "security-management" } },
      { label: "Threat Detection", general: "managed-detection-response", slugs: { azure: "sentinel-managed-siem", aws: "threat-detection" } },
      { label: "Governance", general: "cloud-governance", slugs: { azure: "governance", aws: "governance", gcp: "governance", "multi-cloud": "governance" } },
      { label: "Zero Trust", slugs: { "hybrid-cloud": "zero-trust-security" } },
      { label: "Identity", slugs: { "hybrid-cloud": "identity-management" } },
    ],
  },
  {
    group: "DevOps and Platforms",
    rows: [
      { label: "DevOps", general: "managed-devops", slugs: { azure: "devops-management", aws: "devops-management", gcp: "devops-management" } },
      { label: "CI/CD Pipelines", general: "cicd-pipeline-management", slugs: { aws: "ci-cd-pipelines", gcp: "ci-cd-pipelines" } },
      { label: "Infrastructure as Code", general: "infrastructure-as-code", slugs: { aws: "infrastructure-as-code", gcp: "automation" } },
      { label: "Platform Engineering", general: "platform-engineering", slugs: { azure: "platform-engineering", "multi-cloud": "platform-engineering" } },
      { label: "Kubernetes", general: "kubernetes-management", slugs: { azure: "kubernetes-management", aws: "kubernetes-management", gcp: "kubernetes-management", "multi-cloud": "kubernetes-management" } },
      { label: "Containers", slugs: { aws: "container-management" } },
      { label: "Virtual Desktop", slugs: { azure: "virtual-desktop" } },
    ],
  },
  {
    group: "Data",
    rows: [
      { label: "Databases", general: "database-management", slugs: { azure: "database-management", aws: "database-management", gcp: "database-management" } },
      { label: "Specialist Databases", slugs: { aws: "aurora-management", gcp: "alloydb-management" } },
      { label: "Data Platforms", general: "cloud-data-platform-management", slugs: { azure: "data-platform-management", gcp: "bigquery-management" } },
    ],
  },
  {
    group: "Resilience",
    rows: [
      { label: "Backup", general: "backup-disaster-recovery", slugs: { azure: "backup-disaster-recovery", aws: "backup-disaster-recovery", gcp: "backup-disaster-recovery", "hybrid-cloud": "backup-disaster-recovery" } },
      { label: "Disaster Recovery", general: "disaster-recovery-as-a-service", slugs: { azure: "disaster-recovery", aws: "disaster-recovery", gcp: "disaster-recovery", "hybrid-cloud": "disaster-recovery-as-a-service" } },
    ],
  },
  {
    group: "Hybrid and Edge",
    rows: [
      { label: "Hybrid Management", slugs: { azure: "hybrid-cloud-management", aws: "hybrid-cloud-management", gcp: "hybrid-cloud-management" } },
      { label: "Edge and On-Premises", slugs: { azure: "arc-management", aws: "outposts-operations", gcp: "gke-enterprise-hybrid", "hybrid-cloud": "interconnect-management" } },
      { label: "SD-WAN", slugs: { "hybrid-cloud": "sd-wan-management" } },
    ],
  },
];

const ALL_ROWS = SERVICE_MATRIX.flatMap((g) => g.rows);

/** Cloud pages for a general page (from its first matching row). */
export function cloudPagesForGeneral(general: string): MatrixRow | undefined {
  return ALL_ROWS.find((r) => r.general === general);
}

/** The general page a cloud service page belongs to, if any. */
export function generalForCloudService(cloud: string, slug: string): string | undefined {
  return ALL_ROWS.find((r) => r.general && r.slugs[cloud as CloudSlug] === slug)?.general;
}
