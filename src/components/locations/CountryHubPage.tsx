import React from "react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AccordionFaqSection } from "@/components/ui/AccordionFaqSection";
import { ServiceCta } from "@/components/services/detail/ServiceCta";
import { OFFICES, servicesForOffice, officeServiceSlug, cityHubSlug, officeSitesIn } from "@/data/localSeo";
import { LOCAL_CITIES } from "@/data/localCities";
import { LOCAL_COUNTRIES, countryHubSlug, type LocalCountry } from "@/data/localCountries";
import { extraFaqs, GettingStarted } from "./localExtras";

const SITE = "https://msp.devopstrio.co.uk";
const GLASS = "glass-card border border-white/[0.08]";
const METRICS = [
  { value: "< 15 min", label: "P1 Response Target", description: "Critical incidents picked up fast, any hour." },
  { value: "99.99%", label: "Uptime Target", description: "Proactive monitoring that prevents downtime." },
  { value: "24/7/365", label: "Support Coverage", description: "Monitoring and service desk that never closes." },
  { value: "100%", label: "Client Ownership", description: "Your accounts, licences and data stay yours." },
];

/** Digits white, symbols and units in the accent colour. */
function Metric({ value }: { value: string }) {
  return (
    <>
      {value.split(/(\d+(?:[.,/]\d+)*)/).filter(Boolean).map((part, i) => (
        <span key={i} className={/^\d/.test(part) ? "text-white" : "text-rose-500"}>
          {part}
        </span>
      ))}
    </>
  );
}

export interface CityLink {
  name: string;
  href: string;
  office?: boolean;
}

/** Office cities plus every city hub, grouped by region. */
export function citiesByRegion(c: LocalCountry): [string, CityLink[]][] {
  const groups = new Map<string, CityLink[]>();
  const add = (region: string, link: CityLink) => groups.set(region, [...(groups.get(region) ?? []), link]);

  const officeRegion: Record<string, string> = { london: "London", nashville: "Tennessee", bengaluru: "Karnataka", chennai: "Tamil Nadu" };
  for (const key of c.offices) {
    const href = key === "london" ? "/locations/it-support-london" : `/locations/${officeServiceSlug("managed-it-services", key)}`;
    add(officeRegion[key], { name: OFFICES[key].city, href, office: true });
  }
  const officeCities = new Set(officeSitesIn(c.country).map((o) => o.city));
  for (const city of LOCAL_CITIES.filter((x) => x.country === c.country)) {
    add(city.region, { name: city.name, href: `/locations/${cityHubSlug(city.slug)}`, office: officeCities.has(city.name) });
  }
  return [...groups.entries()];
}

