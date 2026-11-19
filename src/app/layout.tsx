import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { companyData } from "@/data/companyData";
import GlobalDotGridBg from "@/components/layout/GlobalDotGridBg";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Devopstrio | Global Managed IT, Cloud & DevOps Services Provider",
  description:
    "Proactive managed IT, multi-cloud management (AWS, Azure, GCP), DevOps automation, and 24/7 cybersecurity operations for growing businesses and global enterprises.",
  metadataBase: new URL("https://msp.devopstrio.co.uk"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Devopstrio | Global Managed IT, Cloud & DevOps Services Provider",
    description:
      "From workplace IT and cloud operations to DevOps, cybersecurity and enterprise technology management, Devopstrio delivers proactive 24/7 managed services.",
    url: "https://msp.devopstrio.co.uk",
    siteName: "Devopstrio Managed Services",
    images: [
      {
        url: "/apple-touch-icon.png",
        width: 180,
        height: 180,
        alt: "Devopstrio Managed Services",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Devopstrio | Global Managed IT, Cloud & DevOps Services Provider",
    description:
      "Enterprise managed IT, cloud operations, DevOps, and 24/7 cybersecurity operations.",
    images: ["/apple-touch-icon.png"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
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
        "@id": "https://msp.devopstrio.co.uk/#organization",
        "name": companyData.name,
        "legalName": companyData.legalName,
        "url": "https://msp.devopstrio.co.uk",
        "logo": "https://msp.devopstrio.co.uk/apple-touch-icon.png",
        "description": companyData.description,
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
        "publisher": {
          "@id": "https://msp.devopstrio.co.uk/#organization"
        }
      }
    ]
  };

  return (
    <html lang="en" className="dark overflow-x-clip scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="overflow-x-clip w-full min-h-screen relative bg-black text-white antialiased flex flex-col selection:bg-brand-red selection:text-white">
        {/* Global DotGrid background — fixed behind everything including navbar */}
        <GlobalDotGridBg />
        <Header />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
