const fs = require('fs');

const rawSections = JSON.parse(fs.readFileSync('scratch/parsed_all_sections.json', 'utf8'));

// Separate MSP and AI sections
const mspSections = rawSections.filter(s => s.id.startsWith('msp-') && !['msp-free', 'msp-seat', 'msp-sla'].includes(s.id));
const aiSections = rawSections.filter(s => s.id.startsWith('ai-') && !['ai-free', 'ai-engage'].includes(s.id));

const mspFree = rawSections.find(s => s.id === 'msp-free');
const aiFree = rawSections.find(s => s.id === 'ai-free');

function cleanText(txt) {
  if (!txt) return '';
  return txt
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"');
}

function mapCard(c) {
  return {
    name: cleanText(c.name),
    badge: c.badge ? cleanText(c.badge) : undefined,
    isPopular: !!c.isPopular,
    price: cleanText(c.price),
    billingUnit: cleanText(c.billingUnit),
    fromPrefix: !!c.from,
    minimum: c.min ? cleanText(c.min) : undefined,
    description: cleanText(c.desc),
    features: (c.features || []).map(cleanText),
    leadFeature: c.leadFeature ? cleanText(c.leadFeature) : undefined
  };
}

function mapSection(s, partName) {
  const addOns = [];
  if (s.tables && s.tables.length > 0) {
    // Look for add-on tables
    s.tables.forEach(table => {
      table.forEach(row => {
        if (row.length === 2 && !row[0].includes('Feature') && !row[0].includes('Plan')) {
          addOns.push({
            service: cleanText(row[0]),
            price: cleanText(row[1])
          });
        }
      });
    });
  }

  return {
    id: s.id,
    part: partName,
    name: cleanText(s.title.split(':')[0].trim()),
    categoryTag: cleanText(s.tag),
    heading: cleanText(s.title),
    intro: cleanText(s.intro),
    plans: s.cards.map(mapCard),
    addOns: addOns.length > 0 ? addOns : undefined,
    note: s.note ? cleanText(s.note) : undefined
  };
}

const mspData = mspSections.map(s => mapSection(s, 'msp'));
const aiData = aiSections.map(s => mapSection(s, 'ai'));

const freeMspCards = (mspFree ? mspFree.cards : []).map(c => ({
  title: cleanText(c.name),
  badge: c.badge ? cleanText(c.badge) : 'FREE',
  price: cleanText(c.price),
  unit: cleanText(c.billingUnit) || 'no obligation',
  description: cleanText(c.desc),
  features: (c.features || []).map(cleanText),
  ctaText: 'Explore Service →',
  ctaHref: '/request-consultation'
}));

const freeAiCards = (aiFree ? aiFree.cards : []).map(c => ({
  title: cleanText(c.name),
  badge: c.badge ? cleanText(c.badge) : 'FREE',
  price: cleanText(c.price),
  unit: cleanText(c.billingUnit) || 'no obligation',
  description: cleanText(c.desc),
  features: (c.features || []).map(cleanText),
  ctaText: 'Explore AI Demo →',
  ctaHref: '/contact'
}));

