import React from "react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AccordionFaqSection } from "@/components/ui/AccordionFaqSection";
import { ServiceCta } from "@/components/services/detail/ServiceCta";
import { industriesData } from "@/data/industriesData";
import { OFFICES, servicesForOffice, officeServiceSlug, cityHubSlug } from "@/data/localSeo";
import { LOCAL_CITIES, type LocalCity } from "@/data/localCities";
import { countryFor, countryHubSlug } from "@/data/localCountries";
import { extraFaqs, GettingStarted } from "./localExtras";

const SITE = "https://msp.devopstrio.co.uk";
const GLASS = "glass-card border border-white/[0.08]";

export function LocalCityPage({ city }: { city: LocalCity }) {
  const slug = cityHubSlug(city.slug);
  const office = OFFICES[city.nearestOffice];
  const services = servicesForOffice(office);
  const industries = city.industries
    .map((s) => industriesData.find((i) => i.slug === s))
    .filter((i): i is NonNullable<typeof i> => Boolean(i));
  const nearby = LOCAL_CITIES.filter((c) => c.country === city.country && c.slug !== city.slug).slice(0, 6);
  const officeHub = `/locations/${officeServiceSlug("managed-it-services", office.key)}`;
  const faqs = [
    ...city.faqs,
    ...extraFaqs({
      place: city.name,
      country: city.country,
      regulations: city.regulations,
      topic: "managed IT",
      deliveredFrom: `our ${office.city} office`,
    }),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${SITE}/locations/${slug}#service`,
        name: `Managed IT Services in ${city.name}`,
        serviceType: "Managed IT Services",
        provider: { "@id": `${SITE}/#organization` },
        areaServed: { "@type": "City", name: city.name, containedInPlace: city.region },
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
        <Breadcrumbs
          currentPath={`/locations/${slug}`}
          items={[{ name: "Locations", href: "/locations" }, { name: countryFor(city.country).name, href: `/locations/${countryHubSlug(countryFor(city.country).key)}` }, { name: city.name }]}
        />
      </div>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 sm:pt-20 sm:pb-16 text-center space-y-6">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight leading-[1.1] text-balance">
          Managed IT Services <span className="font-normal text-rose-500">in {city.name}</span>
        </h1>
        <p className="text-lg sm:text-xl text-zinc-300 font-light leading-relaxed max-w-3xl mx-auto">{city.intro}</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2">
          <Link href="/request-consultation" className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white text-black text-base font-medium hover:bg-zinc-200 transition-colors">
            Talk to an Expert
          </Link>
          <Link href="/request-it-assessment" className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white/[0.08] border border-white/15 text-white text-base font-medium hover:bg-white/[0.14] transition-colors">
            Get a Free IT Assessment
          </Link>
        </div>
      </section>

      {/* How we serve this city + delivery details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className={`${GLASS} lg:col-span-7 p-7 sm:p-9 space-y-5`}>
            <h2 className="text-2xl sm:text-3xl font-light text-white">How we support {city.name}</h2>
            <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {city.localPoints.map((pt) => (
                <li key={pt} className="py-4 flex items-start gap-3 text-base sm:text-lg font-light text-zinc-200">
                  <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                  {pt}
                </li>
              ))}
            </ul>
          </div>
          <div className={`${GLASS} lg:col-span-5 p-7 sm:p-9 space-y-6`}>
            <h2 className="text-2xl sm:text-3xl font-light text-white">Service details</h2>
            <dl className="space-y-5 text-base sm:text-lg font-light">
              <div><dt className="text-sm text-zinc-500">Region</dt><dd className="text-zinc-100">{city.region}</dd></div>
              <div>
                <dt className="text-sm text-zinc-500">Delivered from</dt>
                <dd className="text-zinc-100">
                  <Link href={officeHub} className="underline underline-offset-4 decoration-white/30 hover:decoration-white">
                    Our {office.city} office
                  </Link>{" "}
                  with 24/7/365 coverage
                </dd>
              </div>
              <div><dt className="text-sm text-zinc-500">Time zone</dt><dd className="text-zinc-100">{city.timezone}</dd></div>
              <div><dt className="text-sm text-zinc-500">Regulations we align with</dt><dd className="text-zinc-100">{city.regulations.join(" · ")}</dd></div>
            </dl>
          </div>
        </div>
      </section>

      {/* Services available */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight">Services for {city.name} Businesses</h2>
          <p className="text-base sm:text-lg text-zinc-300 font-light">Every service we run, available to organisations across {city.region}.</p>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 border-t border-white/[0.08]">
          {services.map((s) => (
            <li key={s.key} className="border-b border-white/[0.08]">
              <Link href={s.href} className="block py-4 text-base sm:text-lg font-light text-zinc-300 hover:text-white transition-colors">
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Local industries */}
      {industries.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-light tracking-tight">Key Industries in {city.name}</h2>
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
      )}

      <GettingStarted place={city.name} />

      <AccordionFaqSection
        headerAlign="center"
        title={`Managed IT in ${city.name}: FAQs`}
        subtitle={`Common questions from ${city.name} organisations.`}
        items={faqs.map((f) => ({ question: f.q, answer: f.a }))}
      />

      {/* Nearby cities */}
      {nearby.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
          <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-center">Other Cities We Support</h2>
          <ul className="flex flex-wrap justify-center gap-3">
            {nearby.map((c) => (
              <li key={c.slug}>
                <Link href={`/locations/${cityHubSlug(c.slug)}`} className="inline-block rounded-full border border-white/15 px-5 py-2.5 text-base font-light text-zinc-300 hover:text-white hover:border-white/30 transition-colors">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <ServiceCta
        serviceTitle={`Managed IT in ${city.name}`}
        finalCta={{
          heading: `Managed IT for ${city.name}`,
          description: `Book a 30-minute call, or request a free assessment of your IT, cloud and security. Our team supports ${city.name} organisations 24/7.`,
          primaryLabel: "Book a 30-Minute Call",
          primaryHref: "/request-consultation",
          secondaryLabel: "Get a Free IT Assessment",
          secondaryHref: "/request-it-assessment",
        }}
      />
    </div>
  );
}
