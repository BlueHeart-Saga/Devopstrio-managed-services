import React from "react";
import Link from "next/link";
import { 
  Rocket, 
  Building2, 
  Building, 
  Factory, 
  ArrowRight, 
  CheckCircle2 
} from "lucide-react";

export const SolutionsBySize: React.FC = () => {
  const journeys = [
    {
      size: "Startups & Scaleups",
      tagline: "Agile, lean technology foundation for rapid growth",
      icon: <Rocket className="w-5 h-5 text-brand-red" />,
      href: "/solutions-by-business-size/startups",
      idealFor: "1 - 25 Team Members",
      points: [
        "Automated GitHub CI/CD & Docker containerization",
        "Cloud credits governance & AWS/Azure setup",
        "Zero-touch employee laptop onboarding",
        "Cost-effective shared engineering retainers",
      ],
      cta: "Startup Package",
    },
    {
      size: "SMEs & Growing Businesses",
      tagline: "Complete outsourced IT department & cloud management",
      icon: <Building className="w-5 h-5 text-brand-red" />,
      href: "/solutions-by-business-size/smes",
      idealFor: "25 - 150 Team Members",
      points: [
        "24/7 User helpdesk with under 10m response",
        "Microsoft 365 & device fleet MDM security",
        "UK Cyber Essentials certification guidance",
        "Predictable per-user monthly flat pricing",
      ],
      cta: "SME Managed IT",
    },
    {
      size: "Mid-Market Organizations",
      tagline: "Co-managed IT augmenting your internal team",
      icon: <Building2 className="w-5 h-5 text-brand-red" />,
      href: "/solutions-by-business-size/mid-market",
      idealFor: "150 - 500 Team Members",
      points: [
        "Tier 1 helpdesk overflow & out-of-hours coverage",
        "Dedicated cloud infrastructure & DBA specialists",
        "Quarterly FinOps cost optimization reviews",
        "Hybrid cloud & SD-WAN network management",
      ],
      cta: "Co-Managed IT",
    },
    {
      size: "Enterprise Organizations",
      tagline: "Dedicated SRE pods, multi-cloud & 24/7 SOC",
      icon: <Factory className="w-5 h-5 text-brand-red" />,
      href: "/solutions-by-business-size/enterprise",
      idealFor: "500+ Global Team Members",
      points: [
        "Dedicated follow-the-sun SRE operations pods",
        "Contractually backed 99.99% platform uptime SLAs",
        "Sub-15 minute critical incident resolution",
        "Regulatory compliance (ISO 27001, PCI-DSS, SOC2)",
      ],
      cta: "Enterprise Operations",
    },
  ];

  return (
    <section className="py-20 bg-[#09090b] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-red">
            Tailored Engagement Models
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 tracking-tight">
            Managed Technology Built for Your Business Size
          </h2>
          <p className="text-sm sm:text-base text-text-secondary mt-3">
            Every stage of business growth has distinct operational demands. Devopstrio structures right-sized managed services that scale effortlessly with you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {journeys.map((j) => (
            <div
              key={j.size}
              className="p-6 rounded-2xl bg-card border border-border-subtle hover:border-brand-red/50 transition-all flex flex-col justify-between glow-hover group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center">
                    {j.icon}
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-card-surface border border-border-subtle text-text-secondary">
                    {j.idealFor}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-brand-red transition-colors mb-1">
                  {j.size}
                </h3>
                <p className="text-xs text-text-secondary mb-4 leading-relaxed">
                  {j.tagline}
                </p>

                <div className="space-y-2 mb-6 pt-3 border-t border-border-subtle/70">
                  {j.points.map((pt, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-text-primary">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-red shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href={j.href}
                className="w-full py-2.5 px-3 rounded-xl bg-card-surface hover:bg-brand-red hover:text-white border border-border-subtle text-xs font-bold text-center text-white transition-all flex items-center justify-center gap-1.5"
              >
                {j.cta}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
