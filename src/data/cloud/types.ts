import type { ReactNode } from "react";
import { ServiceItem } from "@/types";

export interface CloudProviderInfo {
  id: string; // "azure" | "aws" | "gcp" | "hybrid-cloud" | "multi-cloud"
  slug: string;
  name: string;
  fullName: string;
  tagline: string;
  /** Short hero heading (H1), e.g. "AWS Managed Services". */
  heroTitle: string;
  /** One short line under the hero title. */
  heroSummary: string;
  badge: string;
  accentColor: string; // e.g. "#0078D4" (Azure), "#FF9900" (AWS), "#4285F4" (GCP), "#A855F7" (Hybrid), "#06B6D4" (Multi-Cloud)
  accentGradient: string;
  accentBorder: string;
  heroHeadline: string;
  heroSubheadline: string;
  overviewDescription: ReactNode;
  marketLeadershipQuote: ReactNode;
  stats: {
    value: string;
    label: string;
    disclaimer?: string;
  }[];
  pillars: {
    title: string;
    description: ReactNode;
    /** Official logo marks (paths under /public) shown on the pillar card. */
    logos: string[];
  }[];
  faqs: {
    question: string;
    answer: ReactNode;
  }[];
  servicesDirectoryTitle?: string;
  servicesDirectoryDescription?: string;
  engagementSubtitle?: string;
  faqTitle?: string;
  faqSubtitle?: string;
}

// Only contextual prose fields may contain React links; identifiers and SEO fields stay strings.
type ContextualProseKey = "description" | "answer" | "solutionDescription" | "solution" | "challenge" | "clientProfile" | "devopstrioSolution" | "overviewParagraphs" | "challenges" | "differentiatorBullets" | "businessChallenges";
type WidenProse<T> = T extends string ? ReactNode : T extends readonly (infer U)[] ? WidenProse<U>[] : T;
type ContextualService<T> = T extends readonly (infer U)[] ? ContextualService<U>[] : T extends object ? {
  [K in keyof T]: K extends ContextualProseKey ? WidenProse<T[K]> : ContextualService<T[K]>;
} : T;

export type CloudServiceItem = ContextualService<ServiceItem> & {
  providerId: string;
  providerSlug: string;
  providerName: string;
};
