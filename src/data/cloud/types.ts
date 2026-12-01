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
  overviewDescription: string;
  marketLeadershipQuote: string;
  stats: {
    value: string;
    label: string;
    disclaimer?: string;
  }[];
  pillars: {
    title: string;
    description: string;
    /** Official logo marks (paths under /public) shown on the pillar card. */
    logos: string[];
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  servicesDirectoryTitle?: string;
  servicesDirectoryDescription?: string;
  engagementSubtitle?: string;
  faqTitle?: string;
  faqSubtitle?: string;
}

export type CloudServiceItem = ServiceItem & {
  providerId: string;
  providerSlug: string;
  providerName: string;
};
