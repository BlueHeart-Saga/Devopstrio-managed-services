import type { Metadata } from "next";

// Reader mode duplicates the article page, so keep it out of search results.
export const metadata: Metadata = {
  title: "Document Reader | Devopstrio Insights",
  robots: { index: false, follow: true },
};

export default function ReaderLayout({ children }: { children: React.ReactNode }) {
  return children;
}
