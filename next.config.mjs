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
      // ─── Provider Hub & Cloud Expansion 301 Redirects ───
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
        destination: '/managed-services/cloud-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/azure-managed-services',
        destination: '/azure/managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/azure-virtual-desktop',
        destination: '/azure/virtual-desktop',
        permanent: true,
      },
      {
        source: '/managed-services/azure-cloud-migration',
        destination: '/azure/cloud-migration',
        permanent: true,
      },
      {
        source: '/managed-services/azure-consulting-services',
        destination: '/azure/consulting-services',
        permanent: true,
      },
      {
        source: '/managed-services/azure-finops-optimization',
        destination: '/azure/cost-optimization',
        permanent: true,
      },
      {
        source: '/managed-services/azure-kubernetes-aks',
        destination: '/azure/kubernetes-management',
        permanent: true,
      },
      {
        source: '/managed-services/azure-security-governance',
        destination: '/azure/security-management',
        permanent: true,
      },
      {
        source: '/managed-services/aws-managed-services',
        destination: '/aws/managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/google-cloud-managed-services',
        destination: '/gcp/managed-services',
        permanent: true,
      },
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
        source: '/managed-services/azure/virtual-desktop',
        destination: '/azure/virtual-desktop',
        permanent: true,
      },
      {
        source: '/managed-services/azure/azure-virtual-desktop',
        destination: '/azure/virtual-desktop',
        permanent: true,
      },
      {
        source: '/managed-services/azure/cloud-migration',
        destination: '/azure/cloud-migration',
        permanent: true,
      },
      {
        source: '/managed-services/azure/consulting',
        destination: '/azure/consulting-services',
        permanent: true,
      },
      {
        source: '/managed-services/azure/azure-consulting-services',
        destination: '/azure/consulting-services',
        permanent: true,
      },
      {
        source: '/managed-services/azure/finops',
        destination: '/azure/cost-optimization',
        permanent: true,
      },
      {
        source: '/managed-services/azure/aks',
        destination: '/azure/kubernetes-management',
        permanent: true,
      },
      {
        source: '/managed-services/azure/security',
        destination: '/azure/security-management',
        permanent: true,
      },
      {
        source: '/cloud-services/azure',
        destination: '/azure/managed-services',
        permanent: true,
      },
      {
        source: '/cloud-services/azure/azure-virtual-desktop',
        destination: '/azure/virtual-desktop',
        permanent: true,
      },
      {
        source: '/cloud-services/cloud-migration-services',
        destination: '/azure/cloud-migration',
        permanent: true,
      },
      {
        source: '/cloud-services/cloud-consulting-services',
        destination: '/azure/consulting-services',
        permanent: true,
      },
      {
        source: '/managed-services/it-helpdesk-support',
        destination: '/managed-services/it-support-services',
        permanent: true,
      },
      {
        source: '/managed-services/ai-infrastructure',
        destination: '/managed-services/managed-ai-operations',
        permanent: true,
      },
      {
        source: '/managed-services/ai-model-monitoring',
        destination: '/managed-services/managed-ai-operations',
        permanent: true,
      },
      {
        source: '/consulting/:path*',
        destination: '/request-consultation',
        permanent: true,
      },
      {
        source: '/technical-support/:path*',
        destination: '/managed-services/it-support-services',
        permanent: true,
      },
      {
        source: '/technical-support',
        destination: '/managed-services/it-support-services',
        permanent: true,
      },
      // SEO & Competitor Path Aliases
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
        destination: '/managed-services/managed-it-services',
        permanent: true,
      },
      {
        source: '/managed-it-support-services',
        destination: '/managed-services/it-support-services',
        permanent: true,
      },
      {
        source: '/managed-server-services',
        destination: '/managed-services/server-management',
        permanent: true,
      },
      {
        source: '/managed-infrastructure-services',
        destination: '/managed-services/infrastructure-as-code',
        permanent: true,
      },
      {
        source: '/cloud-and-infrastructure-services',
        destination: '/azure',
        permanent: true,
      },
      {
        source: '/managed-cybersecurity-services',
        destination: '/managed-services/managed-cybersecurity',
        permanent: true,
      },
      {
        source: '/managed-security-services-london',
        destination: '/managed-services/managed-cybersecurity',
        permanent: true,
      },
      {
        source: '/managed-security-services-uk',
        destination: '/managed-services/managed-cybersecurity',
        permanent: true,
      },
      {
        source: '/mdr-services-london',
        destination: '/managed-services/managed-detection-response',
        permanent: true,
      },
      {
        source: '/cyber-security-services',
        destination: '/managed-services/managed-cybersecurity',
        permanent: true,
      },
      {
        source: '/cyber-security-services-london',
        destination: '/managed-services/managed-cybersecurity',
        permanent: true,
      },
      {
        source: '/cloud-services/managed-hosting',
        destination: '/managed-services/managed-hosting',
        permanent: true,
      },
      {
        source: '/remote-it-support',
        destination: '/managed-services/it-support-services',
        permanent: true,
      },
      {
        source: '/onsite-it-support',
        destination: '/managed-services/it-support-services',
        permanent: true,
      },
      {
        source: '/co-managed-it-support',
        destination: '/managed-services/it-support-services',
        permanent: true,
      },
      {
        source: '/it-helpdesk-services',
        destination: '/managed-services/it-support-services',
        permanent: true,
      },
      {
        source: '/microsoft-365-managed-services',
        destination: '/managed-services/microsoft-365-management',
        permanent: true,
      },
      {
        source: '/it-strategy-consulting-london',
        destination: '/request-consultation',
        permanent: true,
      },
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
