import type { Metadata } from "next";

// Internal component previews: never indexed.
export const metadata: Metadata = {
  title: "Component Preview | Devopstrio",
  robots: { index: false, follow: false },
};

export default function PreviewLayout({ children }: { children: React.ReactNode }) {
  return children;
}
