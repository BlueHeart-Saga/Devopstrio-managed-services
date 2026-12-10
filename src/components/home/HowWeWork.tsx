import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const HowWeWork: React.FC = () => {
  const steps = [
    {
      num: "01",
      name: "Discovery",
      desc: <>{"Comprehensive review of your business goals, pain points, team workflows, and "}<Link href="/compliance-and-audits-managed-services" className="contextual-internal-link">{"regulatory compliance requirements"}</Link>{"."}</>,
    },
    {
      num: "02",
      name: "Assessment",
      desc: <>{"Deep health scan across your "}<Link href="/cloud-infrastructure-managed-services" className="contextual-internal-link">{"cloud environments"}</Link>{", "}<Link href="/network-managed-services" className="contextual-internal-link">{"network firewalls"}</Link>{", "}<Link href="/endpoint-security-managed-services" className="contextual-internal-link">{"endpoints"}</Link>{", user directories, and existing costs."}</>,
    },
    {
      num: "03",
      name: "Planning",
      desc: <>{"Drafting of clear "}<Link href="/cloud-architecture-review-managed-services" className="contextual-internal-link">{"architecture blueprints"}</Link>{", customized "}<Link href="/service-level-agreements" className="contextual-internal-link">{"SLA agreements"}</Link>{", escalation paths, and risk mitigation strategies."}</>,
    },
    {
      num: "04",
      name: "Onboarding",
      desc: <>{"Silent agent rollouts, "}<Link href="/device-lifecycle-managed-services" className="contextual-internal-link">{"zero-touch MDM enrollment"}</Link>{", alerting configuration, and non-intrusive shadow engineering."}</>,
    },
    {
      num: "05",
      name: "Implementation",
      desc: <>{"Remediation of "}<Link href="/vulnerability-managed-services" className="contextual-internal-link">{"critical vulnerabilities"}</Link>{", deployment of "}<Link href="/ci-cd-pipeline-managed-services" className="contextual-internal-link">{"automated CI/CD pipelines"}</Link>{", and establishing "}<Link href="/backup-disaster-recovery-managed-services" className="contextual-internal-link">{"immutable backups"}</Link>{"."}</>,
    },
    {
      num: "06",
      name: "24/7 Monitoring",
      desc: <>{"Real-time telemetry surveillance, "}<Link href="/detection-response-managed-services" className="contextual-internal-link">{"active threat hunting"}</Link>{", automated "}<Link href="/sre-observability-managed-services" className="contextual-internal-link">{"alert correlation"}</Link>{", and rapid incident response."}</>,
    },
    {
      num: "07",
      name: "Continuous Tuning",
      desc: <>{"Quarterly "}<Link href="/it-strategy-consulting-managed-services" className="contextual-internal-link">{"vCIO strategy sessions"}</Link>{", monthly "}<Link href="/finops-managed-services" className="contextual-internal-link">{"FinOps waste elimination"}</Link>{", and ongoing capacity forecasting."}</>,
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
