import React from "react";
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
      desc: "No junior-only ticket triage. Our engagements are led by seasoned cloud architects, certified Kubernetes administrators, and senior DevOps engineers.",
      icon: <Cpu className="w-5 h-5 text-brand-red" />,
    },
    {
      title: "24/7 Follow-the-Sun Operations",
      desc: "Synchronized engineering centers in London, the US, and India ensure your production systems receive round-the-clock proactive monitoring with zero handover delays.",
      icon: <Clock className="w-5 h-5 text-brand-red" />,
    },
    {
      title: "Zero Vendor Lock-In & Full Sovereignty",
      desc: "You retain root ownership of all cloud subscriptions, repositories, and credentials. We configure infrastructure using open, standard tools (Terraform, Kubernetes, Ansible).",
      icon: <Layers className="w-5 h-5 text-brand-red" />,
    },
    {
      title: "Proactive Waste Reduction & FinOps",
      desc: "We treat your cloud budget like our own. Continuous architectural rightsizing and reservation optimization typically saves our clients 30% to 45% on monthly spend.",
      icon: <TrendingDown className="w-5 h-5 text-brand-red" />,
    },
    {
      title: "Security-First & Compliance Aligned",
      desc: "Cyber Essentials certified and ISO 27001 aligned. Every configuration, endpoint, and pipeline is hardened against real-world attack vectors.",
      icon: <ShieldCheck className="w-5 h-5 text-brand-red" />,
    },
    {
      title: "Contractually Backed Financial SLAs",
      desc: "We stand behind our commitments with strict service level guarantees: under 15 minutes for critical incidents and 99.99% availability.",
      icon: <Users className="w-5 h-5 text-brand-red" />,
    },
  ];

  return (
    <section className="py-20 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-light text-white tracking-wide leading-[1.25] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            Why Modern Businesses Choose Devopstrio
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 mt-4 font-normal leading-relaxed">
            Enterprise operations, elite cloud engineering, and guaranteed response at predictable costs.
          </p>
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
