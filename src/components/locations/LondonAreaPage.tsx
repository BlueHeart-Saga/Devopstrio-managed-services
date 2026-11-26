import React from "react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AccordionFaqSection } from "@/components/ui/AccordionFaqSection";
import { ServiceCta } from "@/components/services/detail/ServiceCta";
import { locationsData, type LocationDetail } from "@/data/locationsData";
import { OFFICES, servicesForOffice, officeServiceSlug, officeSitesIn } from "@/data/localSeo";
import { extraFaqs, GettingStarted } from "./localExtras";

const GLASS = "glass-card border border-white/[0.08]";
const LOC_CRUMB = { name: "Locations", href: "/locations" };
const UK_CRUMB = { name: "United Kingdom", href: "/locations/managed-it-services-uk" };
/** Column class per item count so rows are always full. */
const COLS: Record<number, string> = { 1: "lg:grid-cols-1", 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" };

/** Digits white, symbols and units in the accent colour ("< 15 min", "99.99%"). */
function Metric({ value }: { value: string }) {
  return (
    <>
      {value.split(/(\d+(?:[.,]\d+)?)/).filter(Boolean).map((part, i) => (
        <span key={i} className={/^\d/.test(part) ? "text-white" : "text-rose-500"}>
          {part}
        </span>
      ))}
    </>
  );
}

export function LondonAreaPage({ location }: { location: LocationDetail }) {
  const london = OFFICES.london;
  const isLondonHub = location.slug === "it-support-london";
  const faqs = [
    ...location.faqs,
    ...extraFaqs({
      place: location.name.replace(/\s*\(.*\)$/, ""),
      country: "UK",
      regulations: london.regulations,
      topic: "IT support",
      deliveredFrom: london.officeNote,
    }),
  ];
  const otherAreas = locationsData.filter((l) => l.slug !== location.slug);
  const londonServices = servicesForOffice(london);

  const site = "https://msp.devopstrio.co.uk";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${site}/locations/${location.slug}#service`,
        name: location.heroTitle,
        serviceType: "IT Support",
        provider: { "@id": `${site}/#organization` },
        areaServed: { "@type": "Place", name: location.area },
        url: `${site}/locations/${location.slug}`,
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <div className="bg-black min-h-screen text-white font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Breadcrumbs
          currentPath={`/locations/${location.slug}`}
          items={
            isLondonHub
              ? [LOC_CRUMB, UK_CRUMB, { name: "London" }]
              : [LOC_CRUMB, UK_CRUMB, { name: "London", href: "/locations/it-support-london" }, { name: location.name }]
          }
        />
      </div>

      {/* Hero */}
      <section className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 sm:pt-20 sm:pb-16 text-center space-y-6">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 h-64 w-[36rem] max-w-full rounded-full bg-rose-600/15 blur-[110px]" />
        <p className="relative text-sm sm:text-base font-light text-zinc-400">
          {location.tagline} · {location.postcode}
        </p>
        <h1 className="relative text-4xl sm:text-5xl md:text-6xl font-light tracking-tight leading-[1.1] text-balance">
          {location.heroTitle}
        </h1>
        <p className="relative text-lg sm:text-xl text-zinc-300 font-light leading-relaxed max-w-3xl mx-auto">{location.heroSubheadline}</p>
        <div className="relative flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2">
          <Link href="/request-consultation" className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white text-black text-base font-medium hover:bg-zinc-200 transition-colors">
            Talk to our London team
          </Link>
          <Link href="/request-it-assessment" className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white/[0.08] border border-white/15 text-white text-base font-medium hover:bg-white/[0.14] transition-colors">
            Get a Free IT Assessment
          </Link>
        </div>
      </section>

      {/* Key numbers: equal cards, count matched to data */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid grid-cols-1 sm:grid-cols-2 ${COLS[location.whyChooseUs.length] ?? "lg:grid-cols-4"} gap-3 sm:gap-4`}>
          {location.whyChooseUs.map((w) => (
            <div key={w.label} className="flex flex-col justify-between gap-10 rounded-xl bg-zinc-900/80 border border-white/[0.06] p-6 sm:p-7 min-h-[13rem]">
              <p className="text-5xl sm:text-6xl font-light tracking-tight whitespace-nowrap" aria-label={w.metric}>
                <Metric value={w.metric} />
              </p>
              <div className="space-y-1">
                <p className="text-lg sm:text-xl font-normal text-white">{w.label}</p>
                <p className="text-sm sm:text-base font-light text-zinc-400">{w.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Challenges: heading left, list right */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight leading-[1.1]">
              IT Challenges in <span className="font-normal text-rose-500">{location.name.replace(/\s*\(.*\)$/, "")}</span>
            </h2>
            <p className="text-base sm:text-lg font-light text-zinc-300 leading-relaxed">
              What we hear most from businesses in {location.postcode}, and what we fix first.
            </p>
          </div>
          <ul className="lg:col-span-7 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {location.localChallenges.map((c) => (
              <li key={c} className="py-5 flex items-start gap-3 text-base sm:text-lg font-light text-zinc-200 leading-relaxed">
                <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services offered: glass cards, count matched to data */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight">What We Deliver</h2>
          <p className="text-base sm:text-lg text-zinc-300 font-light">Core services for organisations in {location.area}.</p>
        </div>
        <div className={`grid grid-cols-1 sm:grid-cols-2 ${COLS[location.servicesOffered.length] ?? "lg:grid-cols-4"} gap-4 sm:gap-5`}>
          {location.servicesOffered.map((s) => (
            <div key={s.title} className="rounded-3xl border border-white/15 bg-white/[0.06] backdrop-blur-xl p-6 sm:p-7 space-y-3 min-h-[12rem]">
              <h3 className="text-lg sm:text-xl font-normal text-white leading-snug">{s.title}</h3>
              <p className="text-base font-light text-zinc-300 leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Office + response details, industries */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className={`${GLASS} p-7 sm:p-9 space-y-6`}>
            <h2 className="text-2xl sm:text-3xl font-light text-white">Response and coverage</h2>
            <dl className="space-y-5 text-base sm:text-lg font-light">
              <div><dt className="text-sm text-zinc-500">Remote response</dt><dd className="text-zinc-100">{location.responseTime}</dd></div>
              <div><dt className="text-sm text-zinc-500">On-site visits</dt><dd className="text-zinc-100">{location.onsiteEta}</dd></div>
              <div>
                <dt className="text-sm text-zinc-500">London offices</dt>
                {officeSitesIn("UK").map((o) => (
                  <dd key={o.address} className="text-zinc-100">
                    {o.address} <span className="text-zinc-500">· {o.role}</span>
                  </dd>
                ))}
              </div>
              <div><dt className="text-sm text-zinc-500">Support hours</dt><dd className="text-zinc-100">24/7/365</dd></div>
            </dl>
          </div>
          <div className={`${GLASS} p-7 sm:p-9 space-y-6`}>
            <h2 className="text-2xl sm:text-3xl font-light text-white">Sectors we support</h2>
            <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {location.keyIndustries.map((ind) => (
                <li key={ind} className="py-4 flex items-start gap-3 text-base sm:text-lg font-light text-zinc-200">
                  <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400" />
                  {ind}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <GettingStarted place={location.name.replace(/\s*\(.*\)$/, "")} />

      <AccordionFaqSection
        headerAlign="center"
        title={`IT Support in ${location.name.replace(/\s*\(.*\)$/, "")}: FAQs`}
        subtitle={`Common questions from businesses in ${location.area}.`}
        items={faqs.map((f) => ({ question: f.q, answer: f.a }))}
      />

      {/* London services + other areas */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        <div className="space-y-8">
          <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-center">Our Services in London</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 border-t border-white/[0.08]">
            {londonServices.map((s) => (
              <li key={s.key} className="border-b border-white/[0.08]">
                <Link href={`/locations/${officeServiceSlug(s.key, "london")}`} className="block py-4 text-base sm:text-lg font-light text-zinc-300 hover:text-white transition-colors">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-light tracking-tight">Other London Areas</h2>
          <ul className="flex flex-wrap justify-center gap-3">
            {otherAreas.map((a) => (
              <li key={a.slug}>
                <Link href={`/locations/${a.slug}`} className="inline-block rounded-full border border-white/15 px-5 py-2.5 text-base font-light text-zinc-300 hover:text-white hover:border-white/30 transition-colors">
                  {a.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ServiceCta
        serviceTitle={`IT Support ${location.name}`}
        finalCta={{
          heading: `IT Support for ${location.name.replace(/\s*\(.*\)$/, "")}`,
          description: "Book a 30-minute call with our London team, or request a free assessment of your IT, cloud and security.",
          primaryLabel: "Book a 30-Minute Call",
          primaryHref: "/request-consultation",
          secondaryLabel: "Get a Free IT Assessment",
          secondaryHref: "/request-it-assessment",
        }}
      />
    </div>
  );
}
