/**
 * Knowledge base for the on-site AI Assistant (SupportWidget).
 *
 * Every answer is taken from facts already published on the site
 * (pricingData, companyData / siteConfig, faqData, the SLA page). Keep it that
 * way: if a fact changes on the site, change it here too.
 */
import { siteConfig } from "@/lib/site";

export interface KbLink {
  label: string;
  href: string;
}

export interface KbIntent {
  id: string;
  /** Single words (matched as whole words / word starts) and multi-word phrases. */
  keywords: string[];
  /** Strong signals, weighted higher. */
  strong?: string[];
  answer: string;
  /** Short verbatim highlight shown as a quote card under the answer. */
  quote?: { text: string; source: string };
  link?: KbLink;
  followUps?: string[];
}

const BOOK: KbLink = { label: "Book a free call", href: "/request-consultation" };

export const SUPPORT_SUGGESTIONS = [
  "How much does managed IT cost?",
  "What are your SLA response times?",
  "Do you manage AWS, Azure and GCP?",
  "How long does onboarding take?",
];

export const KB_INTENTS: KbIntent[] = [
  {
    id: "pricing",
    keywords: ["price", "pricing", "cost", "costs", "how much", "quote", "fee", "fees", "expensive", "cheap", "budget", "per user", "monthly", "rate", "rates", "plan", "plans", "tier", "tiers"],
    strong: ["how much", "pricing", "price", "cost"],
    answer:
      "Our pricing is published and fixed monthly. Workplace IT starts from £25 per user per month, Co-Managed IT from £12 per user, and Cybersecurity & SOC from £12 per user. Each user covers up to 2 devices (extra devices are £8 each). There are no ticket fees on any plan.",
    quote: { text: "No ticket fees on any plan.", source: "Pricing FAQ" },
    link: { label: "See full pricing", href: "/pricing" },
    followUps: ["Are there setup fees?", "How is managed cloud priced?", "Do you offer volume discounts?"],
  },
  {
    id: "cloud-pricing",
    keywords: ["cloud price", "cloud cost", "managed cloud", "cloud bill", "cloud fee", "cloud pricing", "minimum"],
    strong: ["managed cloud", "cloud pricing", "cloud bill"],
    answer:
      "Managed cloud is priced as a percentage of your monthly cloud bill, with published minimums of £750/month on Essentials and £1,950/month on Pro. As your estate grows or shrinks, the fee follows it, and FinOps savings usually pay for the management fee.",
    quote: { text: "FinOps work usually pays for the management fee.", source: "Pricing FAQ" },
    link: { label: "Cloud pricing", href: "/pricing" },
    followUps: ["How much can you cut our cloud bill?", "Do you manage AWS, Azure and GCP?"],
  },
  {
    id: "setup-fees",
    keywords: ["setup", "set up", "onboarding fee", "setup fee", "joining fee", "upfront", "hidden"],
    strong: ["setup fee", "onboarding fee", "setup fees", "hidden"],
    answer:
      "Onboarding for workplace plans is £15 per user, and it's 100% waived on every 12-month agreement. Cloud and infrastructure onboarding is scoped and fixed up front after your free technical assessment, so there are no surprise charges.",
    quote: { text: "100% waived on all 12-month agreements.", source: "Pricing FAQ" },
    link: { label: "Pricing details", href: "/pricing" },
    followUps: ["What are your contract terms?", "How long does onboarding take?"],
  },
  {
    id: "discounts",
    keywords: ["discount", "discounts", "volume", "bundle", "cheaper", "save", "saving", "multi-service", "seat"],
    strong: ["discount", "volume"],
    answer:
      "Seat-band discounts apply automatically: 8% off at 25+ users, 15% off at 150+ users, and dedicated enterprise pricing at 500+. Combining two or more service lines also gives 10% off the lower monthly fee, and 36-month terms get an extra 5%.",
    link: { label: "Pricing", href: "/pricing" },
    followUps: ["What are your contract terms?", "Can I buy just one service?"],
  },
  {
    id: "contract",
    keywords: ["contract", "contracts", "term", "terms", "notice", "cancel", "lock", "locked", "lock-in", "commitment", "rolling", "leave", "exit"],
    strong: ["contract", "notice period", "lock-in", "locked in", "cancel"],
    answer:
      "Standard agreements run for 12 months with annual reviews. Rolling monthly terms are available on workplace and cloud plans (+12% flex premium, 30 days' notice), and 36-month terms get an extra 5% off. There's no lock-in: your infrastructure is managed as code in your own repositories, and if you leave we hand everything over.",
    quote: { text: "If you leave, we hand everything over.", source: "Pricing FAQ" },
    link: { label: "Contract terms", href: "/pricing" },
    followUps: ["Do we keep ownership of our accounts?", "Are there setup fees?"],
  },
  {
    id: "sla",
    keywords: ["sla", "slas", "response", "respond", "response time", "resolution", "p1", "p2", "outage", "down", "broken", "not working", "incident", "urgent", "emergency", "critical", "fast", "quickly", "guarantee", "uptime", "availability"],
    strong: ["sla", "response time", "p1", "outage", "uptime"],
    answer: `P1 critical outages get a response in under 15 minutes on Complete and Complete + SOC, 30 minutes on Business, and 1 hour on Essentials (business hours), with a resolution target under 2 hours. P2 is under 1 hour, P3 under 4 hours, P4 under 8 hours. Cloud Pro carries a 99.99% financially backed availability SLA on multi-zone architectures.`,
    quote: { text: "Under 99.9% uptime: 10% monthly fee credit. Under 99.0%: 50%.", source: "Service Level Agreements" },
    link: { label: "Read our SLAs", href: "/service-level-agreements" },
    followUps: ["Do you offer 24/7 support?", "How much does managed IT cost?"],
  },
  {
    id: "support-hours",
    keywords: ["24/7", "24x7", "hours", "weekend", "weekends", "night", "overnight", "out of hours", "holiday", "always", "follow the sun", "round the clock"],
    strong: ["24/7", "out of hours", "weekend", "follow the sun"],
    answer:
      "Yes. We run a follow-the-sun model across the UK, US and India, so critical incidents are covered 24/7/365 without handover delays. Scheduled out-of-hours engineering work (evenings, weekends, overnight maintenance) is £95/hour.",
    quote: { text: "True 24/7/365 coverage without handover delays.", source: "Devopstrio FAQ" },
    link: { label: "How we work", href: "/how-we-work" },
    followUps: ["What are your SLA response times?", "Where are your teams based?"],
  },
  {
    id: "onsite",
    keywords: ["onsite", "on-site", "on site", "visit", "visits", "engineer", "dispatch", "office", "in person", "day rate"],
    strong: ["on-site", "onsite", "on site", "day rate"],
    answer:
      "Complete plans include one scheduled proactive on-site visit a month. Otherwise on-site work is at our published day rate of £650/day (£350 half day). Emergency on-site dispatch is £195/hour with a 2-hour minimum and a 4-hour arrival commitment.",
    quote: { text: "Emergency on-site: £195/hr, 2-hr min, 4-hr arrival.", source: "Service Level Agreements" },
    link: { label: "Rates & SLAs", href: "/service-level-agreements" },
    followUps: ["Do you cover London?", "How much does managed IT cost?"],
  },
  {
    id: "cloud",
    keywords: ["cloud", "aws", "azure", "gcp", "google cloud", "amazon", "microsoft azure", "multi-cloud", "multicloud", "hybrid", "kubernetes", "k8s", "migration", "migrate"],
    strong: ["aws", "azure", "gcp", "google cloud", "multi-cloud", "kubernetes"],
    answer:
      "Yes. We design, migrate and run workloads on AWS, Azure and Google Cloud, plus hybrid and multi-cloud estates. Our engineers are Microsoft Solutions Partner, AWS and Google Cloud certified, and we manage everything as code with continuous FinOps.",
    link: { label: "Cloud services", href: "/managed-services" },
    followUps: ["How is managed cloud priced?", "How much can you cut our cloud bill?"],
  },
  {
    id: "finops",
    keywords: ["finops", "cut", "reduce", "reduction", "optimise", "optimize", "optimisation", "optimization", "waste", "spend", "bill", "savings"],
    strong: ["finops", "cloud bill", "cost optimisation", "cost optimization", "reduce"],
    answer:
      "Our FinOps assessments typically find 20–40% savings by removing idle resources, rightsizing and using reservations. Savings vary by estate. Managed FinOps starts at £950/month.",
    quote: { text: "Savings typically 20–40%. Savings vary by estate.", source: "FinOps assessments, 2025–2026" },
    link: BOOK,
    followUps: ["How is managed cloud priced?", "Do you manage AWS, Azure and GCP?"],
  },
  {
    id: "security",
    keywords: ["security", "secure", "cyber", "soc", "mdr", "siem", "threat", "hack", "hacked", "ransomware", "breach", "attack", "phishing", "firewall", "edr"],
    strong: ["security", "soc", "cyber", "ransomware", "breach"],
    answer:
      "We run a 24/7 follow-the-sun Security Operations Centre with managed detection and response, from £12 per user per month. We're Cyber Essentials certified and ISO 27001 aligned, and our team handles monitoring, patching, MFA and incident response.",
    link: { label: "Cybersecurity services", href: "/managed-services" },
    followUps: ["Can you get us Cyber Essentials?", "What are your SLA response times?"],
  },
  {
    id: "compliance",
    keywords: ["compliance", "compliant", "cyber essentials", "iso", "27001", "gdpr", "nhs", "dspt", "regulated", "audit", "certification", "certified", "accreditation"],
    strong: ["cyber essentials", "iso", "compliance", "gdpr", "dspt"],
    answer:
      "We provide end-to-end certification readiness: gap audits across firewalls, devices, MFA and user access, remediation, documentation, and guidance through submission for Cyber Essentials and Cyber Essentials Plus. We also support NHS DSPT readiness and work with regulated sectors such as banking and healthcare.",
    quote: { text: "Cyber Essentials certified, ISO 27001 aligned.", source: "Pricing FAQ" },
    link: BOOK,
    followUps: ["Do you work with regulated sectors?", "How do you keep our data secure?"],
  },
  {
    id: "data-ownership",
    keywords: ["ownership", "own", "owner", "access", "control", "root", "admin", "credentials", "data", "sovereignty"],
    strong: ["ownership", "own our", "root access", "lock-in"],
    answer:
      "You keep 100% ownership. Cloud subscriptions, Microsoft 365 tenant, code repositories, domains and credentials stay in your name. We connect with least-privilege, role-based access and build with open tools like Terraform, so there's no vendor lock-in.",
    quote: { text: "Absolute client sovereignty and zero vendor lock-in.", source: "Devopstrio FAQ" },
    link: { label: "How we work", href: "/how-we-work" },
    followUps: ["What are your contract terms?", "How do you keep our data secure?"],
  },
  {
    id: "onboarding",
    keywords: ["onboard", "onboarding", "start", "get started", "begin", "how long", "timeline", "switch", "switching", "transition", "handover", "takeover"],
    strong: ["onboarding", "how long", "get started", "switch"],
    answer:
      "Our 7-stage onboarding is typically complete in 1 to 3 weeks, depending on the size of your estate. We start with non-intrusive discovery, security baselining and documentation, then deploy tooling and shadow your team so there's no disruption.",
    link: BOOK,
    followUps: ["Are there setup fees?", "Can you work alongside our IT team?"],
  },
  {
    id: "co-managed",
    keywords: ["co-managed", "comanaged", "co managed", "internal team", "internal it", "internal", "existing team", "existing it", "own it team", "it manager", "it department", "in-house", "inhouse", "our it team", "alongside", "augment", "overflow"],
    strong: ["co-managed", "in-house", "internal team", "internal it", "existing team", "alongside"],
    answer:
      "Yes. Co-Managed IT gives your team our tooling, overflow helpdesk, Tier 3 escalation and 24/7 cover, from £12 per user per month. Your staff focus on strategic projects while we handle out-of-hours monitoring, patching and complex escalations.",
    link: { label: "Co-managed IT", href: "/pricing" },
    followUps: ["How much does managed IT cost?", "What are your SLA response times?"],
  },
  {
    id: "helpdesk",
    keywords: ["helpdesk", "help desk", "service desk", "ticket", "tickets", "password", "laptop", "printer", "user support", "it support", "microsoft 365", "m365", "office 365", "intune", "email", "outlook", "devices"],
    strong: ["helpdesk", "help desk", "it support", "microsoft 365", "m365"],
    answer:
      "Our Workplace IT plan is your complete IT department: Tier 1–3 helpdesk, Microsoft 365 and device management with Intune, patching, security and user onboarding, from £25 per user per month with no ticket fees.",
    link: { label: "Workplace IT pricing", href: "/pricing" },
    followUps: ["What counts as a user?", "Do you offer 24/7 support?"],
  },
  {
    id: "user-definition",
    keywords: ["what counts", "counts as", "extra device", "how many devices", "device", "headcount"],
    strong: ["what counts", "per device", "extra device"],
    answer:
      "A user is one member of staff with their own login, and each user covers up to 2 devices. Extra devices are £8 each per month.",
    link: { label: "Pricing", href: "/pricing" },
    followUps: ["Do you offer volume discounts?", "How much does managed IT cost?"],
  },
  {
    id: "devops",
    keywords: ["devops", "ci/cd", "cicd", "pipeline", "pipelines", "terraform", "iac", "infrastructure as code", "automation", "sre", "platform engineering", "docker", "containers", "observability", "monitoring"],
    strong: ["devops", "ci/cd", "terraform", "sre"],
    answer:
      "We deliver DevOps and platform engineering: CI/CD pipelines, Terraform infrastructure as code, Kubernetes operations, observability and SRE on-call. Everything lives in your repositories, so your team keeps full visibility.",
    link: { label: "DevOps services", href: "/managed-services" },
    followUps: ["Do you manage AWS, Azure and GCP?", "What are your SLA response times?"],
  },
  {
    id: "locations",
    keywords: ["where", "location", "locations", "based", "office", "offices", "uk", "london", "us", "usa", "india", "country", "countries", "near", "local", "region"],
    strong: ["where are", "based", "london", "locations"],
    answer:
      "Our headquarters is in London (UK), with regional engineering in Tennessee (USA) and round-the-clock Cloud & SOC operations centres in Bengaluru and Chennai (India). We support clients across the UK, US, India and globally.",
    link: { label: "Our locations", href: "/locations" },
    followUps: ["Do you offer 24/7 support?", "Do you do on-site visits?"],
  },
  {
    id: "industries",
    keywords: ["industry", "industries", "sector", "sectors", "finance", "financial", "bank", "banking", "healthcare", "health", "legal", "law", "education", "retail", "manufacturing", "public sector", "charity", "nonprofit"],
    strong: ["industry", "sector", "banking", "healthcare", "regulated"],
    answer:
      "We work across regulated and fast-moving sectors, including banking and financial services, healthcare and the public sector, with sector-specific compliance support such as NHS DSPT readiness.",
    link: { label: "Industries we serve", href: "/industries" },
    followUps: ["Can you get us Cyber Essentials?", "How much does managed IT cost?"],
  },
  {
    id: "different",
    keywords: ["different", "difference", "why", "better", "competitors", "unique", "choose", "versus", "vs", "compare", "advantage"],
    strong: ["why devopstrio", "different", "why choose"],
    answer:
      "Unlike a basic IT company, we're an end-to-end operations partner: Tier 1–3 helpdesk and device management combined with AWS, Azure and GCP engineering, DevOps automation, Kubernetes and a 24/7 SOC, all under one contract with published pricing and contractual SLAs.",
    link: { label: "About Devopstrio", href: "/about" },
    followUps: ["What are your SLA response times?", "How much does managed IT cost?"],
  },
  {
    id: "single-service",
    keywords: ["one service", "just one", "single service", "only need", "pick", "modular", "a la carte"],
    strong: ["just one", "one service", "single service"],
    answer:
      "Yes. Every service line can be bought on its own. Combine two or more and you get 10% off the lower monthly fee.",
    link: { label: "Pricing", href: "/pricing" },
    followUps: ["Do you offer volume discounts?", "What are your contract terms?"],
  },
  {
    id: "licensing",
    keywords: ["license", "licence", "licenses", "licences", "licensing", "subscription", "subscriptions", "software"],
    strong: ["license", "licence", "licensing"],
    answer:
      "You keep root ownership of all Microsoft 365, Google Workspace and third-party software. We can bill direct or consolidate licensing to unlock partner discounts.",
    link: { label: "Pricing FAQ", href: "/pricing" },
    followUps: ["Do we keep ownership of our accounts?", "How much does managed IT cost?"],
  },
  {
    id: "contact",
    keywords: ["contact", "call", "phone", "speak", "talk", "human", "person", "agent", "representative", "email", "whatsapp", "demo", "meeting", "book", "sales", "consultation"],
    strong: ["talk to", "speak to", "human", "book", "demo", "phone", "contact"],
    answer: `You can talk to an engineer directly: call ${siteConfig.phoneDisplay}, message us on WhatsApp (${siteConfig.whatsapp}), or email ${siteConfig.email}. Or book a free 30-minute call and we'll come prepared with questions about your setup.`,
    link: BOOK,
    followUps: ["How much does managed IT cost?", "How long does onboarding take?"],
  },
];

