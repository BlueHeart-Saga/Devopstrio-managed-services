import React from "react";
import { Plus, Minus } from "lucide-react";
import { getPlainText } from "@/components/seo/Schemas";

/**
 * Site-wide FAQ section. Every page renders its FAQ through this component so
 * the UI, the header and the Q&A count stay identical everywhere.
 *
 * SEO notes:
 *  - Built on native <details>/<summary>: every answer is in the server HTML
 *    (no conditional rendering, no aria-hidden), works without JavaScript and is
 *    fully indexed by Google while still collapsing visually.
 *  - Emits FAQPage JSON-LD built from exactly the items shown on screen, so the
 *    structured data always matches the visible content. Pages must NOT emit
 *    their own FAQPage schema as well (duplicate FAQPage is a Search Console error).
 */

export const FAQ_COUNT = 8;
export const FAQ_TITLE = "Questions we get asked every day.";

export interface FaqItemWithTags {
  question: string;
  answer: React.ReactNode;
  tags?: string[];
}

export interface AccordionFaqSectionProps {
  /** Subject used in the default subtitle and in supplementary questions, e.g. "Azure Managed Services". */
  topic?: string;
  title?: string;
  subtitle?: string;
  items: FaqItemWithTags[];
  /** Top up to FAQ_COUNT with standard Devopstrio questions when a page has fewer. Defaults to true. */
  fill?: boolean;
  /** Emit FAQPage JSON-LD. Defaults to true. */
  schema?: boolean;
  /** Anchor id for the section. */
  id?: string;
  className?: string;
}

/** A standard question, skipped when `covers` matches a question the page already has. */
type SupplementaryFaq = FaqItemWithTags & { covers: RegExp };

/** Standard questions used to top up pages that have fewer than FAQ_COUNT items. */
export function getSupplementaryFaqs(topic: string): SupplementaryFaq[] {
  return [
    {
      covers: /different|why (choose|devopstrio)/i,
      question: `What makes Devopstrio different from other providers for ${topic}?`,
      answer: `We reject junior triage scripts and slow ticketing queues. Every ${topic} engagement is steered directly by certified principal architects and senior SRE engineers with 24/7 follow-the-sun coverage across the UK, US and India.`,
      tags: ["Principal-Led", "Zero Tier-1 Scripts", "Follow-the-Sun SRE"],
    },
    {
      covers: /pric(e|ing)|how much/i,
      question: `How do you price and structure agreements for ${topic}?`,
      answer: `We provide flat, transparent monthly pricing with no surprise invoices. Our global delivery model typically delivers 15–50% direct savings compared to in-house hiring or legacy consultancy retainers.`,
      tags: ["15–50% Direct Savings", "Fixed-Scope Available", "Transparent Billing"],
    },
    {
      covers: /\bSLAs?\b|response time/i,
      question: `What contractual SLAs do you commit to for ${topic}?`,
      answer: `We commit to under 15-minute response times for critical production outages with 99.99% availability targets, backed by contractual service credits in the Master Services Agreement.`,
      tags: ["< 15-Min Critical SLA", "99.99% Availability", "Contractual Credits"],
    },
    {
      covers: /\b(own|ownership|lock-in)\b/i,
      question: `Do we retain full ownership of our code, infrastructure and accounts?`,
      answer: `Yes. You retain 100% root ownership of all cloud subscriptions, repositories and configurations. We operate with open-source and standard tooling, so there is no proprietary lock-in.`,
      tags: ["100% Client Ownership", "Zero Vendor Lock-in", "Root Ownership"],
    },
    {
      covers: /onboard|how (quickly|long)/i,
      question: `How quickly can Devopstrio onboard our environment?`,
      answer: `Standard onboarding takes 7 to 14 business days. We start with a non-intrusive discovery audit under mutual NDA, configure continuous observability and integrate without disrupting your workflows.`,
      tags: ["7–14 Day Fast Track", "Non-Intrusive Intake", "Mutual NDA"],
    },
    {
      covers: /complian|data (security|privacy|protection)/i,
      question: `How do you ensure data security, privacy and compliance?`,
      answer: `We are ISO 27001 aligned and Cyber Essentials accredited. Every access credential, architecture diagram and pipeline is secured under strict zero-trust access controls.`,
      tags: ["ISO 27001 Aligned", "Zero-Trust Security", "Cyber Essentials"],
    },
    {
      covers: /co-?manag|(alongside|existing|in-house|internal) .*team/i,
      question: `Can you co-manage our existing setup alongside our internal team?`,
      answer: `Yes. Our co-managed model lets our engineers augment your internal team, taking on 24/7 shifts, deep infrastructure work and incident escalations.`,
      tags: ["Co-Managed Model", "Team Augmentation", "24/7 Escalation Desk"],
    },
    {
      covers: /finops|cost (optimi|reduc|sav)|(reduce|lower|cut|control) .*(cost|spend|bill)/i,
      question: `How do you handle cloud cost optimisation and FinOps?`,
      answer: `Every engagement includes ongoing FinOps governance to eliminate idle compute, automate rightsizing and use reservation discounts, regularly cutting operating costs by 25–40%.`,
      tags: ["25–40% OPEX Reduction", "Continuous Rightsizing", "FinOps Governance"],
    },
  ];
}