const tsContent = `export interface PricingPlan {
  name: string;
  badge?: string;
  isPopular?: boolean;
  price: string;
  billingUnit: string;
  fromPrefix?: boolean;
  minimum?: string;
  description: string;
  features: string[];
  leadFeature?: string;
  ctaText?: string;
  ctaHref?: string;
}

export interface PricingCategory {
  id: string;
  part: "msp" | "ai";
  name: string;
  categoryTag: string;
  heading: string;
  intro: string;
  plans: PricingPlan[];
  addOns?: { service: string; price: string }[];
  note?: string;
}

export const FREE_SERVICES_MSP = ${JSON.stringify(freeMspCards, null, 2)};

export const FREE_SERVICES_AI = ${JSON.stringify(freeAiCards, null, 2)};

export const MSP_CATEGORIES: PricingCategory[] = ${JSON.stringify(mspData, null, 2)};

export const AI_CATEGORIES: PricingCategory[] = ${JSON.stringify(aiData, null, 2)};

export const ALL_PRICING_CATEGORIES: PricingCategory[] = [
  ...MSP_CATEGORIES,
  ...AI_CATEGORIES,
];

export const SEAT_BAND_DATA = [
  { service: "Workplace IT Essentials", plan: "Essentials", band1: "£25", band2: "£23", band3: "£21" },
  { service: "Workplace IT Business", plan: "Business", band1: "£35", band2: "£32", band3: "£30" },
  { service: "Workplace IT Complete", plan: "Complete", band1: "£44", band2: "£40", band3: "£37" },
  { service: "Workplace IT Complete + SOC", plan: "Complete + SOC", band1: "£59", band2: "£54", band3: "£50" },
  { service: "Co-Managed IT Tools", plan: "Co-Managed Tools", band1: "£12", band2: "£11", band3: "£10" },
  { service: "Co-Managed IT Plus", plan: "Co-Managed Plus", band1: "£22", band2: "£20", band3: "£19" },
  { service: "Co-Managed Fully Outsourced", plan: "Fully Outsourced IT", band1: "£35", band2: "£32", band3: "£30" },
  { service: "Cybersecurity Protect", plan: "Protect", band1: "£12", band2: "£11", band3: "£10" },
  { service: "Cybersecurity Detect & Respond", plan: "Detect & Respond", band1: "£22", band2: "£20", band3: "£19" },
  { service: "Backup & DR SaaS Backup", plan: "SaaS Backup", band1: "£3", band2: "£3", band3: "£3" },
];

export const MARKET_COMPARISON_DATA = [
  {
    criterion: "Prices Published Online",
    devopstrio: "Every service & tier published with 100% transparency",
    localFirm: "Often published for basic helpdesk only",
    nationalMsp: "Rarely published · Quote-only gated behind sales calls",
  },
  {
    criterion: "Mid-Tier Support (per user/mo)",
    devopstrio: "£35 with unlimited remote support & named account manager",
    localFirm: "£35–£50 with basic ticketing",
    nationalMsp: "£50–£70+ with high management overhead",
  },
  {
    criterion: "In-House 24/7 SOC & MDR",
    devopstrio: "Built-in dedicated SOC from £59 all-inclusive",
    localFirm: "Rarely offered or outsourced to third parties",
    nationalMsp: "Usually expensive bolt-on (+£15–£30 per user)",
  },
  {
    criterion: "P1 Critical Response SLA",
    devopstrio: "Contractually backed < 15 minutes",
    localFirm: "Rarely published or best-efforts",
    nationalMsp: "Varies significantly by tier (often 1-2 hours)",
  },
  {
    criterion: "Engineering Coverage Hours",
    devopstrio: "24/7/365 follow-the-sun (London, US, India)",
    localFirm: "Usually business hours only (9 to 5)",
    nationalMsp: "24/7 only on expensive enterprise tiers",
  },
  {
    criterion: "Cloud, DevOps & FinOps Included",
    devopstrio: "Same unified team across workplace, cloud & Kubernetes",
    localFirm: "Not offered · Stop at office helpdesk",
    nationalMsp: "Quoted separately by fragmented subsidiaries",
  },
  {
    criterion: "Root Ownership & Lock-In",
    devopstrio: "100% client root ownership of tenants & all IaC",
    localFirm: "Variable · Sometimes vendor locked",
    nationalMsp: "Frequently locked into proprietary portals",
  },
];

export const SLA_TIERS_DATA = [
  {
    tier: "P1 · CRITICAL",
    sla: "< 15 min",
    description: "Service down, ransomware, or security breach. Senior SRE/Security Engineer engaged immediately.",
  },
  {
    tier: "P2 · HIGH",
    sla: "1 hour",
    description: "Major business function degraded or a complete department blocked from operating.",
  },
  {
    tier: "P3 · NORMAL",
    sla: "4 hours",
    description: "A single user fault, non-urgent software error, or standard technical issue.",
  },
  {
    tier: "P4 · REQUEST",
    sla: "Next day",
    description: "Routine changes, new employee onboarding, provisioning, and general guidance.",
  },
];

export const ENGAGEMENT_MODELS_DATA = [
  {
    title: "Fixed-Price Project",
    tagline: "For pilots, builds, migrations and reviews",
    description: "Agreed scope, agreed milestone deliverables, fixed commercial price. Zero overrun risk.",
    terms: "50% upfront, 50% on milestone sign-off. NDA covered.",
  },
  {
    title: "Dedicated AI & DevOps Pod",
    tagline: "For rapid product development and scaling",
    description: "Cross-functional engineering squad (AI engineers, MLOps, DevOps, SRE) embedded in your sprints.",
    terms: "Monthly retainer on 3, 6 or 12-month terms. Unused days roll over.",
  },
  {
    title: "24/7 Managed Retainer",
    tagline: "For round-the-clock operations and SRE",
    description: "Follow-the-sun monitoring, model drift detection, automated retraining, and sub-15-minute SLA.",
    terms: "12-month term, billed monthly in advance. Rolling 30-day option available (+12%).",
  },
  {
    title: "SaaS Subscriptions",
    tagline: "For ready-made AI products",
    description: "Instant access to Assistant AI, Document AI, DevOps Copilot, and Brio AI platform.",
    terms: "Per-seat or per-document monthly billing. Volume discounts from 50+ seats.",
  },
];

export const PRICING_FAQS = [
  {
    question: "Can I buy just one service, or do I have to buy a bundle?",
    answer: "Yes. Every Devopstrio service line can be bought on its own. Combine two or more and you receive an automatic 10% discount off the lower monthly fee.",
  },
  {
    question: "We already have an in-house IT team. Can you work alongside them?",
    answer: "Yes. Co-managed plans give your team our tools, overflow helpdesk, Tier 3 escalation, and 24/7 cover from £12 per user per month.",
  },
  {
    question: "How is managed cloud priced?",
    answer: "As a percentage of your monthly cloud bill (10% Essentials, 15% Pro with 99.99% multi-zone SLA), subject to the minimum shown. As your estate scales, the fee follows it. FinOps savings usually offset the fee.",
  },
  {
    question: "What counts as a user?",
    answer: "One member of staff with their own login. Each user covers up to 2 devices. Extra devices are £8 each per month.",
  },
  {
    question: "Are there call-out or ticket fees?",
    answer: "No ticket fees on any plan. On-site visits are included in Complete and Complete + SOC; on other plans they are charged at the transparent day rate of £650.",
  },
  {
    question: "Will we be locked into proprietary tools?",
    answer: "No. Your infrastructure is managed 100% as code (Terraform, Bicep) in your own repositories, and you keep root ownership of every account. If you leave, we hand everything over.",
  },
  {
    question: "Do you work with regulated sectors?",
    answer: "Yes, including banking (FCA), healthcare (NHS DSPT), legal, and defense suppliers. We are Cyber Essentials certified, ISO 27001 aligned, and build compliance guardrails into every architecture.",
  },
];
`;

fs.writeFileSync('src/data/pricingData.ts', tsContent, 'utf8');
console.log('Successfully generated full pricingData.ts with Part 1 and Part 2!');
