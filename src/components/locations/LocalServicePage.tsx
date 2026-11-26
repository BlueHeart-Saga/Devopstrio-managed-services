import React from "react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AccordionFaqSection } from "@/components/ui/AccordionFaqSection";
import { ServiceCta } from "@/components/services/detail/ServiceCta";
import { servicesData } from "@/data/servicesData";
import { getCloudService } from "@/data/cloud";
import { servicesForOffice, officeServiceSlug, type Office, type LocalService } from "@/data/localSeo";
import type { LocalServiceCopy } from "@/data/localServiceCopy";
import { countryFor, countryHubSlug } from "@/data/localCountries";
import { extraFaqs, GettingStarted } from "./localExtras";

const SITE = "https://msp.devopstrio.co.uk";
const GLASS = "glass-card border border-white/[0.08]";

/** Capability titles from the full service page this local page summarises. */
function sourceCapabilities(href: string): string[] {
  const [, section, slug] = href.split("/");
  const svc =
    section === "managed-services"
      ? servicesData.find((s) => s.slug === slug)
      : getCloudService(section, slug);
  return (svc?.capabilities ?? []).map((c) => c.title).slice(0, 6);
}

interface Props {
  office: Office;
  service: LocalService;
  copy: LocalServiceCopy;
}

export function LocalServicePage({ office, service, copy }: Props) {
  const slug = officeServiceSlug(service.key, office.key);
  const isHub = service.key === "managed-it-services";
  const title = `${service.name} in ${office.city}`;
  const capabilities = sourceCapabilities(service.href);
  const otherServices = servicesForOffice(office).filter((s) => s.key !== service.key);
  const faqs = [
    ...copy.faqs,
    ...extraFaqs({
      place: office.city,
      country: office.country,
      regulations: office.regulations,
      topic: service.name,
      deliveredFrom: office.officeNote,
    }),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${SITE}/locations/${slug}#service`,
        name: title,
        serviceType: service.name,
        provider: { "@id": `${SITE}/#organization` },
        areaServed: { "@type": "City", name: office.city },
        url: `${SITE}/locations/${slug}`,
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE}/locations/${slug}#office`,
        name: `Devopstrio ${office.city}`,
        parentOrganization: { "@id": `${SITE}/#organization` },
        address: { "@type": "PostalAddress", streetAddress: office.address, addressCountry: office.country === "UK" ? "GB" : office.country === "US" ? "US" : "IN" },
        areaServed: office.city,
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

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Breadcrumbs
          currentPath={`/locations/${slug}`}
          items={[
            { name: "Locations", href: "/locations" },
            { name: countryFor(office.country).name, href: `/locations/${countryHubSlug(countryFor(office.country).key)}` },
            ...(isHub
              ? []
              : [{ name: office.city, href: office.key === "london" ? "/locations/it-support-london" : `/locations/${officeServiceSlug("managed-it-services", office.key)}` }]),
            { name: title },
          ]}
        />
      </div>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 sm:pt-20 sm:pb-16 text-center space-y-6">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight leading-[1.1] text-balance">
          {service.name} <span className="font-normal text-rose-500">in {office.city}</span>
        </h1>
        <p className="text-lg sm:text-xl text-zinc-300 font-light leading-relaxed max-w-3xl mx-auto">{copy.intro[0]}</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2">
          <Link href="/request-consultation" className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white text-black text-base font-medium hover:bg-zinc-200 transition-colors">
            Talk to our {office.city} team
          </Link>
          <Link href="/request-it-assessment" className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white/[0.08] border border-white/15 text-white text-base font-medium hover:bg-white/[0.14] transition-colors">
            Get a Free IT Assessment
          </Link>
        </div>
      </section>

      {/* Local overview + office card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className={`${GLASS} lg:col-span-7 p-7 sm:p-9 space-y-5`}>
            <h2 className="text-2xl sm:text-3xl font-light text-white">How we deliver it in {office.city}</h2>
            {copy.intro.slice(1).map((p) => (
              <p key={p} className="text-base sm:text-lg font-light text-zinc-300 leading-relaxed">{p}</p>
            ))}
            <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {copy.localPoints.map((pt) => (
                <li key={pt} className="py-4 flex items-start gap-3 text-base sm:text-lg font-light text-zinc-200">
                  <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                  {pt}
                </li>
              ))}
            </ul>
          </div>
          <div className={`${GLASS} lg:col-span-5 p-7 sm:p-9 space-y-6`}>
            <h2 className="text-2xl sm:text-3xl font-light text-white">Our {office.city} office</h2>
            <dl className="space-y-5 text-base sm:text-lg font-light">
              <div><dt className="text-sm text-zinc-500">Office</dt><dd className="text-zinc-100">{office.role}</dd></div>
              <div><dt className="text-sm text-zinc-500">Address</dt><dd className="text-zinc-100">{office.address}</dd></div>
              <div><dt className="text-sm text-zinc-500">Support hours</dt><dd className="text-zinc-100">24/7/365, based in {office.timezone}</dd></div>
              <div>
                <dt className="text-sm text-zinc-500">Regulations we align with</dt>
                <dd className="text-zinc-100">{office.regulations.join(" · ")}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* What's included (from the full service page) */}
      {capabilities.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
          <div className="text-center space-y-3">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight">What&apos;s Included</h2>
            <p className="text-base sm:text-lg text-zinc-300 font-light">
              The core of our {service.name.toLowerCase()} service.{" "}
              <Link href={service.href} className="text-white underline underline-offset-4 decoration-white/30 hover:decoration-white">See the full service</Link>
            </p>
          </div>
          <ul className={`grid grid-cols-1 sm:grid-cols-2 ${capabilities.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"} gap-4 sm:gap-5`}>
            {capabilities.map((c) => (
              <li key={c} className="rounded-3xl border border-white/15 bg-white/[0.06] backdrop-blur-xl p-6 sm:p-7 text-lg font-normal text-white leading-snug min-h-[7rem] flex items-end">
                {c}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Local industries */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-light tracking-tight">Industries We Support in {office.city}</h2>
        <ul className="flex flex-wrap justify-center gap-3">
          {office.industries.map((ind) => (
            <li key={ind.slug}>
              <Link href={`/industries/${ind.slug}`} className="inline-block rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-base font-light text-zinc-200 hover:text-white hover:border-white/30 transition-colors">
                {ind.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <GettingStarted place={office.city} />

      {/* FAQ */}
      <AccordionFaqSection
        headerAlign="center"
        title={`${service.name} in ${office.city}: FAQs`}
        subtitle={`Common questions from ${office.city} organisations about ${service.name.toLowerCase()}.`}
        items={faqs.map((f) => ({ question: f.q, answer: f.a }))}
      />

      {/* Other services in this city */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
        <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-center">More Services in {office.city}</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 border-t border-white/[0.08]">
          {otherServices.map((s) => (
            <li key={s.key} className="border-b border-white/[0.08]">
              <Link href={`/locations/${officeServiceSlug(s.key, office.key)}`} className="block py-4 text-base sm:text-lg font-light text-zinc-300 hover:text-white transition-colors">
                {s.name} in {office.city}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ServiceCta
        serviceTitle={title}
        finalCta={{
          heading: `${service.name} for ${office.city}`,
          description: `Book a 30-minute call with our ${office.city} team, or request a free assessment of your IT, cloud and security.`,
          primaryLabel: "Book a 30-Minute Call",
          primaryHref: "/request-consultation",
          secondaryLabel: "Get a Free IT Assessment",
          secondaryHref: "/request-it-assessment",
        }}
      />
    </div>
  );
}
