import React from "react";
import Link from "next/link";
import { 
  ShieldCheck, 
  Lightbulb, 
  Headphones, 
  ArrowRight, 
  CheckCircle2 
} from "lucide-react";

export const BusinessPillars: React.FC = () => {
  const pillars = [
    {
      id: "managed-services",
      title: "1. Managed Services",
      tagline: "Continuous 24/7 Technology Operations & SLA Governance",
      icon: <ShieldCheck className="w-6 h-6 text-brand-red" />,
      description:
        "Comprehensive operational ownership of your workplace IT, multi-cloud platforms, DevOps automation, and security posture. We operate under strict contractual SLAs with 24/7/365 follow-the-sun monitoring.",
      features: [
        "24/7 Proactive Monitoring & Rapid Incident Triage",
        "Managed Cloud (Azure, AWS, GCP) & FinOps Savings",
        "Modern Workplace IT, Intune MDM & Helpdesk",
        "24/7 Managed Detection & Response (MDR) SOC",
      ],
      ctaText: "Explore Managed Services",
      ctaLink: "/managed-services",
      badge: "Core Retainer",
    },
    {
      id: "technology-consulting",
      title: "2. Technology Consulting",
      tagline: "Strategic Architecture, Audits & Digital Modernization",
      icon: <Lightbulb className="w-6 h-6 text-brand-red" />,
      description:
        "High-impact advisory engagements helping leadership evaluate existing architecture, design multi-cloud landing zones, pass cybersecurity audits, and eliminate cloud waste before scaling.",
      features: [
        "Cloud Migration Strategy & Architecture Design",
        "Free Comprehensive IT & Cloud Assessments",
        "Cyber Essentials & Compliance Gap Audits",
        "Virtual CIO (vCIO) Technology Roadmaps",
      ],
      ctaText: "Explore Consulting Services",
      ctaLink: "/consulting",
      badge: "Strategic Advisory",
    },
    {
      id: "technical-support",
      title: "3. Technical Support",
      tagline: "Responsive Helpdesk, Onsite Dispatch & Escalation Tiers",
      icon: <Headphones className="w-6 h-6 text-brand-red" />,
      description:
        "Multi-tiered technical assistance ranging from everyday user software issues and laptop deployments to complex database locks, emergency disaster failovers, and out-of-hours on-call engineers.",
      features: [
        "Tier 1 to Tier 4 Technical Support Engineers",
        "Guaranteed Sub-15 Minute P1 Response Time",
        "Scheduled & Emergency Onsite Field Engineering",
        "Transparent Real-Time Client Ticketing Portal",
      ],
      ctaText: "View Support Options",
      ctaLink: "/technical-support",
      badge: "Rapid Response",
    },
  ];

  return (
    <section className="py-20 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Three Pillars of Technology Excellence
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 mt-3 font-semibold leading-relaxed">
            Outsourced technology operations, strategic architecture consulting, and responsive 24/7 technical support.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.id}
              className="p-8 rounded-2xl bg-zinc-900/40 hover:bg-zinc-900/70 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-brand-red/10 flex items-center justify-center">
                    {pillar.icon}
                  </div>
                  <span className="text-xs sm:text-sm font-semibold px-3 py-1 rounded-full bg-zinc-800 text-zinc-200">
                    {pillar.badge}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white group-hover:text-brand-red transition-colors mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-base font-semibold text-brand-red mb-4">
                  {pillar.tagline}
                </p>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6 font-semibold">
                  {pillar.description}
                </p>

                <div className="space-y-3 pt-4 border-t border-zinc-800/80 mb-8">
                  {pillar.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-sm sm:text-base text-zinc-200 font-semibold">
                      <CheckCircle2 className="w-4 h-4 text-brand-red shrink-0 mt-1" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href={pillar.ctaLink}
                className="w-full py-3.5 px-4 rounded-xl bg-zinc-900 hover:bg-brand-red text-sm sm:text-base font-semibold text-center text-white transition-all duration-200 flex items-center justify-center gap-2 group-hover:shadow-red-glow"
              >
                {pillar.ctaText}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
