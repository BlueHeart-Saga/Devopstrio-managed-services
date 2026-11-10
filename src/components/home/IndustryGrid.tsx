import React from "react";
import Link from "next/link";
import { 
  Landmark, 
  HeartPulse, 
  ShoppingBag, 
  Factory, 
  Scale, 
  Cpu, 
  Truck, 
  GraduationCap, 
  ArrowRight 
} from "lucide-react";

export const IndustryGrid: React.FC = () => {
  const industries = [
    {
      name: "Financial Services",
      icon: <Landmark className="w-5 h-5 text-brand-red" />,
      desc: "FCA, PCI-DSS, and SOC2 compliance alignment, encrypted data pipelines, and immutable audit logging.",
      href: "/industries/financial-services",
      badge: "FCA Ready",
    },
    {
      name: "Healthcare & Life Sciences",
      icon: <HeartPulse className="w-5 h-5 text-brand-red" />,
      desc: "NHS Data Security and Protection Toolkit (DSPT) standards, HIPAA compliance, and 24/7 clinical device uptime.",
      href: "/industries/healthcare",
      badge: "NHS DSPT",
    },
    {
      name: "Retail & E-commerce",
      icon: <ShoppingBag className="w-5 h-5 text-brand-red" />,
      desc: "Zero-downtime auto-scaling during flash sales, sub-second checkout latency, and multi-region DB failover.",
      href: "/industries/retail-ecommerce",
      badge: "High-Traffic",
    },
    {
      name: "Manufacturing & Industrial",
      icon: <Factory className="w-5 h-5 text-brand-red" />,
      desc: "Industrial IoT network resilience, operational technology (OT) air-gapping, and supply chain ERP uptime.",
      href: "/industries/manufacturing",
      badge: "Industrial IoT",
    },
    {
      name: "Professional Services",
      icon: <Scale className="w-5 h-5 text-brand-red" />,
      desc: "Confidential document protection for legal and accounting firms, mobile MDM, and Cyber Essentials Plus.",
      href: "/industries/professional-services",
      badge: "Confidential Data",
    },
    {
      name: "Technology & Software (SaaS)",
      icon: <Cpu className="w-5 h-5 text-brand-red" />,
      desc: "Cloud-native platform engineering, automated Kubernetes GitOps, distributed telemetry, and 99.99% SLAs.",
      href: "/industries/technology-software",
      badge: "SaaS Scale",
    },
    {
      name: "Logistics & Supply Chain",
      icon: <Truck className="w-5 h-5 text-brand-red" />,
      desc: "Fleet tracking backend reliability, warehouse Wi-Fi mesh optimization, and 24/7 dispatch system monitoring.",
      href: "/industries/logistics-transportation",
      badge: "Fleet 24/7",
    },
    {
      name: "Education & EdTech",
      icon: <GraduationCap className="w-5 h-5 text-brand-red" />,
      desc: "Scalable virtual learning infrastructure, student data privacy compliance, and campus network defense.",
      href: "/industries/education",
      badge: "Data Privacy",
    },
  ];

  return (
    <section className="py-20 bg-[#0c0c10] border-t border-border-subtle relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-red">
            Industry Focus
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 tracking-tight">
            Specialized Technology Operations by Industry
          </h2>
          <p className="text-sm sm:text-base text-text-secondary mt-3">
            Industry regulations and security mandates require sector-specific engineering. Devopstrio builds and maintains compliance-aligned managed infrastructures tailored to your vertical.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((ind) => (
            <Link
              key={ind.name}
              href={ind.href}
              className="p-6 rounded-2xl bg-card border border-border-subtle hover:border-brand-red/50 transition-all flex flex-col justify-between glow-hover group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center">
                    {ind.icon}
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-card-surface border border-border-subtle text-brand-red">
                    {ind.badge}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-brand-red transition-colors mb-2">
                  {ind.name}
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {ind.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-border-subtle/50 flex items-center justify-between text-xs font-semibold text-text-muted group-hover:text-brand-red transition-colors">
                <span>Explore Solutions</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
