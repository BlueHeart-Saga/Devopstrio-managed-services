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
    <section className="py-20 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Specialized Technology Operations by Industry
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 mt-3 font-semibold leading-relaxed">
            Compliance-aligned managed infrastructures tailored to your vertical.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((ind) => (
            <Link
              key={ind.name}
              href={ind.href}
              className="p-6 rounded-2xl bg-zinc-900/40 hover:bg-zinc-900/70 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-red/10 flex items-center justify-center">
                    {ind.icon}
                  </div>
                  <span className="text-xs sm:text-sm font-semibold px-2.5 py-0.5 rounded bg-zinc-800 text-brand-red">
                    {ind.badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-brand-red transition-colors mb-2">
                  {ind.name}
                </h3>
                <p className="text-sm sm:text-base text-zinc-300 font-semibold leading-relaxed">
                  {ind.desc}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-zinc-850 flex items-center justify-between text-sm sm:text-base font-semibold text-zinc-300 group-hover:text-brand-red transition-colors">
                <span>Explore Solutions</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
