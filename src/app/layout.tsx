import type { Metadata, Viewport } from "next";
import { SITE_URL, SITE_NAME, ogImageUrl } from "@/lib/seo";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SupportWidgetWrapper from "@/components/layout/SupportWidgetWrapper";
import CookieConsent from "@/components/layout/CookieConsent";
import { companyData } from "@/data/companyData";

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Managed IT Services & Multi-Cloud MSP UK | Devopstrio",
    template: "%s",
  },
  description:
    "Proactive managed IT, multi-cloud management (AWS, Azure, GCP), DevOps automation and 24/7 cybersecurity operations for growing businesses and enterprises.",
  applicationName: SITE_NAME,
  authors: [{ name: "Devopstrio", url: "https://devopstrio.co.uk" }],
  creator: "Devopstrio",
  publisher: "Devopstrio Ltd",
  category: "technology",
  keywords: [
    "managed IT services",
    "managed services provider",
    "MSP UK",
    "cloud managed services",
    "AWS Azure GCP",
    "DevOps services",
    "cybersecurity SOC",
    "IT support",
    "Devopstrio",
  ],
  formatDetection: { telephone: false, email: false, address: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  verification: {
    google: "KF2atChHrXH7aJE-q0biC-xlGe2eSWrU6MY3DHtYRvQ",
  },
  openGraph: {
    siteName: SITE_NAME,
    locale: "en_GB",
    type: "website",
    images: [{ url: ogImageUrl("Managed IT, Cloud & Cybersecurity Services"), width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@devopstrio",
    images: [ogImageUrl("Managed IT, Cloud & Cybersecurity Services")],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  alternates: {
    types: { "application/rss+xml": [{ url: "/feed.xml", title: "Devopstrio Insights" }] },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://devopstrio.co.uk/#organization",
        "name": companyData.name,
        "legalName": companyData.legalName,
        "url": "https://devopstrio.co.uk",
        "logo": "https://msp.devopstrio.co.uk/icon-512.png",
        "description": "Devopstrio is a Managed Services Provider (MSP) and technology operations partner delivering 24/7 workplace IT management, multi-cloud operations, DevOps automation, and managed cybersecurity for growing businesses.",
        "telephone": companyData.phone,
        "email": companyData.email,
        "sameAs": [
          companyData.socials.linkedin,
          companyData.socials.github,
          companyData.socials.twitter,
          companyData.corporateWebsite
        ],
        "contactPoint": [
          {
            "@type": "ContactPoint",
            "telephone": companyData.phone,
            "contactType": "customer service",
            "availableLanguage": ["English"]
          }
        ]
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://msp.devopstrio.co.uk/#head-office",
        "name": "Devopstrio Managed Services Head Office",
        "url": "https://msp.devopstrio.co.uk",
        "telephone": companyData.phone,
        "parentOrganization": {
          "@id": "https://devopstrio.co.uk/#organization"
        },
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "128 City Road",
          "addressLocality": "London",
          "postalCode": "EC1V 2NX",
          "addressCountry": "GB"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 51.5272749,
          "longitude": -0.0888229
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://msp.devopstrio.co.uk/#website",
        "url": "https://msp.devopstrio.co.uk",
        "name": "Devopstrio Managed Services",
        "inLanguage": "en-GB",
        "publisher": {
          "@id": "https://devopstrio.co.uk/#organization"
        }
      }
    ]
  };

  return (
    <html lang="en-GB" className="dark overflow-x-clip scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="overflow-x-clip w-full min-h-screen relative bg-black text-white antialiased flex flex-col selection:bg-brand-red selection:text-white">
        <Header />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
        <SupportWidgetWrapper />
        <CookieConsent />
      </body>
    </html>
  );
}
