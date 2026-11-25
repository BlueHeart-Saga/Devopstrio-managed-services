import mspPricingJson from "./msp-pricing.json";

export type Price =
  | { type: "gbp"; value: number }
  | { type: "percent"; value: number }
  | { type: "free" }
  | { type: "custom" };

export interface Plan {
  id: string;
  name: string;
  price: Price;
  from: boolean;
  unit: string;
  minimum: string | null;
  popular: boolean;
  description: string;
  inherits: string | null;
  features: string[];
}

export interface Addon {
  item: string;
  price: string;
}

export interface Practice {
  id: string;
  name: string;
  group: string;
  headline: string;
  intro: string;
  plans: Plan[];
  addons: Addon[];
}

export interface Group {
  id: string;
  name: string;
}

export interface FreeService {
  name: string;
  summary: string;
  includes: string[];
  cta: string;
  url: string;
}

export interface SeatCalculatorPlan {
  practice: string;
  plan: string;
  listPrice: number;
}

export interface SeatBand {
  label: string;
  min: number;
  max: number | null;
  discount: number | null;
  note?: string;
}

export interface SeatCalculatorConfig {
  bands: SeatBand[];
  minimumUsers: number;
  minimumMonthly: number;
  plans: SeatCalculatorPlan[];
}

export interface WorkplaceFeatures {
  columns: string[];
  rows: { feature: string; values: string[] }[];
}

export interface ComparisonRow {
  criterion: string;
  values: string[];
}

export interface ComparisonWhy {
  title: string;
  text: string;
}

export interface Comparison {
  columns: string[];
  rows: ComparisonRow[];
  why: ComparisonWhy[];
  footnote: string;
}

export interface SlaItem {
  priority: string;
  target: string;
  meaning: string;
}

export interface OnsiteRate {
  item: string;
  price: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface RelatedPriceList {
  name: string;
  text: string;
  url: string;
}

export interface MspPricingData {
  meta: {
    title: string;
    currency: string;
    vat: string;
    term: string;
    updated: string;
    source: string;
  };
  groups: Group[];
  freeServices: FreeService[];
  practices: Practice[];
  seatCalculator: SeatCalculatorConfig;
  workplaceFeatures: WorkplaceFeatures;
  comparison: Comparison;
  discounts: string[];
  terms: string[];
  onsiteRates: OnsiteRate[];
  sla: SlaItem[];
  faq: FaqItem[];
  related: RelatedPriceList[];
}

export const mspPricingData = mspPricingJson as unknown as MspPricingData;

export function formatGbp(v: number, dp?: number): string {
  const decimals = dp !== undefined ? dp : v % 1 !== 0 ? 2 : 0;
  return "£" + Number(v).toLocaleString("en-GB", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: dp !== undefined ? dp : 2,
  });
}

export function formatPrice(p: Price): string {
  if (p.type === "gbp") return formatGbp(p.value);
  if (p.type === "percent") return `${p.value}%`;
  if (p.type === "free") return "Free";
  if (p.type === "custom") return "Custom";
  return "";
}

export function startingPrice(practice: Practice): {
  price: Price;
  unit: string;
  formatted: string;
} {
  const gbpPlans = practice.plans
    .filter((x) => x.price.type === "gbp")
    .sort((a, b) => (a.price as { value: number }).value - (b.price as { value: number }).value);
  const percentPlan = practice.plans.find((x) => x.price.type === "percent");
  const lowestGbp = gbpPlans[0];
  const lead = lowestGbp && (!percentPlan || lowestGbp.unit.includes("user")) ? lowestGbp : (percentPlan || lowestGbp);

  if (!lead) {
    return {
      price: { type: "custom" },
      unit: "",
      formatted: "Custom",
    };
  }

  return {
    price: lead.price,
    unit: lead.unit,
    formatted: `from ${formatPrice(lead.price)}`,
  };
}

export interface QuoteParams {
  planIndex?: number;
  planName?: string;
  practiceName?: string;
  users: number;
  term: 1 | 12 | 36;
}

