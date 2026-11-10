import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const HowWeWork: React.FC = () => {
  const steps = [
    {
      num: "01",
      name: "Discovery",
      desc: "Comprehensive review of your business goals, pain points, team workflows, and regulatory compliance requirements.",
    },
    {
      num: "02",
      name: "Assessment",
      desc: "Deep health scan across your cloud environments, network firewalls, endpoints, user directories, and existing costs.",
    },
    {
      num: "03",
      name: "Planning",
      desc: "Drafting of clear architecture blueprints, customized SLA agreements, escalation paths, and risk mitigation strategies.",
    },
    {
      num: "04",
      name: "Onboarding",
      desc: "Silent agent rollouts, zero-touch MDM enrollment, alerting configuration, and non-intrusive shadow engineering.",
    },
    {
      num: "05",
      name: "Implementation",
      desc: "Remediation of critical vulnerabilities, deployment of automated CI/CD pipelines, and establishing immutable backups.",
    },
    {
      num: "06",
      name: "24/7 Monitoring",
      desc: "Real-time telemetry surveillance, active threat hunting, automated alert correlation, and rapid incident response.",
    },
    {
      num: "07",
      name: "Continuous Tuning",
      desc: "Quarterly vCIO strategy sessions, monthly FinOps waste elimination, and ongoing capacity forecasting.",
    },
  ];

  return (
    <section className="py-20 bg-[#0c0c10] border-t border-border-subtle relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-red">
            Our Proven Delivery Framework
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 tracking-tight">
            How We Work: From Discovery to 24/7 Operations
          </h2>
          <p className="text-sm sm:text-base text-text-secondary mt-3">
            Our structured 7-stage delivery methodology eliminates friction and ensures a smooth, non-disruptive transition into proactive management.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4 mb-12">
          {steps.map((s, idx) => (
            <div
              key={s.num}
              className="p-5 rounded-2xl bg-card border border-border-subtle hover:border-brand-red/50 transition-all flex flex-col justify-between glow-hover group relative"
            >
              <div>
                <span className="text-2xl font-black text-brand-red/80 font-mono block mb-3 group-hover:text-brand-red transition-colors">
                  {s.num}
                </span>
                <h3 className="text-sm font-bold text-white mb-2">{s.name}</h3>
                <p className="text-[11px] text-text-secondary leading-relaxed">{s.desc}</p>
              </div>

              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 w-5 h-5 rounded-full bg-[#111114] border border-border-subtle text-[10px] text-text-muted flex items-center justify-center">
                  →
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/how-we-work"
            className="inline-flex items-center gap-2 text-xs font-bold text-white hover:text-brand-red transition-colors"
          >
            Learn More About Our 7-Stage Methodology
            <ArrowRight className="w-4 h-4 text-brand-red" />
          </Link>
        </div>
      </div>
    </section>
  );
};
