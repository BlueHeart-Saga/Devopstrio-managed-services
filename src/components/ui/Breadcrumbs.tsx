import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const SITE_URL = "https://msp.devopstrio.co.uk";

export interface BreadcrumbItem {
  name: string;
  /** Omit for the current page (last item). */
  href?: string;
}

interface BreadcrumbsProps {
  /** Trail after "Home". The last item is treated as the current page. */
  items: BreadcrumbItem[];
  /** Absolute or root-relative URL of the current page, used in the schema. */
  currentPath: string;
  className?: string;
}

/**
 * Site-wide breadcrumb: Home › … › Current page.
 * Renders the visible trail plus schema.org BreadcrumbList JSON-LD.
 */
export function Breadcrumbs({ items, currentPath, className = "" }: BreadcrumbsProps) {
  const trail: BreadcrumbItem[] = [{ name: "Home", href: "/" }, ...items];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => {
      const isLast = i === trail.length - 1;
      const path = isLast ? currentPath : item.href ?? currentPath;
      return {
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        item: path.startsWith("http") ? path : `${SITE_URL}${path}`,
      };
    }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav
        aria-label="Breadcrumb"
        className={`flex items-center gap-2 text-xs sm:text-sm text-zinc-400 font-mono flex-wrap ${className}`}
      >
        {trail.map((item, i) => {
          const isLast = i === trail.length - 1;
          return (
            <React.Fragment key={`${item.name}-${i}`}>
              {i > 0 && <ChevronRight className="w-3.5 h-3.5 text-zinc-600 shrink-0" aria-hidden="true" />}
              {isLast || !item.href ? (
                <span className="text-rose-400 font-medium truncate" aria-current="page">
                  {item.name}
                </span>
              ) : (
                <Link href={item.href} className="hover:text-white transition-colors">
                  {item.name}
                </Link>
              )}
            </React.Fragment>
          );
        })}
      </nav>
    </>
  );
}