/** Dedupe, top up from the supplementary pool, and cap at FAQ_COUNT. */
export function normalizeFaqs(items: FaqItemWithTags[], topic: string, fill = true): FaqItemWithTags[] {
  const seen = new Set<string>();
  const out: FaqItemWithTags[] = [];
  // Skip standard questions on a subject the page already covers, so no page asks the same thing twice.
  const extras = getSupplementaryFaqs(topic).filter((s) => !items.some((i) => s.covers.test(i.question)));
  const pool = fill ? [...items, ...extras] : items;
  for (const item of pool) {
    const key = item.question.trim().toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(item);
    if (out.length === FAQ_COUNT) break;
  }
  return out;
}

export const AccordionFaqSection: React.FC<AccordionFaqSectionProps> = ({
  topic = "managed IT services",
  title = FAQ_TITLE,
  subtitle,
  items,
  fill = true,
  schema = true,
  id = "faqs",
  className = "",
}) => {
  const faqs = normalizeFaqs(items, topic, fill);
  const intro =
    subtitle ??
    `Everything you need to know about ${topic} before we start working together. Can't find what you're looking for? Our team responds to every question — usually within the hour.`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: getPlainText(f.answer) },
    })),
  };

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`py-16 sm:py-24 bg-black text-white relative font-sans ${className}`}
    >
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 sm:mb-14 space-y-3 sm:space-y-4 text-center">
          <h2
            id={`${id}-heading`}
            className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-tight"
          >
            {title}
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-zinc-400 font-light max-w-3xl mx-auto leading-relaxed">
            {intro}
          </p>
        </div>

        <div className="border-t border-white/10 divide-y divide-white/10">
          {faqs.map((item, idx) => (
            <details
              key={item.question}
              name={`${id}-accordion`}
              open={idx === 0}
              className="group"
            >
              <summary className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left cursor-pointer list-none [&::-webkit-details-marker]:hidden focus:outline-none focus-visible:ring-1 focus-visible:ring-rose-400/60 rounded-sm">
                {/* Plain span, not a heading: a <summary> behaves as a button, so a heading
                    inside it adds nothing for assistive tech or search. */}
                <span className="text-base sm:text-lg md:text-xl font-light text-white tracking-wide group-hover:text-rose-400 transition-colors">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className="w-6 h-6 flex items-center justify-center text-zinc-400 group-hover:text-white shrink-0 transition-colors"
                >
                  <Plus className="w-4 h-4 stroke-[1.5] group-open:hidden" />
                  <Minus className="w-4 h-4 stroke-[1.5] hidden group-open:block" />
                </span>
              </summary>

              <div className="pb-6 sm:pb-7 space-y-4">
                <div className="text-sm sm:text-base md:text-lg text-zinc-300 font-light leading-relaxed max-w-4xl">
                  {item.answer}
                </div>
                {item.tags && item.tags.length > 0 && (
                  <ul className="flex flex-wrap gap-2 sm:gap-2.5 pt-2">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="px-3 sm:px-3.5 py-1 rounded-full bg-zinc-900/90 text-zinc-300 border border-white/10 text-xs font-mono font-light tracking-wide shadow-sm"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AccordionFaqSection;