export interface QuoteResult {
  custom: boolean;
  bandLabel: string;
  discountPercent: number;
  unitPrice: number;
  listPrice: number;
  billableUsers: number;
  monthlyTotal: number;
  yearlyTotal: number;
  yearlySavings: number;
  floorApplied: boolean;
  note: string;
}

export function quote(pricing: MspPricingData, params: QuoteParams): QuoteResult {
  const S = pricing.seatCalculator;
  let p: SeatCalculatorPlan | undefined;

  if (params.planIndex !== undefined && params.planIndex >= 0 && params.planIndex < S.plans.length) {
    p = S.plans[params.planIndex];
  } else if (params.planName) {
    p = S.plans.find(
      (x) =>
        x.plan.toLowerCase() === params.planName?.toLowerCase() &&
        (!params.practiceName || x.practice.toLowerCase() === params.practiceName?.toLowerCase())
    );
  }

  if (!p) {
    p = S.plans[1] || S.plans[0]; // Default to Business tier or first
  }

  const u = Math.max(1, Math.round(params.users || 1));
  const band = S.bands.find((b) => u >= b.min && (b.max === null || u <= b.max)) || S.bands[S.bands.length - 1];

  if (band.discount === null || u >= 500) {
    return {
      custom: true,
      bandLabel: band.label,
      discountPercent: 0,
      unitPrice: 0,
      listPrice: p.listPrice,
      billableUsers: u,
      monthlyTotal: 0,
      yearlyTotal: 0,
      yearlySavings: 0,
      floorApplied: false,
      note: "500 users or more: an enterprise agreement with custom pricing. Ask for a fixed quote.",
    };
  }

  const isWp = p.practice === "Workplace IT";
  const discount = band.discount; // 0, 0.08, 0.15
  let unitP = p.listPrice * (1 - discount);

  if (params.term === 36) {
    unitP *= 0.95; // 36 months (-5%)
  } else if (params.term === 1) {
    unitP *= 1.12; // Rolling monthly (+12%)
  }
  unitP = Math.round(unitP * 100) / 100;

  const billable = isWp ? Math.max(u, S.minimumUsers) : u;
  let total = billable * unitP;
  const floor = isWp && total < S.minimumMonthly;
  if (floor) {
    total = S.minimumMonthly;
  }

  const listTotal = billable * p.listPrice * (params.term === 1 ? 1.12 : 1);
  const baselineTotal = isWp ? Math.max(listTotal, S.minimumMonthly) : listTotal;
  const save = Math.max(0, baselineTotal - total) * 12;

  const bandDesc = `${band.label}${discount ? ` · ${Math.round(discount * 100)}% seat-band discount` : ""}`;
  const noteText =
    (isWp
      ? `Workplace plans: minimum ${S.minimumUsers} users or ${formatGbp(S.minimumMonthly)} a month${floor ? " (applied)" : ""}. Each user covers up to 2 devices; extra devices £8 each. `
      : "") +
    "Onboarding £15 per user is waived on 12-month workplace terms. Add 10% off the lower fee when you take two or more service lines.";

  return {
    custom: false,
    bandLabel: bandDesc,
    discountPercent: Math.round(discount * 100),
    unitPrice: unitP,
    listPrice: p.listPrice,
    billableUsers: billable,
    monthlyTotal: total,
    yearlyTotal: total * 12,
    yearlySavings: save,
    floorApplied: floor,
    note: noteText,
  };
}

export function offerCatalogJsonLd(pricing: MspPricingData) {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: pricing.meta.title,
    description: "Published, transparent prices for Devopstrio Managed Services across 15 practices.",
    itemListElement: pricing.practices.map((practice) => ({
      "@type": "OfferCatalog",
      name: practice.name,
      description: practice.headline,
      itemListElement: practice.plans.map((plan) => ({
        "@type": "Offer",
        name: `${practice.name} - ${plan.name}`,
        description: plan.description,
        priceCurrency: pricing.meta.currency,
        ...(plan.price.type === "gbp" ? { price: plan.price.value } : {}),
        url: `https://msp.devopstrio.co.uk/pricing#${practice.id}`,
      })),
    })),
  };
}
