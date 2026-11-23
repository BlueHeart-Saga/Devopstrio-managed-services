import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { 
  CheckCircle2, 
  HelpCircle, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  Coins, 
  Sparkles,
  Calculator,
  ChevronRight
} from "lucide-react";

export const metadata: Metadata = {
  title: "IT Support London Pricing (2026 Guide) | Transparent Cost Calculator | Devopstrio",
  description:
    "Comprehensive guide to London IT support pricing. Compare per-user monthly costs, in-house vs outsourced IT savings, 30-day rolling contracts, and transparent SLA tiers.",
  alternates: {
    canonical: "/pricing/it-support-london-pricing",
  },
  openGraph: {
    title: "IT Support London Pricing | Transparent Managed IT Costs",
    description: "Benchmark your London business IT spend. Transparent tiers, 30-day rolling contracts, and zero hidden onboarding fees.",
    url: "https://devopstrio.co.uk/pricing/it-support-london-pricing",
    siteName: "Devopstrio Managed Services",
    locale: "en_GB",
    type: "website",
  },
};

const PRICING_TIERS = [
  {
    name: "Essential IT Support",
    priceRange: "£45 - £65",
    unit: "per user / month",
    badge: "Core SME Baseline",
    badgeColor: "border-zinc-700 text-zinc-300 bg-zinc-900",
    description: "Ideal for growing London businesses needing reliable day-to-day helpdesk, endpoint security, and M365 management.",
    features: [
      "Unlimited remote IT helpdesk (8am - 6pm)",
      "Microsoft 365 / Google Workspace administration",
      "Antivirus & EDR endpoint threat protection",
      "Automated OS patch management & inventory",
      "Guaranteed < 30-min emergency triage SLA",
      "Monthly health & security scorecards"
    ],
    ctaText: "Choose Essential Tier",
    ctaHref: "/request-consultation?tier=essential"
  },
  {
    name: "Complete Managed IT & Security",
    priceRange: "£75 - £110",
    unit: "per user / month",
    badge: "Most Popular",
    badgeColor: "border-rose-500/50 text-rose-400 bg-rose-500/10",
    popular: true,
    description: "Comprehensive end-to-end IT department replacement with 24/7 SOC surveillance, Cyber Essentials readiness, and rapid SLA.",
    features: [
      "24/7/365 follow-the-sun helpdesk & emergency hotline",
      "Zero-touch laptop provisioning (Intune / Jamf)",
      "Cyber Essentials accreditation assistance",
      "24/7 Managed Detection and Response (MDR / SOC)",
      "Guaranteed < 15-min critical incident SLA",
      "Quarterly Virtual CIO (vCIO) strategic roadmap",
      "On-site Central London engineer dispatch included"
    ],
    ctaText: "Choose Complete Managed",
    ctaHref: "/request-consultation?tier=complete"
  },
  {
    name: "Enterprise Cloud & DevOps",
    priceRange: "Custom",
    unit: "based on infrastructure scope",
    badge: "Enterprise / High-Growth",
    badgeColor: "border-cyan-500/50 text-cyan-400 bg-cyan-500/10",
    description: "Dedicated principal SRE pods, multi-cloud Kubernetes governance, 99.99% uptime SLAs, and tailored compliance frameworks.",
    features: [
      "Dedicated senior DevOps & Platform Engineer pod",
      "Production AWS / Azure / GCP multi-cloud management",
      "Kubernetes, CI/CD, and Terraform IaC pipelines",
      "FinOps cloud cost governance (save 30%+)",
      "Financial penalty-backed 99.99% platform availability",
      "FCA, HIPAA, PCI-DSS, ISO 27001 audit support"
    ],
    ctaText: "Request Enterprise Scoping",
    ctaHref: "/request-consultation?tier=enterprise"
  }
];

