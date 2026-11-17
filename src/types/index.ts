export type BusinessSize = 'startup' | 'sme' | 'mid-market' | 'enterprise';

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category: 'it-management' | 'cloud' | 'cybersecurity' | 'devops' | 'infrastructure' | 'ai-ops';
  shortDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  badge?: string;
  iconName: string;
  businessChallenges: string[];
  devopstrioSolution: string;
  scopeOfServices: {
    title: string;
    description: string;
  }[];
  keyCapabilities: string[];
  technologies: string[];
  businessBenefits: {
    metric: string;
    label: string;
    description: string;
  }[];
  slaTier: string;
  faqs: {
    question: string;
    answer: string;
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

export interface CaseStudy {
  id: string;
  title: string;
  clientIndustry: string;
  companySize: string;
  challenge: string;
  solution: string;
  image?: string;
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

export interface FAQItem {
  question: string;
  answer: string;
  category: 'general' | 'onboarding' | 'slas' | 'security' | 'pricing';
}

export interface ServiceFinderOption {
  id: string;
  title: string;
  description: string;
  icon: string;
  recommendedServices: string[];
}
