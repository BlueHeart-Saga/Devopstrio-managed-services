/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // SEO: send <title>, meta description, canonical, Open Graph etc. inside <head>
  // (blocking, not streamed into <body>) for search engines, social previews and AI crawlers.
  htmlLimitedBots:
    /Googlebot|Google-InspectionTool|Storebot-Google|AdsBot-Google|Mediapartners-Google|bingbot|BingPreview|msnbot|Slurp|DuckDuckBot|Baiduspider|YandexBot|Applebot|PetalBot|SeznamBot|facebookexternalhit|Facebot|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp|TelegramBot|Pinterest|redditbot|Embedly|SkypeUriPreview|GPTBot|ChatGPT-User|OAI-SearchBot|ClaudeBot|Claude-User|Claude-SearchBot|PerplexityBot|Amazonbot|CCBot|Bytespider|AhrefsBot|SemrushBot|Screaming Frog|Lighthouse|Chrome-Lighthouse/i,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "devopstrio.co.uk",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "mediahub-backend-docker-hgh6hzgacraqbhb2.southindia-01.azurewebsites.net",
      },
      {
        protocol: "https",
        hostname: "marketingstorein.blob.core.windows.net",
      },
    ],
  },
  async redirects() {
    return [
      // ─── Existing Legacy & Location 301 Redirects (updated destinations) ───
      {
        source: '/managed-services/azure',
        destination: '/azure',
        permanent: true,
      },
      {
        source: '/managed-services/aws',
        destination: '/aws',
        permanent: true,
      },
      {
        source: '/managed-services/gcp',
        destination: '/gcp',
        permanent: true,
      },
      {
        source: '/managed-services/hybrid-cloud',
        destination: '/hybrid-cloud',
        permanent: true,
      },
      {
        source: '/managed-services/multi-cloud',
        destination: '/multi-cloud',
        permanent: true,
      },
      {
        source: '/managed-services/managed-cloud',
        destination: '/cloud-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/azure/virtual-desktop',
        destination: '/azure-virtual-desktop-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/azure/azure-virtual-desktop',
        destination: '/azure-virtual-desktop-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/azure/cloud-migration',
        destination: '/azure-cloud-migration-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/azure/consulting',
        destination: '/azure-consulting-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/azure/azure-consulting-services',
        destination: '/azure-consulting-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/azure/finops',
        destination: '/azure-cost-optimization-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/azure/aks',
        destination: '/azure-kubernetes-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/azure/security',
        destination: '/azure-security-managed-services',
        permanent: true,
      },
      {
        source: '/cloud-services/azure',
        destination: '/azure-managed-services',
        permanent: true,
      },
      {
        source: '/cloud-services/azure/azure-virtual-desktop',
        destination: '/azure-virtual-desktop-managed-services',
        permanent: true,
      },
      {
        source: '/cloud-services/cloud-migration-services',
        destination: '/azure-cloud-migration-managed-services',
        permanent: true,
      },
      {
        source: '/cloud-services/cloud-consulting-services',
        destination: '/azure-consulting-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/it-helpdesk-support',
        destination: '/it-support-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/ai-infrastructure',
        destination: '/ai-operations-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/ai-model-monitoring',
        destination: '/ai-operations-managed-services',
        permanent: true,
      },
      {
        source: '/consulting/:path*',
        destination: '/request-consultation',
        permanent: true,
      },
      {
        source: '/technical-support/:path*',
        destination: '/it-support-managed-services',
        permanent: true,
      },
      {
        source: '/technical-support',
        destination: '/it-support-managed-services',
        permanent: true,
      },
      {
        source: '/it-support-in-london',
        destination: '/locations/it-support-london',
        permanent: true,
      },
      {
        source: '/it-support-london',
        destination: '/locations/it-support-london',
        permanent: true,
      },
      {
        source: '/it-support-london-pricing',
        destination: '/pricing/it-support-london-pricing',
        permanent: true,
      },
      {
        source: '/it-support-in-london-pricing',
        destination: '/pricing/it-support-london-pricing',
        permanent: true,
      },
      {
        source: '/it-support-mayfair',
        destination: '/locations/it-support-mayfair',
        permanent: true,
      },
      {
        source: '/it-support-in-mayfair',
        destination: '/locations/it-support-mayfair',
        permanent: true,
      },
      {
        source: '/it-support-services-in-shoreditch',
        destination: '/locations/it-support-shoreditch',
        permanent: true,
      },
      {
        source: '/it-support-shoreditch',
        destination: '/locations/it-support-shoreditch',
        permanent: true,
      },
      {
        source: '/it-support-services-in-soho',
        destination: '/locations/it-support-soho',
        permanent: true,
      },
      {
        source: '/it-support-soho',
        destination: '/locations/it-support-soho',
        permanent: true,
      },
      {
        source: '/it-support-services-in-farringdon',
        destination: '/locations/it-support-farringdon',
        permanent: true,
      },
      {
        source: '/it-support-farringdon',
        destination: '/locations/it-support-farringdon',
        permanent: true,
      },
      {
        source: '/it-support-in-clerkenwell',
        destination: '/locations/it-support-clerkenwell',
        permanent: true,
      },
      {
        source: '/it-support-clerkenwell',
        destination: '/locations/it-support-clerkenwell',
        permanent: true,
      },
      {
        source: '/it-support-in-marylebone',
        destination: '/locations/it-support-marylebone',
        permanent: true,
      },
      {
        source: '/it-support-marylebone',
        destination: '/locations/it-support-marylebone',
        permanent: true,
      },
      {
        source: '/it-support-in-fitzrovia',
        destination: '/locations/it-support-fitzrovia',
        permanent: true,
      },
      {
        source: '/it-support-fitzrovia',
        destination: '/locations/it-support-fitzrovia',
        permanent: true,
      },
      {
        source: '/it-support-in-croydon',
        destination: '/locations/it-support-croydon',
        permanent: true,
      },
      {
        source: '/it-support-croydon',
        destination: '/locations/it-support-croydon',
        permanent: true,
      },
      {
        source: '/it-support-victoria',
        destination: '/locations/it-support-victoria',
        permanent: true,
      },
      {
        source: '/it-support-hammersmith',
        destination: '/locations/it-support-hammersmith',
        permanent: true,
      },
      {
        source: '/it-support-london-bridge',
        destination: '/locations/it-support-london-bridge',
        permanent: true,
      },
      {
        source: '/managed-it-services',
        destination: '/it-managed-services',
        permanent: true,
      },
      {
        source: '/managed-it-support-services',
        destination: '/it-support-managed-services',
        permanent: true,
      },
      {
        source: '/managed-server-services',
        destination: '/server-managed-services',
        permanent: true,
      },
      {
        source: '/managed-infrastructure-services',
        destination: '/infrastructure-as-code-managed-services',
        permanent: true,
      },
      {
        source: '/cloud-and-infrastructure-services',
        destination: '/azure',
        permanent: true,
      },
      {
        source: '/managed-cybersecurity-services',
        destination: '/cybersecurity-managed-services',
        permanent: true,
      },
      {
        source: '/managed-security-services-london',
        destination: '/cybersecurity-managed-services',
        permanent: true,
      },
      {
        source: '/managed-security-services-uk',
        destination: '/cybersecurity-managed-services',
        permanent: true,
      },
      {
        source: '/mdr-services-london',
        destination: '/detection-response-managed-services',
        permanent: true,
      },
      {
        source: '/cyber-security-services',
        destination: '/cybersecurity-managed-services',
        permanent: true,
      },
      {
        source: '/cyber-security-services-london',
        destination: '/cybersecurity-managed-services',
        permanent: true,
      },
      {
        source: '/cloud-services/managed-hosting',
        destination: '/hosting-managed-services',
        permanent: true,
      },
      {
        source: '/remote-it-support',
        destination: '/it-support-managed-services',
        permanent: true,
      },
      {
        source: '/onsite-it-support',
        destination: '/it-support-managed-services',
        permanent: true,
      },
      {
        source: '/co-managed-it-support',
        destination: '/it-support-managed-services',
        permanent: true,
      },
      {
        source: '/it-helpdesk-services',
        destination: '/it-support-managed-services',
        permanent: true,
      },
      {
        source: '/it-strategy-consulting-london',
        destination: '/request-consultation',
        permanent: true,
      },
      // ─── Old Service & Cloud Sub-Page URLs -> Flat Canonical URLs ───
      {
        source: '/managed-services/managed-it-services',
        destination: '/it-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/it-strategy-consulting',
        destination: '/it-strategy-consulting-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/it-support-services',
        destination: '/it-support-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/outsourced-it-support',
        destination: '/outsourced-it-support-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/co-managed-it-services',
        destination: '/co-managed-it-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/device-lifecycle-management',
        destination: '/device-lifecycle-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/remote-monitoring-management',
        destination: '/remote-monitoring-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/microsoft-365-management',
        destination: '/microsoft-365-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/cloud-managed-services',
        destination: '/cloud-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/cloud-consulting',
        destination: '/cloud-consulting-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/cloud-strategy',
        destination: '/cloud-strategy-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/cloud-architecture-review',
        destination: '/cloud-architecture-review-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/cloud-tco-assessment',
        destination: '/cloud-tco-assessment-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/cloud-migration',
        destination: '/cloud-migration-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/application-modernisation',
        destination: '/application-modernisation-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/cloud-governance',
        destination: '/cloud-governance-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/managed-finops',
        destination: '/finops-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/cloud-cost-optimization',
        destination: '/cloud-cost-optimization-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/managed-devops',
        destination: '/devops-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/platform-engineering',
        destination: '/platform-engineering-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/kubernetes-management',
        destination: '/kubernetes-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/cicd-pipeline-management',
        destination: '/ci-cd-pipeline-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/infrastructure-as-code',
        destination: '/infrastructure-as-code-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/sre-observability',
        destination: '/sre-observability-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/cloud-observability',
        destination: '/cloud-observability-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/managed-ai-operations',
        destination: '/ai-operations-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/managed-cybersecurity',
        destination: '/cybersecurity-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/managed-security-services',
        destination: '/security-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/managed-detection-response',
        destination: '/detection-response-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/cyber-essentials-certification',
        destination: '/cyber-essentials-certification-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/vulnerability-management',
        destination: '/vulnerability-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/cloud-security',
        destination: '/cloud-security-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/managed-infrastructure-services',
        destination: '/infrastructure-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/server-management',
        destination: '/server-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/network-management',
        destination: '/network-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/cloud-infrastructure-management',
        destination: '/cloud-infrastructure-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/database-management',
        destination: '/database-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/cloud-data-platform-management',
        destination: '/cloud-data-platform-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/backup-disaster-recovery',
        destination: '/backup-disaster-recovery-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/disaster-recovery-as-a-service',
        destination: '/draas-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/managed-hosting',
        destination: '/hosting-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/endpoint-security',
        destination: '/endpoint-security-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/zero-trust-security',
        destination: '/zero-trust-security-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/compliance-and-audits',
        destination: '/compliance-and-audits-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/azure-managed-services',
        destination: '/azure-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/aws-managed-services',
        destination: '/aws-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/google-cloud-managed-services',
        destination: '/gcp-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/azure-virtual-desktop',
        destination: '/azure-virtual-desktop-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/azure-cloud-migration',
        destination: '/azure-cloud-migration-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/azure-consulting-services',
        destination: '/azure-consulting-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/azure-finops-optimization',
        destination: '/azure-cost-optimization-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/azure-kubernetes-aks',
        destination: '/azure-kubernetes-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/azure-security-governance',
        destination: '/azure-security-managed-services',
        permanent: true,
      },
      {
        source: '/aws/managed-services',
        destination: '/aws-managed-services',
        permanent: true,
      },
      {
        source: '/aws/consulting-services',
        destination: '/aws-consulting-managed-services',
        permanent: true,
      },
      {
        source: '/aws/architecture-advisory',
        destination: '/aws-architecture-advisory-managed-services',
        permanent: true,
      },
      {
        source: '/aws/cost-optimization',
        destination: '/aws-cost-optimization-managed-services',
        permanent: true,
      },
      {
        source: '/aws/finops-services',
        destination: '/aws-finops-managed-services',
        permanent: true,
      },
      {
        source: '/aws/infrastructure-management',
        destination: '/aws-infrastructure-managed-services',
        permanent: true,
      },
      {
        source: '/aws/network-management',
        destination: '/aws-network-managed-services',
        permanent: true,
      },
      {
        source: '/aws/cloud-migration',
        destination: '/aws-cloud-migration-managed-services',
        permanent: true,
      },
      {
        source: '/aws/application-modernisation',
        destination: '/aws-application-modernisation-managed-services',
        permanent: true,
      },
      {
        source: '/aws/security-management',
        destination: '/aws-security-managed-services',
        permanent: true,
      },
      {
        source: '/aws/threat-detection',
        destination: '/aws-threat-detection-managed-services',
        permanent: true,
      },
      {
        source: '/aws/governance',
        destination: '/aws-governance-managed-services',
        permanent: true,
      },
      {
        source: '/aws/devops-management',
        destination: '/aws-devops-managed-services',
        permanent: true,
      },
      {
        source: '/aws/ci-cd-pipelines',
        destination: '/aws-ci-cd-pipelines-managed-services',
        permanent: true,
      },
      {
        source: '/aws/infrastructure-as-code',
        destination: '/aws-infrastructure-as-code-managed-services',
        permanent: true,
      },
      {
        source: '/aws/kubernetes-management',
        destination: '/aws-kubernetes-managed-services',
        permanent: true,
      },
      {
        source: '/aws/container-management',
        destination: '/aws-container-managed-services',
        permanent: true,
      },
      {
        source: '/aws/database-management',
        destination: '/aws-database-managed-services',
        permanent: true,
      },
      {
        source: '/aws/aurora-management',
        destination: '/aws-aurora-managed-services',
        permanent: true,
      },
      {
        source: '/aws/backup-disaster-recovery',
        destination: '/aws-backup-disaster-recovery-managed-services',
        permanent: true,
      },
      {
        source: '/aws/disaster-recovery',
        destination: '/aws-disaster-recovery-managed-services',
        permanent: true,
      },
      {
        source: '/aws/hybrid-cloud-management',
        destination: '/aws-hybrid-cloud-managed-services',
        permanent: true,
      },
      {
        source: '/aws/outposts-operations',
        destination: '/aws-outposts-operations-managed-services',
        permanent: true,
      },
      {
        source: '/azure/managed-services',
        destination: '/azure-managed-services',
        permanent: true,
      },
      {
        source: '/azure/consulting-services',
        destination: '/azure-consulting-managed-services',
        permanent: true,
      },
      {
        source: '/azure/cloud-strategy-advisory',
        destination: '/azure-cloud-strategy-advisory-managed-services',
        permanent: true,
      },
      {
        source: '/azure/cost-optimization',
        destination: '/azure-cost-optimization-managed-services',
        permanent: true,
      },
      {
        source: '/azure/finops-services',
        destination: '/azure-finops-managed-services',
        permanent: true,
      },
      {
        source: '/azure/infrastructure-management',
        destination: '/azure-infrastructure-managed-services',
        permanent: true,
      },
      {
        source: '/azure/network-operations',
        destination: '/azure-network-operations-managed-services',
        permanent: true,
      },
      {
        source: '/azure/cloud-migration',
        destination: '/azure-cloud-migration-managed-services',
        permanent: true,
      },
      {
        source: '/azure/application-modernisation',
        destination: '/azure-application-modernisation-managed-services',
        permanent: true,
      },
      {
        source: '/azure/security-management',
        destination: '/azure-security-managed-services',
        permanent: true,
      },
      {
        source: '/azure/sentinel-managed-siem',
        destination: '/azure-sentinel-siem-managed-services',
        permanent: true,
      },
      {
        source: '/azure/governance',
        destination: '/azure-governance-managed-services',
        permanent: true,
      },
      {
        source: '/azure/devops-management',
        destination: '/azure-devops-managed-services',
        permanent: true,
      },
      {
        source: '/azure/platform-engineering',
        destination: '/azure-platform-engineering-managed-services',
        permanent: true,
      },
      {
        source: '/azure/kubernetes-management',
        destination: '/azure-kubernetes-managed-services',
        permanent: true,
      },
      {
        source: '/azure/virtual-desktop',
        destination: '/azure-virtual-desktop-managed-services',
        permanent: true,
      },
      {
        source: '/azure/database-management',
        destination: '/azure-database-managed-services',
        permanent: true,
      },
      {
        source: '/azure/data-platform-management',
        destination: '/azure-data-platform-managed-services',
        permanent: true,
      },
      {
        source: '/azure/backup-disaster-recovery',
        destination: '/azure-backup-disaster-recovery-managed-services',
        permanent: true,
      },
      {
        source: '/azure/disaster-recovery',
        destination: '/azure-disaster-recovery-managed-services',
        permanent: true,
      },
      {
        source: '/azure/hybrid-cloud-management',
        destination: '/azure-hybrid-cloud-managed-services',
        permanent: true,
      },
      {
        source: '/azure/arc-management',
        destination: '/azure-arc-managed-services',
        permanent: true,
      },
      {
        source: '/gcp/managed-services',
        destination: '/gcp-managed-services',
        permanent: true,
      },
      {
        source: '/gcp/consulting-services',
        destination: '/gcp-consulting-managed-services',
        permanent: true,
      },
      {
        source: '/gcp/architecture-advisory',
        destination: '/gcp-architecture-advisory-managed-services',
        permanent: true,
      },
      {
        source: '/gcp/cost-optimization',
        destination: '/gcp-cost-optimization-managed-services',
        permanent: true,
      },
      {
        source: '/gcp/finops-services',
        destination: '/gcp-finops-managed-services',
        permanent: true,
      },
      {
        source: '/gcp/infrastructure-management',
        destination: '/gcp-infrastructure-managed-services',
        permanent: true,
      },
      {
        source: '/gcp/network-management',
        destination: '/gcp-network-managed-services',
        permanent: true,
      },
      {
        source: '/gcp/cloud-migration',
        destination: '/gcp-cloud-migration-managed-services',
        permanent: true,
      },
      {
        source: '/gcp/application-modernisation',
        destination: '/gcp-application-modernisation-managed-services',
        permanent: true,
      },
      {
        source: '/gcp/security-management',
        destination: '/gcp-security-managed-services',
        permanent: true,
      },
      {
        source: '/gcp/governance',
        destination: '/gcp-governance-managed-services',
        permanent: true,
      },
      {
        source: '/gcp/devops-management',
        destination: '/gcp-devops-managed-services',
        permanent: true,
      },
      {
        source: '/gcp/ci-cd-pipelines',
        destination: '/gcp-ci-cd-pipelines-managed-services',
        permanent: true,
      },
      {
        source: '/gcp/automation',
        destination: '/gcp-automation-managed-services',
        permanent: true,
      },
      {
        source: '/gcp/kubernetes-management',
        destination: '/gcp-kubernetes-managed-services',
        permanent: true,
      },
      {
        source: '/gcp/database-management',
        destination: '/gcp-database-managed-services',
        permanent: true,
      },
      {
        source: '/gcp/alloydb-management',
        destination: '/gcp-alloydb-managed-services',
        permanent: true,
      },
      {
        source: '/gcp/bigquery-management',
        destination: '/gcp-bigquery-managed-services',
        permanent: true,
      },
      {
        source: '/gcp/backup-disaster-recovery',
        destination: '/gcp-backup-disaster-recovery-managed-services',
        permanent: true,
      },
      {
        source: '/gcp/disaster-recovery',
        destination: '/gcp-disaster-recovery-managed-services',
        permanent: true,
      },
      {
        source: '/gcp/hybrid-cloud-management',
        destination: '/gcp-hybrid-cloud-managed-services',
        permanent: true,
      },
      {
        source: '/gcp/gke-enterprise-hybrid',
        destination: '/gcp-gke-enterprise-hybrid-managed-services',
        permanent: true,
      },
      {
        source: '/hybrid-cloud/managed-services',
        destination: '/hybrid-cloud-managed-services',
        permanent: true,
      },
      {
        source: '/hybrid-cloud/consulting-services',
        destination: '/hybrid-cloud-consulting-managed-services',
        permanent: true,
      },
      {
        source: '/hybrid-cloud/workload-placement',
        destination: '/hybrid-cloud-workload-placement-managed-services',
        permanent: true,
      },
      {
        source: '/hybrid-cloud/infrastructure-management',
        destination: '/hybrid-cloud-infrastructure-managed-services',
        permanent: true,
      },
      {
        source: '/hybrid-cloud/interconnect-management',
        destination: '/hybrid-cloud-interconnect-managed-services',
        permanent: true,
      },
      {
        source: '/hybrid-cloud/cloud-migration',
        destination: '/hybrid-cloud-migration-managed-services',
        permanent: true,
      },
      {
        source: '/hybrid-cloud/security-management',
        destination: '/hybrid-cloud-security-managed-services',
        permanent: true,
      },
      {
        source: '/hybrid-cloud/zero-trust-security',
        destination: '/hybrid-cloud-zero-trust-security-managed-services',
        permanent: true,
      },
      {
        source: '/hybrid-cloud/identity-management',
        destination: '/hybrid-cloud-identity-managed-services',
        permanent: true,
      },
      {
        source: '/hybrid-cloud/network-management',
        destination: '/hybrid-cloud-network-managed-services',
        permanent: true,
      },
      {
        source: '/hybrid-cloud/sd-wan-management',
        destination: '/hybrid-cloud-sd-wan-managed-services',
        permanent: true,
      },
      {
        source: '/hybrid-cloud/backup-disaster-recovery',
        destination: '/hybrid-cloud-backup-disaster-recovery-managed-services',
        permanent: true,
      },
      {
        source: '/hybrid-cloud/disaster-recovery-as-a-service',
        destination: '/hybrid-cloud-draas-managed-services',
        permanent: true,
      },
      {
        source: '/hybrid-cloud/cost-optimization',
        destination: '/hybrid-cloud-cost-optimization-managed-services',
        permanent: true,
      },
      {
        source: '/hybrid-cloud/tco-assessment',
        destination: '/hybrid-cloud-tco-assessment-managed-services',
        permanent: true,
      },
      {
        source: '/multi-cloud/managed-services',
        destination: '/multi-cloud-managed-services',
        permanent: true,
      },
      {
        source: '/multi-cloud/governance',
        destination: '/multi-cloud-governance-managed-services',
        permanent: true,
      },
      {
        source: '/multi-cloud/consulting-services',
        destination: '/multi-cloud-consulting-managed-services',
        permanent: true,
      },
      {
        source: '/multi-cloud/architecture',
        destination: '/multi-cloud-architecture-managed-services',
        permanent: true,
      },
      {
        source: '/multi-cloud/strategy',
        destination: '/multi-cloud-strategy-managed-services',
        permanent: true,
      },
      {
        source: '/multi-cloud/cost-optimization',
        destination: '/multi-cloud-cost-optimization-managed-services',
        permanent: true,
      },
      {
        source: '/multi-cloud/finops-services',
        destination: '/multi-cloud-finops-managed-services',
        permanent: true,
      },
      {
        source: '/multi-cloud/kubernetes-management',
        destination: '/multi-cloud-kubernetes-managed-services',
        permanent: true,
      },
      {
        source: '/multi-cloud/platform-engineering',
        destination: '/multi-cloud-platform-engineering-managed-services',
        permanent: true,
      },
      {
        source: '/multi-cloud/monitoring-observability',
        destination: '/multi-cloud-monitoring-observability-managed-services',
        permanent: true,
      },
      {
        source: '/multi-cloud/observability',
        destination: '/multi-cloud-observability-managed-services',
        permanent: true,
      },
      // ─── Insights Legacy Slugs & Duplicate Copies -> Canonical Sitemap URLs (301) ───
      ...[
        // Old short-suffix slugs -> sitemap (6b03ec...) URLs
        [
          '/insights/client-transformations/from-backup-to-business-resilience-how-devopstrio-modernizes-cloud-recovery-strategies-u97m4j',
          '/insights/client-transformations/from-backup-to-6b03ec0b23d2c7f892b5b8eb',
        ],
        [
          '/insights/client-transformations/azure-under-control-how-devopstrio-turns-complex-cloud-estates-into-governed-platforms-k3u6is',
          '/insights/client-transformations/azure-under-control-6b03ec0823d2c7f892b5b8d0',
        ],
        [
          '/insights/client-transformations/beyond-tenant-to-tenant-migration-how-devopstrio-engineers-a-seamless-microsoft-365-transition-ptbvk4',
          '/insights/client-transformations/beyond-tenant-to-6b03ec0823d2c7f892b5b8d2',
        ],
        [
          '/insights/impact-metrics/from-migration-risk-to-business-continuity-quantifying-a-controlled-microsoft-365-transition-0vnme2',
          '/insights/impact-metrics/from-migration-risk-to-6b03ec0423d2c7f892b5b8a8',
        ],
        [
          '/insights/blogs/cybersecurity-services-in-uk-how-does-digital-protection-work-w0mzvo',
          '/insights/blogs/cybersecurity-services-in-uk-how-does-6b03ec0223d2c7f892b5b89b',
        ],
        [
          '/insights/blogs/how-can-businesses-make-their-cloud-infrastructure-more-reliable-7klzbr',
          '/insights/blogs/how-can-businesses-make-their-cloud-6b03ec0323d2c7f892b5b8a5',
        ],
        [
          '/insights/blogs/how-can-managed-services-help-growing-businesses-miadvq',
          '/insights/blogs/how-can-managed-services-help-growing-6b03ec0e23d2c7f892b5b8fd',
        ],
        [
          '/insights/blogs/why-does-cloud-architecture-matter-7unrl1',
          '/insights/blogs/why-does-cloud-architecture-matter-6b03ec0923d2c7f892b5b8d8',
        ],
        [
          '/insights/white-paper/aws-administration-services-cloud-management-support-n60k7g',
          '/insights/white-paper/aws-administration-services-cloud-6b03ec0e23d2c7f892b5b8ff',
        ],
        [
          '/insights/white-paper/microsoft-azure-administration-services-fpwyt6',
          '/insights/white-paper/microsoft-azure-administration-6b03ec0f23d2c7f892b5b909',
        ],
        // Unlisted duplicate CMS copies (6b1791... / 6ae...) -> sitemap (6b03ec...) URLs
        [
          '/insights/client-transformations/from-backup-to-6b179150f59fd55cddef4e58',
          '/insights/client-transformations/from-backup-to-6b03ec0b23d2c7f892b5b8eb',
        ],
        [
          '/insights/client-transformations/azure-under-control-6b179150f59fd55cddef4e3d',
          '/insights/client-transformations/azure-under-control-6b03ec0823d2c7f892b5b8d0',
        ],
        [
          '/insights/client-transformations/beyond-tenant-to-6b179150f59fd55cddef4e3f',
          '/insights/client-transformations/beyond-tenant-to-6b03ec0823d2c7f892b5b8d2',
        ],
        [
          '/insights/impact-metrics/from-migration-risk-to-6b17914ff59fd55cddef4e22',
          '/insights/impact-metrics/from-migration-risk-to-6b03ec0423d2c7f892b5b8a8',
        ],
        [
          '/insights/blogs/cybersecurity-services-in-uk-how-does-6b17914ef59fd55cddef4e0d',
          '/insights/blogs/cybersecurity-services-in-uk-how-does-6b03ec0223d2c7f892b5b89b',
        ],
        [
          '/insights/blogs/how-can-businesses-make-their-cloud-6b17914ef59fd55cddef4e18',
          '/insights/blogs/how-can-businesses-make-their-cloud-6b03ec0323d2c7f892b5b8a5',
        ],
        [
          '/insights/blogs/how-can-managed-services-help-growing-6b179151f59fd55cddef4e67',
          '/insights/blogs/how-can-managed-services-help-growing-6b03ec0e23d2c7f892b5b8fd',
        ],
        [
          '/insights/blogs/why-does-cloud-architecture-matter-6b179150f59fd55cddef4e3c',
          '/insights/blogs/why-does-cloud-architecture-matter-6b03ec0923d2c7f892b5b8d8',
        ],
        [
          '/insights/blogs/why-does-cloud-architecture-matter-6ae0348b32e71524990bd355',
          '/insights/blogs/why-does-cloud-architecture-matter-6b03ec0923d2c7f892b5b8d8',
        ],
        [
          '/insights/white-paper/aws-administration-services-cloud-6b179150f59fd55cddef4e38',
          '/insights/white-paper/aws-administration-services-cloud-6b03ec0e23d2c7f892b5b8ff',
        ],
        [
          '/insights/white-paper/microsoft-azure-administration-6b179153f59fd55cddef4ea2',
          '/insights/white-paper/microsoft-azure-administration-6b03ec0f23d2c7f892b5b909',
        ],
      ].map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
    ];
  },
  async rewrites() {
    const backendUrl = (process.env.NEXT_PUBLIC_API_URL || "https://mediahub-backend-docker-hgh6hzgacraqbhb2.southindia-01.azurewebsites.net").replace(/\/$/, "");
    return [
      {
        source: "/api/insights-proxy/api/:path*",
        destination: `${backendUrl}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