const COST_COMPARISON = [
  { item: "Average Senior IT Manager Salary (London)", inHouse: "£65,000 - £85,000 / year", outsourced: "Included in monthly fee" },
  { item: "Tier 1/2 Support Technicians (x2)", inHouse: "£70,000 / year", outsourced: "Included in monthly fee" },
  { item: "National Insurance, Pension & Benefits (25%)", inHouse: "£37,500 / year", outsourced: "£0 (Zero employment overhead)" },
  { item: "Specialist Tools (RMM, EDR, SIEM, MDM)", inHouse: "£12,000+ / year licensing", outsourced: "Enterprise licenses bundled" },
  { item: "24/7 Overnight Out-of-Hours Coverage", inHouse: "Extremely costly (shift allowances)", outsourced: "24/7 Follow-the-Sun SRE included" },
  { item: "Annual Estimated Investment (50 Users)", inHouse: "£184,500+ / year", outsourced: "£45,000 - £60,000 / year (Save 65%+)" }
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20 selection:bg-rose-500 selection:text-white">
      {/* ─────────────────────────────────────────────────────────────
          SECTION 01: Hero & Pricing Transparency
      ───────────────────────────────────────────────────────────── */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-8 pb-16">
        {/* Ambient glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-400 mb-6">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
          <span className="text-zinc-200 font-medium">IT Support London Pricing</span>
        </nav>

        <div className="max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-rose-500/30 text-xs sm:text-sm font-medium text-rose-400">
            <Coins className="w-4 h-4 text-rose-500" />
            <span>2026 London Market Pricing Benchmark</span>
            <span className="text-zinc-500">|</span>
            <span className="text-zinc-400 font-normal">No Hidden Setup Fees</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight text-white leading-[1.1]">
            Transparent <span className="font-semibold text-rose-500">IT Support London Pricing</span> & Cost Guide
          </h1>

          <p className="text-base sm:text-xl text-zinc-300 font-normal leading-relaxed max-w-3xl">
            How much should managed IT services cost in London? Explore transparent per-user tiers, 30-day rolling contracts, and why outsourced IT saves growing firms up to 65% compared to hiring in-house staff.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-zinc-900/80 border border-white/[0.08] text-xs font-medium text-zinc-300">
              <Clock className="w-4 h-4 text-rose-400" />
              <span>30-Day Rolling Contracts Available</span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-zinc-900/80 border border-white/[0.08] text-xs font-medium text-zinc-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Contractual Financial-Backed SLAs</span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-zinc-900/80 border border-white/[0.08] text-xs font-medium text-zinc-300">
              <Calculator className="w-4 h-4 text-cyan-400" />
              <span>Transparent Per-User Pricing</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 02: Pricing Tiers Grid
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PRICING_TIERS.map((tier, idx) => (
            <div
              key={idx}
              className={`rounded-3xl p-8 flex flex-col justify-between transition-all relative ${
                tier.popular
                  ? "bg-gradient-to-b from-zinc-900 via-zinc-950 to-black border-2 border-rose-500 shadow-[0_0_40px_rgba(225,29,72,0.25)]"
                  : "bg-zinc-950/80 border border-white/[0.08] hover:border-zinc-700"
              }`}
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className={`text-xs px-3 py-1 rounded-full font-medium border ${tier.badgeColor}`}>
                    {tier.badge}
                  </span>
                  {tier.popular && (
                    <span className="flex items-center gap-1 text-[11px] text-rose-400 font-semibold uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5 text-rose-400" />
                      Best Value
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-xl font-medium text-white">{tier.name}</h3>
                  <p className="text-xs text-zinc-400 font-normal mt-1 leading-relaxed">{tier.description}</p>
                </div>

                <div className="pt-2 border-t border-white/[0.06]">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-light text-white tracking-tight">{tier.priceRange}</span>
                    <span className="text-xs text-zinc-400">{tier.unit}</span>
                  </div>
                  <p className="text-[11px] text-zinc-500 mt-1">Billed monthly • No long-term lock-in</p>
                </div>

                <div className="space-y-3 pt-4 border-t border-white/[0.06]">
                  <p className="text-xs font-semibold text-white uppercase tracking-wider">What&apos;s Included:</p>
                  <ul className="space-y-2.5">
                    {tier.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-8">
                <Link
                  href={tier.ctaHref}
                  className={`w-full py-3.5 px-4 rounded-xl text-center text-xs font-semibold uppercase tracking-wider block transition-all ${
                    tier.popular
                      ? "bg-rose-600 hover:bg-rose-500 text-white shadow-[0_0_20px_rgba(225,29,72,0.4)]"
                      : "bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-white/[0.1]"
                  }`}
                >
                  {tier.ctaText}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 03: In-House IT vs Outsourced MSP Cost Comparison
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-16">
        <div className="max-w-3xl space-y-4 mb-10">
          <span className="text-xs uppercase font-semibold tracking-wider text-rose-500">
            Financial Analysis & ROI
          </span>
          <h2 className="text-2xl sm:text-4xl font-light text-white tracking-tight">
            Cost of In-House IT vs. <span className="font-normal text-rose-500">Devopstrio Managed IT</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
            Hiring and retaining senior IT talent in London is expensive. See how our fully managed operational model delivers a full team of senior architects for a fraction of the cost of one senior hire.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-zinc-950/60">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-900/90 text-xs uppercase tracking-wider text-zinc-400 border-b border-white/[0.08]">
              <tr>
                <th className="py-4 px-6 font-semibold">Expense Component</th>
                <th className="py-4 px-6 font-semibold text-zinc-300">In-House IT Team (London)</th>
                <th className="py-4 px-6 font-semibold text-rose-400">Devopstrio Managed Partnership</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-xs sm:text-sm text-zinc-300">
              {COST_COMPARISON.map((row, idx) => (
                <tr key={idx} className="hover:bg-zinc-900/40 transition-colors">
                  <td className="py-4 px-6 font-medium text-white">{row.item}</td>
                  <td className="py-4 px-6 text-zinc-400">{row.inHouse}</td>
                  <td className="py-4 px-6 font-semibold text-rose-400">{row.outsourced}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 04: Key Pricing FAQs
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-16 border-t border-white/[0.06]">
        <div className="max-w-3xl space-y-4 mb-10">
          <span className="text-xs uppercase font-semibold tracking-wider text-rose-500">
            Transparent Answers
          </span>
          <h2 className="text-2xl sm:text-4xl font-light text-white tracking-tight">
            Frequently Asked Questions About IT Support Costs
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-zinc-950/70 border border-white/[0.06] space-y-2">
            <h3 className="text-base font-medium text-white flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>Are there onboarding or setup fees?</span>
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              For annual contracts, onboarding is 100% free. This includes complete network discovery, Microsoft Intune policy standardisation, asset tagging, and security audits.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-950/70 border border-white/[0.06] space-y-2">
            <h3 className="text-base font-medium text-white flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>Are we locked into multi-year contracts?</span>
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              No. We offer flexible 30-day rolling agreements. We believe in earning your business month-over-month through exceptional uptime and responsiveness.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-950/70 border border-white/[0.06] space-y-2">
            <h3 className="text-base font-medium text-white flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>Is on-site support included or charged extra?</span>
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Our Complete Managed tier includes on-site Central London engineer call-outs for any physical hardware failures or network outages that cannot be resolved remotely.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-950/70 border border-white/[0.06] space-y-2">
            <h3 className="text-base font-medium text-white flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>How do you handle software licenses?</span>
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              You retain root ownership of all Microsoft 365, Google Workspace, and third-party software. We can bill direct or consolidate licensing to unlock bulk partner discounts.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 05: Bottom Assessment CTA
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-zinc-950 border border-rose-500/30 text-center space-y-6">
          <div className="max-w-2xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-4xl font-light text-white tracking-tight">
              Get an Exact Custom Quote for Your Team
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
              Request a fast 15-minute scoping call. We will review your current seat count, infrastructure complexity, and provide a binding fixed-fee proposal within 24 hours.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/request-it-assessment"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-medium text-sm transition-all shadow-[0_0_20px_rgba(225,29,72,0.4)]"
            >
              Get Free Instant Quote
            </Link>
            <Link
              href="/service-finder"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-white/[0.1] font-medium text-sm transition-colors"
            >
              Use Interactive Service Finder
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
