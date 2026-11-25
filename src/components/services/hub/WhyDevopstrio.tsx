import React from "react";
import Link from "next/link";
import { companyData } from "@/data/companyData";
import { p1ResponseText, supportRegionsText } from "@/data/managedServicesHub";
import { HubSectionHeading } from "./HubSectionHeading";

const partnerNames = companyData.certifications
  .filter((c) => /partner/i.test(c.name))
  .map((c) => c.name.replace(/ (Certified )?Partner$/i, "").replace(/ Solutions$/i, ""));

const REASONS: {
  title: string;
  body: string;
  link?: { label: string; href: string };
}[] = [
  {
    title: "Fast, contracted response times",
    body: `We respond to critical (P1) incidents in ${p1ResponseText}. Every response target is written into your service agreement.`,
    link: { label: "See our SLAs", href: "/service-level-agreements" },
  },
  {
    title: "24/7 follow-the-sun support",
    body: `Engineers across ${supportRegionsText} keep your systems covered around the clock, including weekends and holidays.`,
  },
  {
    title: "Fixed, transparent pricing",
    body: "A fixed monthly quote within 48 hours, no ticket fees on any plan, and no onboarding fee on 12-month agreements.",
    link: { label: "View pricing", href: "/pricing" },
  },
  {
    title: "Certified cloud engineers",
    body: `Partner-accredited engineers for ${partnerNames.join(", ")}, so one team covers whichever cloud you run on.`,
  },
  {
    title: "Security built in",
    body: "Cyber Essentials certified and ISO/IEC 27001 aligned. Security monitoring and patching are part of every service, not an add-on.",
  },
  {
    title: "You keep full ownership",
    body: "Your cloud accounts, data and code stay in your name. We build with open tools like Terraform, so there is no lock-in.",
  },
];

export function WhyDevopstrio() {
  return (
    <section aria-labelledby="why-devopstrio-heading" className="scroll-mt-28">
      <HubSectionHeading
        id="why-devopstrio-heading"
        title="Why Devopstrio"
        subtitle="What you get with every managed service, whichever category you choose."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px rounded-2xl overflow-hidden border border-white/[0.08] bg-white/[0.08]">
        {REASONS.map(({ title, body, link }) => (
          <div key={title} className="group relative bg-black p-6 sm:p-8 flex flex-col overflow-hidden">
            {/* Glass light that fades in on hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 backdrop-blur-xl bg-[radial-gradient(120%_90%_at_50%_0%,rgba(255,255,255,0.10)_0%,rgba(255,255,255,0.03)_50%,transparent_100%)] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-56 h-40 rounded-full bg-rose-500/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            />
            <h3 className="relative text-lg font-light text-white tracking-wide mb-2">{title}</h3>
            <p className="relative text-sm text-zinc-400 leading-relaxed group-hover:text-zinc-300 transition-colors">{body}</p>
            {link && (
              <Link href={link.href} className="relative mt-4 text-sm font-semibold text-rose-500 hover:text-rose-400">
                {link.label} →
              </Link>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
