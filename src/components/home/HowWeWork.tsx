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
    <section className="py-20 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            How We Work: From Discovery to 24/7 Operations
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 mt-3 font-semibold leading-relaxed">
            Structured delivery methodology ensuring a seamless, non-disruptive transition.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-3 mb-12">
          {steps.map((s) => (
            <div
              key={s.num}
              className="p-5 rounded-2xl bg-zinc-900/40 hover:bg-zinc-900/70 transition-all flex flex-col justify-between group"
            >
              <div>
                <span className="text-2xl font-bold text-brand-red font-mono block mb-3 group-hover:text-brand-red transition-colors">
                  {s.num}
                </span>
                <h3 className="text-base font-bold text-white mb-2">{s.name}</h3>
                <p className="text-sm text-zinc-300 font-semibold leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/how-we-work"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-brand-red transition-colors"
          >
            Learn More About Our 7-Stage Methodology
            <ArrowRight className="w-4 h-4 text-brand-red" />
          </Link>
        </div>
      </div>
    </section>
  );
};
