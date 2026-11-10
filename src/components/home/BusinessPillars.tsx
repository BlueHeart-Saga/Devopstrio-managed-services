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
    <section className="py-20 bg-[#09090b] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-red">
            Our Business Model
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 tracking-tight">
            Three Interlocking Pillars of Technology Excellence
          </h2>
          <p className="text-sm sm:text-base text-text-secondary mt-3">
            Whether you need complete outsourced technology operations, strategic architecture consulting, or responsive round-the-clock helpdesk support, Devopstrio provides a tailored engagement model.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {pillars.map((pillar) => (
            <div
              key={pillar.id}
              className="p-8 rounded-2xl bg-card border border-border-subtle hover:border-brand-red/50 transition-all flex flex-col justify-between glow-hover group relative"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-brand-red/10 border border-brand-red/25 flex items-center justify-center">
                    {pillar.icon}
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-card-surface border border-border-subtle text-text-secondary">
                    {pillar.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-brand-red transition-colors mb-2">
                  {pillar.title}
                </h3>
                <p className="text-xs font-medium text-brand-red/90 mb-4">
                  {pillar.tagline}
                </p>
                <p className="text-xs text-text-secondary leading-relaxed mb-6">
                  {pillar.description}
                </p>

                <div className="space-y-2.5 pt-4 border-t border-border-subtle/70 mb-8">
                  {pillar.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-text-primary">
                      <CheckCircle2 className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href={pillar.ctaLink}
                className="w-full py-3 px-4 rounded-xl bg-card-surface hover:bg-brand-red hover:text-white border border-border-subtle hover:border-transparent text-xs font-bold text-center text-white transition-all duration-200 flex items-center justify-center gap-2 group-hover:shadow-red-glow"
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
