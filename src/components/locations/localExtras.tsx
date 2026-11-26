import React from "react";
import type { Country } from "@/data/localSeo";

/** Data residency wording per country (regions the major clouds actually run). */
const DATA_REGIONS: Record<Country, string> = {
  UK: "UK regions such as Azure UK South and UK West, AWS London and Google Cloud London",
  US: "US regions on Azure, AWS and Google Cloud, chosen to match your compliance needs",
  India: "India regions such as Azure Central and South India, AWS Mumbai and Hyderabad, and Google Cloud Mumbai and Delhi",
};

interface ExtraFaqInput {
  place: string;
  country: Country;
  regulations: string[];
  /** e.g. "managed IT" or "Azure cost optimization" */
  topic: string;
  /** e.g. "our London office" */
  deliveredFrom: string;
}

/** Seven additional, page-specific FAQs (built from the page's own city/office data). */
export function extraFaqs({ place, country, regulations, topic, deliveredFrom }: ExtraFaqInput): { q: string; a: string }[] {
  return [
    {
      q: `How quickly can you start ${topic} for ${/^(UK|US|Uni|Eu)/.test(place) ? "a" : /^[aeiou]/i.test(place) ? "an" : "a"} ${place} organisation?`,
      a: `Most onboarding takes 7 to 14 business days. We start with a discovery call and an assessment of your current environment, then set up monitoring, access and runbooks before taking over day-to-day operations from ${deliveredFrom}.`,
    },
    {
      q: `Is support available 24/7 for ${place} businesses?`,
      a: `Yes. ${place} clients get 24/7/365 monitoring and service desk coverage, with a < 15 min response target for P1 incidents, whatever time the issue happens.`,
    },
    {
      q: `Where will our data be hosted?`,
      a: `We keep data in the regions your obligations require, typically ${DATA_REGIONS[country]}. Your accounts and data stay in your name throughout.`,
    },
    {
      q: `Which regulations do you help ${place} organisations meet?`,
      a: `We align ${topic} with ${regulations.slice(0, 3).join(", ")}${regulations.length > 3 ? " and related standards" : ""}, and provide documentation you can use for audits and board reporting.`,
    },
    {
      q: `Can you work alongside our in-house IT team?`,
      a: `Yes. Many ${place} organisations use us in a co-managed model: your team keeps ownership of strategy and key systems while we take on 24/7 monitoring, routine operations and escalations.`,
    },
    {
      q: `How is ${topic} priced?`,
      a: `We agree a clear monthly price based on scope, such as users, devices or cloud environments, with no surprise invoices. See our pricing page or ask for a tailored quote after a free assessment.`,
    },
    {
      q: `Do we keep ownership of our accounts and systems?`,
      a: `Yes. You keep 100% ownership of your cloud subscriptions, licences and data. We work through delegated, audited access and use standard tools, so there is no lock-in.`,
    },
  ];
}

const STEPS = (place: string) => [
  { title: "Discovery call", text: `A 30-minute conversation about your ${place} organisation, your systems and what you need from IT.` },
  { title: "Free assessment", text: "A review of your IT, cloud and security posture, with a clear list of risks and quick wins." },
  { title: "Onboarding", text: "We set up monitoring, access and runbooks, typically within 7 to 14 business days." },
  { title: "Run and improve", text: "24/7 operations with monthly reporting and regular reviews of cost, security and reliability." },
];

/** "Getting Started in {place}": four onboarding steps, glass cards. */
export function GettingStarted({ place }: { place: string }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <div className="text-center space-y-3">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight">
          Getting Started <span className="font-normal text-rose-500">in {place}</span>
        </h2>
        <p className="text-base sm:text-lg text-zinc-300 font-light">From first call to fully managed in four steps.</p>
      </div>
      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {STEPS(place).map((s, i) => (
          <li key={s.title} className="rounded-3xl border border-white/15 bg-white/[0.06] backdrop-blur-xl p-6 sm:p-7 space-y-3">
            <span className="block text-sm font-light text-zinc-500">Step {i + 1}</span>
            <h3 className="text-lg sm:text-xl font-normal text-white">{s.title}</h3>
            <p className="text-base font-light text-zinc-300 leading-relaxed">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