export function CountryHubPage({ country: c }: { country: LocalCountry }) {
  const slug = countryHubSlug(c.key);
  const offices = c.offices.map((k) => OFFICES[k]);
  const primary = OFFICES[c.primaryOffice];
  const services = servicesForOffice(primary);
  const regions = citiesByRegion(c);
  const sites = officeSitesIn(c.country);
  const cityCount = regions.reduce((n, [, list]) => n + list.length, 0);
  const industries = [...new Map(offices.flatMap((o) => o.industries).map((i) => [i.slug, i])).values()];
  const regulations = [...new Set(offices.flatMap((o) => o.regulations))];
  const others = LOCAL_COUNTRIES.filter((x) => x.key !== c.key);
  const faqs = [
    ...c.faqs,
    ...extraFaqs({
      place: c.key === "india" ? "Indian" : c.key === "uk" ? "UK" : "US",
      country: c.country,
      regulations,
      topic: "managed IT",
      deliveredFrom: offices.length > 1 ? "our Bengaluru and Chennai offices" : primary.officeNote,
    }),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${SITE}/locations/${slug}#service`,
        name: c.heroTitle,
        serviceType: "Managed IT Services",
        provider: { "@id": `${SITE}/#organization` },
        areaServed: { "@type": "Country", name: c.name },
        url: `${SITE}/locations/${slug}`,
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
        <Breadcrumbs currentPath={`/locations/${slug}`} items={[{ name: "Locations", href: "/locations" }, { name: c.name }]} />
      </div>

      {/* Hero */}
      <section className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 sm:pt-20 sm:pb-16 text-center space-y-6">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 h-64 w-[36rem] max-w-full rounded-full bg-rose-600/15 blur-[110px]" />
        <p className="relative text-sm sm:text-base font-light text-zinc-400">{c.tagline}</p>
        <h1 className="relative text-4xl sm:text-5xl md:text-6xl font-light tracking-tight leading-[1.1] text-balance">{c.heroTitle}</h1>
        <p className="relative text-lg sm:text-xl text-zinc-300 font-light leading-relaxed max-w-3xl mx-auto">{c.heroSubheadline}</p>
        <div className="relative flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2">
          <Link href="/request-consultation" className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white text-black text-base font-medium hover:bg-zinc-200 transition-colors">
            Talk to an Expert
          </Link>
          <Link href="/request-it-assessment" className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white/[0.08] border border-white/15 text-white text-base font-medium hover:bg-white/[0.14] transition-colors">
            Get a Free IT Assessment
          </Link>
        </div>
      </section>

      {/* Key numbers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {METRICS.map((m) => (
            <div key={m.label} className="flex flex-col justify-between gap-10 rounded-xl bg-zinc-900/80 border border-white/[0.06] p-6 sm:p-7 min-h-[13rem]">
              <p className="text-5xl sm:text-6xl font-light tracking-tight whitespace-nowrap" aria-label={m.value}>
                <Metric value={m.value} />
              </p>
              <div className="space-y-1">
                <p className="text-lg sm:text-xl font-normal text-white">{m.label}</p>
                <p className="text-sm sm:text-base font-light text-zinc-400">{m.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Challenges */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight leading-[1.1]">
              IT Challenges in <span className="font-normal text-rose-500">{c.inText}</span>
            </h2>
            <p className="text-base sm:text-lg font-light text-zinc-300 leading-relaxed">
              What we hear most from organisations across {c.inText}, and what we fix first.
            </p>
          </div>
          <ul className="lg:col-span-7 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {c.challenges.map((ch) => (
              <li key={ch} className="py-5 flex items-start gap-3 text-base sm:text-lg font-light text-zinc-200 leading-relaxed">
                <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                {ch}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What we deliver */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight">What We Deliver</h2>
          <p className="text-base sm:text-lg text-zinc-300 font-light">Core services for organisations across {c.inText}.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {c.deliver.map((d) => (
            <div key={d.title} className="rounded-3xl border border-white/15 bg-white/[0.06] backdrop-blur-xl p-6 sm:p-7 space-y-3 min-h-[12rem]">
              <h3 className="text-lg sm:text-xl font-normal text-white leading-snug">{d.title}</h3>
              <p className="text-base font-light text-zinc-300 leading-relaxed">{d.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Offices + coverage */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight">
            Our {sites.length > 1 ? "Offices" : "Office"} in {c.nameIn}
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-light">Where our teams are based. Client support runs 24/7/365.</p>
        </div>
        <div className={`grid grid-cols-1 sm:grid-cols-2 ${sites.length + 1 === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"} gap-5`}>
          {sites.map((o) => (
            <div key={o.address} className={`${GLASS} p-7 sm:p-9 flex flex-col gap-6`}>
              <div className="space-y-1">
                <h3 className="text-2xl sm:text-3xl font-light text-white">{o.city}</h3>
                <p className="text-base text-rose-400">{o.role}</p>
              </div>
              <dl className="space-y-5 text-base sm:text-lg font-light">
                <div><dt className="text-sm text-zinc-500">Address</dt><dd className="text-zinc-100">{o.address}</dd></div>
              </dl>
              <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2">
                <Link href={o.href} className="text-base text-white underline underline-offset-4 decoration-white/30 hover:decoration-white">
                  IT services in {o.city}
                </Link>
                <a href={o.mapUrl} target="_blank" rel="noopener noreferrer" className="text-base text-zinc-300 underline underline-offset-4 decoration-white/20 hover:text-white">
                  View on Google Maps
                </a>
              </div>
            </div>
          ))}
          <div className={`${GLASS} p-7 sm:p-9 space-y-6`}>
            <h3 className="text-2xl sm:text-3xl font-light text-white">Coverage</h3>
            <dl className="space-y-5 text-base sm:text-lg font-light">
              <div><dt className="text-sm text-zinc-500">Cities we support</dt><dd className="text-zinc-100">{cityCount} cities across {c.inText}</dd></div>
              <div><dt className="text-sm text-zinc-500">Support hours</dt><dd className="text-zinc-100">24/7/365, delivered remotely</dd></div>
              <div><dt className="text-sm text-zinc-500">Regulations we align with</dt><dd className="text-zinc-100">{regulations.slice(0, 4).join(" · ")}</dd></div>
            </dl>
          </div>
        </div>
      </section>

      {/* Cities by region */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight">Cities We Support in {c.nameIn}</h2>
          <p className="text-base sm:text-lg text-zinc-300 font-light">Choose your city for local details, regulations and FAQs.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-4 sm:gap-5">
          {regions.map(([region, list]) => (
            <div key={region} className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)] rounded-3xl border border-white/15 bg-white/[0.06] backdrop-blur-xl p-6 sm:p-7 space-y-4">
              <h3 className="text-lg sm:text-xl font-normal text-white">{region}</h3>
              <ul className="flex flex-wrap gap-2">
                {list.map((city) => (
                  <li key={city.href}>
                    <Link
                      href={city.href}
                      className={`inline-block rounded-full border px-4 py-2 text-base font-light transition-colors ${
                        city.office ? "border-rose-500/50 text-white hover:border-rose-400" : "border-white/15 text-zinc-300 hover:text-white hover:border-white/30"
                      }`}
                    >
                      {city.name}
                      {city.office && <span className="text-rose-400"> · Office</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight">Our Services in {c.nameIn}</h2>
          <p className="text-base sm:text-lg text-zinc-300 font-light">Every service we run, delivered from {primary.officeNote}.</p>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 border-t border-white/[0.08]">
          {services.map((s) => (
            <li key={s.key} className="border-b border-white/[0.08]">
              <Link href={`/locations/${officeServiceSlug(s.key, primary.key)}`} className="block py-4 text-base sm:text-lg font-light text-zinc-300 hover:text-white transition-colors">
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Industries */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-light tracking-tight">Industries We Support in {c.nameIn}</h2>
        <ul className="flex flex-wrap justify-center gap-3">
          {industries.map((ind) => (
            <li key={ind.slug}>
              <Link href={`/industries/${ind.slug}`} className="inline-block rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-base font-light text-zinc-200 hover:text-white hover:border-white/30 transition-colors">
                {ind.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <GettingStarted place={c.inText.replace(/^the /, "")} />

      <AccordionFaqSection
        headerAlign="center"
        title={`Managed IT in ${c.name}: FAQs`}
        subtitle={`Common questions from organisations across ${c.inText}.`}
        items={faqs.map((f) => ({ question: f.q, answer: f.a }))}
      />

      {/* Other countries */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-6 text-center">
        <h2 className="text-2xl sm:text-3xl font-light tracking-tight">Other Countries We Support</h2>
        <ul className="flex flex-wrap justify-center gap-3">
          {others.map((o) => (
            <li key={o.key}>
              <Link href={`/locations/${countryHubSlug(o.key)}`} className="inline-block rounded-full border border-white/15 px-5 py-2.5 text-base font-light text-zinc-300 hover:text-white hover:border-white/30 transition-colors">
                {o.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ServiceCta
        serviceTitle={c.heroTitle}
        finalCta={{
          heading: `Managed IT for ${c.name}`,
          description: `Book a 30-minute call, or request a free assessment of your IT, cloud and security. Our team supports organisations across ${c.inText} 24/7.`,
          primaryLabel: "Book a 30-Minute Call",
          primaryHref: "/request-consultation",
          secondaryLabel: "Get a Free IT Assessment",
          secondaryHref: "/request-it-assessment",
        }}
      />
    </div>
  );
}
