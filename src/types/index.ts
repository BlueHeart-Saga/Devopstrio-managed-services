import type { ReactNode } from "react";

export type BusinessSize = 'startup' | 'sme' | 'mid-market' | 'enterprise';

export type ServiceCategory =
  | "it-management"
  | "cloud"
  | "cybersecurity"
  | "devops"
  | "infrastructure"
  | "ai-ops";

export type ClaimClassification =
  | "contractual"
  | "operational"
  | "representative";

export interface ServiceClaim {
  value: string;
  label: string;
  classification: ClaimClassification;
  disclaimer?: string;
  approved: boolean;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category: ServiceCategory;
  badge?: string;
  iconName?: string;
  shortDescription: string;
  slaTier?: string;

  // SEO and Hero
  seoTitle?: string;
  seoDescription?: string;
  /** Primary keyword and variations from the SEO brief; merged into the page's meta keywords. */
  seoKeywords?: string[];
  /**
   * Per-page section headings and intros from the SEO brief. Each field is optional
   * and falls back to the view's default copy, so layout and design never change.
   */
  sectionCopy?: {
    capabilitiesHeading?: string;
    capabilitiesSubheading?: string;
    inclusionsHeading?: string;
    inclusionsSubheading?: string;
    lifecycleHeading?: string;
    lifecycleSubheading?: string;
    techHeading?: string;
    techSubheading?: string;
    benefitsHeading?: string;
    benefitsSubheading?: string;
    industriesHeading?: string;
    industriesSubheading?: string;
    faqHeading?: string;
    faqSubheading?: string;
  };
  heroHeadline: string;
  heroSubheadline: string;
  heroImage?: string;
  heroCtas?: {
    primary: { label: string; href: string };
    secondary: { label: string; href: string };
  };
  claims?: ServiceClaim[];

  // Overview
  overviewParagraphs?: ReactNode[];
  challenges?: ReactNode[];
  solutionHeading?: string;
  solutionDescription?: ReactNode;
  differentiatorBullets?: ReactNode[];

  // Capabilities
  capabilities?: {
    number: string;
    title: string;
    description: ReactNode;
    deliverables: ReactNode[];
    iconType?: "helpdesk" | "endpoint" | "identity" | "patching" | "security" | "lifecycle" | "default";
  }[];

  // Inclusions
  inclusions?: {
    title: string;
    description: ReactNode;
    items: ReactNode[];
  }[];

  // Lifecycle
  lifecycleSteps?: {
    step: string;
    title: string;
    description: ReactNode;
    outcome: string;
  }[];

  // Technology
  techGroups?: {
    groupName: string;
    technologies: string[];
  }[];

  // Benefits
  benefits?: {
    metric: string;
    label: string;
    description: ReactNode;
    classification: ClaimClassification;
  }[];

  // Industries
  industries?: {
    name: string;
    slug?: string;
    description: ReactNode;
    complianceTags?: string[];
    href?: string;
    iconType?: "finance" | "healthcare" | "legal" | "tech";
  }[];

  // Case study
  caseStudy?: {
    type: "verified" | "representative";
    /** Case study heading; falls back to the component's default title. */
    title?: string;
    industry: string;
    clientProfile: ReactNode;
    challenge: ReactNode;
    solution: ReactNode;
    outcomes: {
      stat: string;
      label: string;
    }[];
    testimonialQuote?: string;
    testimonialAuthor?: string;
    authorizationVerified?: boolean;
  };

  // FAQs
  faqs: {
    question: string;
    answer: ReactNode;
  }[];

  // Related services
  relatedServices?: string[];

  // Conversion
  finalCta?: {
    heading: string;
    description: ReactNode;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel?: string;
    secondaryHref?: string;
  };

  // Base / catalogue fields
  businessChallenges: ReactNode[];
  devopstrioSolution: ReactNode;
  scopeOfServices: {
    title: string;
    description: ReactNode;
  }[];
  keyCapabilities: string[];
  technologies: string[];
  businessBenefits: {
    metric: string;
    label: string;
    description: ReactNode;
  }[];
}

export interface NavGroup {
  id: string;
  title: string;
  tagline: string;
  services: {
    name: string;
    href: string;
    description: string;
    icon: string;
    badge?: string;
  }[];
}

export interface GlobalOffice {
  city: string;
  role: string;
  address: string;
  country: string;
  postalCode?: string;
  phone?: string;
  email?: string;
  mapUrl: string;
  isHeadquarters?: boolean;
}

export interface FAQItem {
  question: string;
  answer: ReactNode;
  category?: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  clientIndustry: string;
  companySize: string;
  image?: string;
  challenge: ReactNode;
  solution: ReactNode;
  results: {
    metric: string;
    label: string;
  }[];
  quote?: {
    text: string;
    author: string;
    role: string;
  };
}
