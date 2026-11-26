import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AccordionFaqSection } from "@/components/ui/AccordionFaqSection";
import { ServiceCta } from "@/components/services/detail/ServiceCta";
import { citiesByRegion } from "@/components/locations/CountryHubPage";
import { OFFICES, LOCAL_SERVICES, OFFICE_SITES, officeSitesIn, officeServiceSlug, type OfficeKey } from "@/data/localSeo";
import { LOCAL_SERVICE_COPY } from "@/data/localServiceCopy";
import { LOCAL_COUNTRIES, countryHubSlug } from "@/data/localCountries";
import { locationsData } from "@/data/locationsData";

const SITE = "https://msp.devopstrio.co.uk";
const GLASS = "glass-card border border-white/[0.08]";
const OFFICE_ORDER: OfficeKey[] = ["london", "nashville", "bengaluru", "chennai"];

export const metadata: Metadata = {
  title: "Locations | Managed IT Services in the UK, India & USA | Devopstrio",
  description:
    "Find Devopstrio managed IT, cloud and cybersecurity services near you. Offices in London, Nashville, Bengaluru and Chennai, supporting cities across the UK, India and the USA 24/7/365.",
  alternates: { canonical: "/locations" },
  openGraph: {
    title: "Devopstrio Locations",
    description: "Managed IT, cloud and cybersecurity across the UK, India and the USA.",
    url: `${SITE}/locations`,
    siteName: "Devopstrio Managed Services",
    type: "website",
  },
};

const officeHubHref = (key: OfficeKey) =>
  key === "london" ? "/locations/it-support-london" : `/locations/${officeServiceSlug("managed-it-services", key)}`;

const FAQS = [
  {
    q: "Where are Devopstrio's offices?",
    a: "We have six offices. In the UK: our Head Office at 128 City Road and our Support Office on Great Portland Street, both in London. In the US: our Sub-Regional Office in Mt. Juliet, Tennessee. In India: our Corporate Office in Bengaluru, our Technology & Operations Center in Chennai and our Innovation Hub in Thoothukudi.",
  },
  {
    q: "Do you support businesses in cities without an office?",
    a: "Yes. Almost all managed IT, cloud and security work is delivered remotely, so we support organisations in cities across the UK, India and the US from our nearest office, with the same response targets.",
  },
  {
    q: "Is the service the same in every location?",
    a: "Yes. Every client gets the same 24/7/365 monitoring, a < 15 min P1 response target and the same service catalogue. Local pages explain the regulations and industries we focus on in each area.",
  },
  {
    q: "Which services are available in each country?",
    a: "All 20 core services are available in every country. Cyber Essentials certification is a UK scheme, so we offer it to UK clients, and vulnerability management is listed for the US and India.",
  },
  {
    q: "Where will our data be hosted?",
    a: "In the cloud regions your obligations require: UK regions for UK clients, US regions for US clients and India regions for Indian clients, unless you choose otherwise. Your accounts and data stay in your name.",
  },
  {
    q: "Can you visit our site?",
    a: "We arrange on-site visits where a project needs them, with London covered by our Support Office on Great Portland Street. Day-to-day support is remote, which is what keeps response times fast.",
  },
];

