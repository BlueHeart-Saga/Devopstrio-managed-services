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
