/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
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
    ],
  },
  async redirects() {
    return [
      {
        source: '/managed-services/azure',
        destination: '/managed-services/azure-managed-services',
        permanent: true,
      },
      {
        source: '/managed-services/azure/virtual-desktop',
        destination: '/managed-services/azure-virtual-desktop',
        permanent: true,
      },
      {
        source: '/managed-services/azure/azure-virtual-desktop',
        destination: '/managed-services/azure-virtual-desktop',
        permanent: true,
      },
      {
        source: '/managed-services/azure/cloud-migration',
        destination: '/managed-services/azure-cloud-migration',
        permanent: true,
      },
      {
        source: '/managed-services/azure/consulting',
        destination: '/managed-services/azure-consulting-services',
        permanent: true,
      },
      {
        source: '/managed-services/azure/azure-consulting-services',
        destination: '/managed-services/azure-consulting-services',
        permanent: true,
      },
      {
        source: '/managed-services/azure/finops',
        destination: '/managed-services/azure-finops-optimization',
        permanent: true,
      },
      {
        source: '/managed-services/azure/aks',
        destination: '/managed-services/azure-kubernetes-aks',
        permanent: true,
      },
      {
        source: '/managed-services/azure/security',
        destination: '/managed-services/azure-security-governance',
        permanent: true,
      },
      {
        source: '/cloud-services/azure',
        destination: '/managed-services/azure-managed-services',
        permanent: true,
      },
      {
        source: '/cloud-services/azure/azure-virtual-desktop',
        destination: '/managed-services/azure-virtual-desktop',
        permanent: true,
      },
      {
        source: '/cloud-services/cloud-migration-services',
        destination: '/managed-services/azure-cloud-migration',
        permanent: true,
      },
      {
        source: '/cloud-services/cloud-consulting-services',
        destination: '/managed-services/azure-consulting-services',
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
        permanent: false,
      },
      {
        source: '/technical-support/:path*',
        destination: '/managed-services/it-support-services',
        permanent: false,
      },
      {
        source: '/technical-support',
        destination: '/managed-services/it-support-services',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