export const KB_GREETING = {
  answer:
    "Hi! I'm the Devopstrio assistant. Ask me about pricing, SLAs, cloud, security, onboarding or anything about how we work.",
  followUps: SUPPORT_SUGGESTIONS,
};

export const KB_THANKS = {
  answer: "You're welcome! Anything else I can help with? If you'd like a tailored answer, an engineer can take you through it on a free call.",
  link: BOOK,
};

export const KB_FALLBACK = {
  answer: `I don't have a confirmed answer for that, and I'd rather not guess. An engineer can answer it properly: call ${siteConfig.phoneDisplay}, WhatsApp ${siteConfig.whatsapp}, or email ${siteConfig.email}.`,
  link: BOOK,
  followUps: SUPPORT_SUGGESTIONS.slice(0, 3),
};

// -------------------------------------------------------------
// Matching
// -------------------------------------------------------------

function normalise(text: string): string {
  return ` ${text.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9/+£%.-]+/g, " ").replace(/\s+/g, " ").trim()} `;
}

function hit(q: string, tokens: string[], kw: string): boolean {
  const k = kw.toLowerCase();
  if (k.includes(" ") || /[^a-z0-9]/.test(k)) return q.includes(` ${k} `) || q.includes(` ${k}`);
  return tokens.some((t) => t === k || t === `${k}s` || k === `${t}s` || (k.length >= 5 && t.startsWith(k)) || (t.length >= 5 && k.startsWith(t) && t.length >= k.length - 2));
}