export default function LocationsPage() {
  const offices = OFFICE_ORDER.map((k) => OFFICES[k]);
  const countries = LOCAL_COUNTRIES.map((c) => {
    const regions = citiesByRegion(c);
    return { c, regions, cityCount: regions.reduce((n, [, l]) => n + l.length, 0) };
  });
  const totalCities = countries.reduce((n, x) => n + x.cityCount, 0);
  const londonAreas = locationsData.filter((l) => l.slug !== "it-support-london");
  const servicePageCount = Object.keys(LOCAL_SERVICE_COPY).length;

  const stats = [
    { value: String(LOCAL_COUNTRIES.length), label: "Countries", description: "United Kingdom, India and the United States." },
    { value: String(OFFICE_SITES.length), label: "Offices", description: "London (2), Tennessee, Bengaluru, Chennai and Thoothukudi." },
    { value: String(totalCities), label: "Cities Supported", description: `Plus ${londonAreas.length} London areas with field support.` },
    { value: "24/7", label: "Coverage Everywhere", description: "Same < 15 min P1 response target in every location." },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: "Devopstrio locations",
        itemListElement: LOCAL_COUNTRIES.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.heroTitle,
          url: `${SITE}/locations/${countryHubSlug(c.key)}`,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <div className="bg-black min-h-screen text-white font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Breadcrumbs currentPath="/locations" items={[{ name: "Locations" }]} />
      </div>

      {/* Hero */}
      <section className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 sm:pt-20 sm:pb-16 text-center space-y-6">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 h-64 w-[36rem] max-w-full rounded-full bg-rose-600/15 blur-[110px]" />
        <p className="relative text-sm sm:text-base font-light text-zinc-400">Offices in London, Tennessee, Bengaluru, Chennai and Thoothukudi</p>
        <h1 className="relative text-4xl sm:text-5xl md:text-6xl font-light tracking-tight leading-[1.1] text-balance">
          Managed IT Services by Location
        </h1>
        <p className="relative text-lg sm:text-xl text-zinc-300 font-light leading-relaxed max-w-3xl mx-auto">
          Find your country, office or city to see the services we run near you, the regulations we align with and how we support organisations in your area.
        </p>
        <div className="relative flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2">
          <Link href="#service-map" className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white text-black text-base font-medium hover:bg-zinc-200 transition-colors">
            Find a Service Near You
          </Link>
          <Link href="/request-consultation" className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white/[0.08] border border-white/15 text-white text-base font-medium hover:bg-white/[0.14] transition-colors">
            Talk to an Expert
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col justify-between gap-10 rounded-xl bg-zinc-900/80 border border-white/[0.06] p-6 sm:p-7 min-h-[13rem]">
              <p className="text-5xl sm:text-6xl font-light tracking-tight text-white">
                {s.value.replace("/7", "")}
                {s.value.includes("/7") && <span className="text-rose-500">/7</span>}
              </p>
              <div className="space-y-1">
                <p className="text-lg sm:text-xl font-normal text-white">{s.label}</p>
                <p className="text-sm sm:text-base font-light text-zinc-400">{s.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Countries */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight">Choose Your Country</h2>
          <p className="text-base sm:text-lg text-zinc-300 font-light">Each country page covers our offices, every city we support and all 20 services.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
          {countries.map(({ c, cityCount, regions }) => (
            <Link
              key={c.key}
              href={`/locations/${countryHubSlug(c.key)}`}
              className="group rounded-3xl border border-white/15 bg-white/[0.06] backdrop-blur-xl p-7 sm:p-8 flex flex-col gap-8 hover:border-white/30 transition-colors"
            >
              <div className="space-y-3">
                <h3 className="text-2xl sm:text-3xl font-light text-white">{c.name}</h3>
                <p className="text-base font-light text-zinc-300 leading-relaxed">{c.tagline}.</p>
              </div>
              <dl className="grid grid-cols-3 gap-4 border-t border-white/[0.08] pt-6">
                <div><dt className="text-sm text-zinc-500">Offices</dt><dd className="text-2xl font-light text-white">{officeSitesIn(c.country).length}</dd></div>
                <div><dt className="text-sm text-zinc-500">Cities</dt><dd className="text-2xl font-light text-white">{cityCount}</dd></div>
                <div><dt className="text-sm text-zinc-500">Regions</dt><dd className="text-2xl font-light text-white">{regions.length}</dd></div>
              </dl>
              <span className="mt-auto text-base text-white underline underline-offset-4 decoration-white/30 group-hover:decoration-white">
                {c.heroTitle}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Offices */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight">Our Offices</h2>
          <p className="text-base sm:text-lg text-zinc-300 font-light">{OFFICE_SITES.length} offices across three countries, one service standard, 24/7/365.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {OFFICE_SITES.map((o) => (
            <div key={o.address} className={`${GLASS} p-6 sm:p-7 flex flex-col gap-5`}>
              <div className="space-y-1">
                <p className="text-sm text-zinc-500">{LOCAL_COUNTRIES.find((c) => c.country === o.country)?.name}</p>
                <h3 className="text-xl sm:text-2xl font-light text-white">{o.city}</h3>
                <p className="text-base text-rose-400">{o.role}</p>
              </div>
              <p className="text-base font-light text-zinc-200">{o.address}</p>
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
        </div>
      </section>

      {/* Service x office map */}
      <section id="service-map" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight">Services by Location</h2>
          <p className="text-base sm:text-lg text-zinc-300 font-light">
            Every service, mapped to every office: {servicePageCount} local service pages in one place.
          </p>
        </div>
        <div className={`${GLASS} overflow-x-auto`}>
          <table className="w-full min-w-[46rem] text-left">
            <thead>
              <tr className="border-b border-white/[0.08]">
                <th scope="col" className="px-5 sm:px-6 py-5 text-sm font-normal text-zinc-500">Service</th>
                {offices.map((o) => (
                  <th key={o.key} scope="col" className="px-4 py-5 text-sm font-normal text-zinc-500 text-center">
                    {o.city}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {LOCAL_SERVICES.map((s) => (
                <tr key={s.key} className="hover:bg-white/[0.03] transition-colors">
                  <th scope="row" className="px-5 sm:px-6 py-4 font-light">
                    <Link href={s.href} className="text-base sm:text-lg text-white hover:text-rose-400 transition-colors">
                      {s.name}
                    </Link>
                  </th>
                  {offices.map((o) => {
                    const slug = officeServiceSlug(s.key, o.key);
                    const available = (!s.countries || s.countries.includes(o.country)) && LOCAL_SERVICE_COPY[slug];
                    return (
                      <td key={o.key} className="px-4 py-4 text-center">
                        {available ? (
                          <Link
                            href={`/locations/${slug}`}
                            aria-label={`${s.name} in ${o.city}`}
                            className="inline-block rounded-full border border-white/15 px-4 py-1.5 text-sm font-light text-zinc-200 hover:text-white hover:border-rose-400/60 transition-colors"
                          >
                            View
                          </Link>
                        ) : (
                          <span className="text-sm text-zinc-600" aria-label="Not offered in this country">–</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* City directory */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight">All Cities We Support</h2>
          <p className="text-base sm:text-lg text-zinc-300 font-light">Choose your city for local details, regulations and FAQs.</p>
        </div>

        {countries.map(({ c, regions }) => (
          <div key={c.key} className="space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-white/[0.08] pb-4">
              <h3 className="text-2xl sm:text-3xl font-light text-white">{c.name}</h3>
              <Link href={`/locations/${countryHubSlug(c.key)}`} className="text-base text-zinc-300 hover:text-white underline underline-offset-4 decoration-white/30">
                View country page
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
              {regions.map(([region, list]) => (
                <div key={region} className="space-y-3">
                  <h4 className="text-sm text-zinc-500">{region}</h4>
                  <ul className="space-y-2">
                    {list.map((city) => (
                      <li key={city.href}>
                        <Link href={city.href} className="text-base sm:text-lg font-light text-zinc-200 hover:text-white transition-colors">
                          {city.name}
                          {city.office && <span className="text-rose-400"> · Office</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* London areas */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8 text-center">
        <div className="space-y-3">
          <h2 className="text-3xl sm:text-4xl font-light tracking-tight">London Areas</h2>
          <p className="text-base sm:text-lg text-zinc-300 font-light">Field support from our City Road office across Greater London.</p>
        </div>
        <ul className="flex flex-wrap justify-center gap-3">
          <li>
            <Link href="/locations/it-support-london" className="inline-block rounded-full border border-rose-500/50 px-5 py-2.5 text-base font-light text-white hover:border-rose-400 transition-colors">
              All of London
            </Link>
          </li>
          {londonAreas.map((a) => (
            <li key={a.slug}>
              <Link href={`/locations/${a.slug}`} className="inline-block rounded-full border border-white/15 px-5 py-2.5 text-base font-light text-zinc-300 hover:text-white hover:border-white/30 transition-colors">
                {a.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <AccordionFaqSection
        headerAlign="center"
        title="Locations: FAQs"
        subtitle="Common questions about where and how we deliver."
        items={FAQS.map((f) => ({ question: f.q, answer: f.a }))}
      />

      <ServiceCta
        serviceTitle="Devopstrio Locations"
        finalCta={{
          heading: "Not sure which location covers you?",
          description: "Tell us where your teams are and we will match you with the right office. Book a 30-minute call or request a free IT assessment.",
          primaryLabel: "Book a 30-Minute Call",
          primaryHref: "/request-consultation",
          secondaryLabel: "Get a Free IT Assessment",
          secondaryHref: "/request-it-assessment",
        }}
      />
    </div>
  );
}
