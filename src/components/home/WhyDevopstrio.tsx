import React from "react";
import Link from "next/link";
import { 
  Cpu, 
  ShieldCheck, 
  Clock, 
  Users, 
  TrendingDown, 
  Layers 
} from "lucide-react";

export const WhyDevopstrio: React.FC = () => {
  const reasons = [
    {
      title: "Principal-Led Technical Superiority",
      desc: <>{"No junior-only ticket triage. Our engagements are led by seasoned "}<Link href="/cloud-consulting-managed-services" className="contextual-internal-link">{"cloud architects"}</Link>{", certified "}<Link href="/kubernetes-managed-services" className="contextual-internal-link">{"Kubernetes administrators"}</Link>{", and senior "}<Link href="/devops-managed-services" className="contextual-internal-link">{"DevOps engineers"}</Link>{"."}</>,
      icon: <Cpu className="w-5 h-5 text-brand-red" />,
    },
    {
      title: "24/7 Follow-the-Sun Operations",
      desc: <>{"Synchronized engineering centers in "}<Link href="/locations/managed-it-services-london" className="contextual-internal-link">{"London"}</Link>{", "}<Link href="/locations/managed-it-services-usa" className="contextual-internal-link">{"the US"}</Link>{", and "}<Link href="/locations/managed-it-services-india" className="contextual-internal-link">{"India"}</Link>{" ensure your production systems receive round-the-clock "}<Link href="/remote-monitoring-managed-services" className="contextual-internal-link">{"proactive monitoring"}</Link>{" with zero handover delays."}</>,
      icon: <Clock className="w-5 h-5 text-brand-red" />,
    },
    {
      title: "Zero Vendor Lock-In & Full Sovereignty",
      desc: <>{"You retain root ownership of all cloud subscriptions, repositories, and credentials. We configure infrastructure using open, standard tools ("}<Link href="/infrastructure-as-code-managed-services" className="contextual-internal-link">{"Terraform"}</Link>{", "}<Link href="/kubernetes-managed-services" className="contextual-internal-link">{"Kubernetes"}</Link>{", "}<Link href="/infrastructure-as-code-managed-services" className="contextual-internal-link">{"Ansible"}</Link>{")."}</>,
      icon: <Layers className="w-5 h-5 text-brand-red" />,
    },
    {
      title: "Proactive Waste Reduction & FinOps",
      desc: <>{"We treat your cloud budget like our own. Continuous "}<Link href="/cloud-cost-optimization-managed-services" className="contextual-internal-link">{"architectural rightsizing"}</Link>{" and "}<Link href="/finops-managed-services" className="contextual-internal-link">{"reservation optimization"}</Link>{" typically saves our clients 30% to 45% on monthly spend."}</>,
      icon: <TrendingDown className="w-5 h-5 text-brand-red" />,
    },
    {
      title: "Security-First & Compliance Aligned",
      desc: <><Link href="/cyber-essentials-certification-managed-services" className="contextual-internal-link">{"Cyber Essentials"}</Link>{" certified and "}<Link href="/compliance-and-audits-managed-services" className="contextual-internal-link">{"ISO 27001"}</Link>{" aligned. Every configuration, "}<Link href="/endpoint-security-managed-services" className="contextual-internal-link">{"endpoint"}</Link>{", and pipeline is hardened against real-world attack vectors."}</>,
      icon: <ShieldCheck className="w-5 h-5 text-brand-red" />,
    },
    {
      title: "Contractually Backed Financial SLAs",
      desc: <>{"We stand behind our commitments with strict "}<Link href="/service-level-agreements" className="contextual-internal-link">{"service level guarantees"}</Link>{": under 15 minutes for critical incidents and 99.99% availability."}</>,
      icon: <Users className="w-5 h-5 text-brand-red" />,
    },
  ];

  return (
    <section className="pt-8 sm:pt-10 pb-12 sm:pb-16 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
            &ldquo;Why modern businesses partner with <span className="font-light text-rose-500">Devopstrio&rdquo;</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <div
              key={i}
              className="p-8 rounded-2xl bg-zinc-900/40 hover:bg-zinc-900/70 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-red/10 flex items-center justify-center mb-6">
                {r.icon}
              </div>
              <h3 className="text-xl font-medium text-white mb-2">{r.title}</h3>
              <p className="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