export interface KbReply {
  intentId: string;
  answer: string;
  quote?: { text: string; source: string };
  link?: KbLink;
  followUps?: string[];
}

export function answerQuestion(question: string, askedIds: string[] = []): KbReply {
  const q = normalise(question);
  const tokens = q.trim().split(" ");

  if (/^ (hi|hello|hey|hiya|good (morning|afternoon|evening))\b/.test(q) && tokens.length <= 4) {
    return { intentId: "greeting", ...KB_GREETING };
  }
  if (/\b(thanks|thank you|cheers|thx|great|perfect|ok thanks)\b/.test(q) && tokens.length <= 5) {
    return { intentId: "thanks", ...KB_THANKS };
  }

  const scored = KB_INTENTS.map((intent) => {
    let score = 0;
    for (const kw of intent.keywords) if (hit(q, tokens, kw)) score += kw.includes(" ") ? 2 : 1;
    for (const kw of intent.strong ?? []) if (hit(q, tokens, kw)) score += 2;
    return { intent, score };
  })
    // Specific topics (co-managed, cloud, on-site...) carry their own prices, so
    // they beat the general pricing answer when both match.
    .map((s, _i, all) =>
      s.intent.id === "pricing" && all.some((o) => o.intent.id !== "pricing" && o.score >= 2)
        ? { ...s, score: s.score - 1.5 }
        : s
    )
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    return { intentId: "fallback", ...KB_FALLBACK };
  }

  const best = scored[0].intent;
  // Offer the runner-up topic as the first follow-up when it is also relevant.
  const runnerUp = scored[1] && scored[1].score >= 3 ? scored[1].intent : undefined;
  const runnerUpPrompt = runnerUp ? suggestionFor(runnerUp) : undefined;
  const followUps = [runnerUpPrompt, ...(best.followUps ?? [])]
    .filter((f): f is string => !!f)
    .filter((f, i, arr) => arr.indexOf(f) === i)
    .filter((f) => !askedIds.includes(intentForSuggestion(f) ?? ""))
    .slice(0, 3);

  return { intentId: best.id, answer: best.answer, quote: best.quote, link: best.link, followUps };
}

const SUGGESTION_BY_INTENT: Record<string, string> = {
  pricing: "How much does managed IT cost?",
  "cloud-pricing": "How is managed cloud priced?",
  "setup-fees": "Are there setup fees?",
  discounts: "Do you offer volume discounts?",
  contract: "What are your contract terms?",
  sla: "What are your SLA response times?",
  "support-hours": "Do you offer 24/7 support?",
  onsite: "Do you do on-site visits?",
  cloud: "Do you manage AWS, Azure and GCP?",
  finops: "How much can you cut our cloud bill?",
  security: "How do you keep our data secure?",
  compliance: "Can you get us Cyber Essentials?",
  "data-ownership": "Do we keep ownership of our accounts?",
  onboarding: "How long does onboarding take?",
  "co-managed": "Can you work alongside our IT team?",
  locations: "Where are your teams based?",
};

function suggestionFor(intent: KbIntent): string | undefined {
  return SUGGESTION_BY_INTENT[intent.id];
}

function intentForSuggestion(s: string): string | undefined {
  return Object.entries(SUGGESTION_BY_INTENT).find(([, v]) => v === s)?.[0];
}
