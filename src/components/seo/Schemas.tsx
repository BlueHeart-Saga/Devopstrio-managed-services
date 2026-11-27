import React from "react";
import JsonLd from "./JsonLd";

// 1. Organization Schema
export function OrganizationSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Devopstrio",
    "url": "https://devopstrio.co.uk",
    "logo": "https://devopstrio.co.uk/logo/logo.webp",
    "description": "Devopstrio Managed Services delivers 24/7 follow-the-sun cloud, infrastructure, DevOps, cybersecurity, and workplace IT support across the UK, US, and India.",
    "sameAs": [
      "https://www.linkedin.com/company/devopstrio",
      "https://github.com/Devopstrio"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "email": "info@devopstrioglobal.com",
      "telephone": "+44 1784 640216",
      "contactType": "customer service",
      "availableLanguage": "English"
    }
  };
  return <JsonLd data={data} />;
}

// 2. Breadcrumb Schema
interface BreadcrumbItem {
  name: string;
  item?: string;
  url?: string;
}

export function BreadcrumbSchema({ items }: { items: BreadcrumbItem[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, idx) => {
      const targetUrl = item.item || item.url || "/";
      const fullUrl = targetUrl.startsWith("http")
        ? targetUrl
        : `https://devopstrio.co.uk${targetUrl.startsWith("/") ? targetUrl : `/${targetUrl}`}`;
      return {
        "@type": "ListItem",
        "position": idx + 1,
        "name": item.name,
        "item": fullUrl
      };
    })
  };
  return <JsonLd data={data} />;
}

// Helper to convert ReactNode to plain text for JSON-LD schema
export function getPlainText(node: React.ReactNode): string {
  if (!node) return "";
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (React.isValidElement(node)) {
    return getPlainText((node as React.ReactElement<any>).props.children);
  }
  if (Array.isArray(node)) {
    return node.map(getPlainText).join("");
  }
  return "";
}

// 3. FAQ Schema
interface FAQItem {
  q: string;
  a: React.ReactNode;
}

export function FAQSchema({ faqs }: { faqs: FAQItem[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": getPlainText(faq.a)
      }
    }))
  };
  return <JsonLd data={data} />;
}
