import React from "react";
import Link from "next/link";
import { 
  Terminal, 
  GitMerge, 
  Boxes, 
  Activity, 
  ArrowRight, 
  CheckCircle2 
} from "lucide-react";

export const DevOpsSection: React.FC = () => {
  const devopsPillars = [
    {
      title: "GitOps & CI/CD Release Pipelines",
      desc: "Fully automated build, test, and zero-downtime deployment workflows using GitHub Actions, GitLab CI, and ArgoCD.",
      icon: <GitMerge className="w-5 h-5 text-brand-red" />,
      metric: "10x",
      metricLabel: "Faster Release Cadence",
    },
    {
      title: "Kubernetes Cluster Fleet Management",
      desc: "Production AKS, EKS, and GKE provisioning, automated node autoscaling, ingress security, and seamless cluster version upgrades.",
      icon: <Boxes className="w-5 h-5 text-brand-red" />,
      metric: "Zero",
      metricLabel: "Downtime Deployments",
    },
    {
      title: "100% Infrastructure as Code (IaC)",
      desc: "Codified, version-controlled cloud environments managed via Terraform, OpenTofu, and Ansible, eliminating human configuration drift.",
      icon: <Terminal className="w-5 h-5 text-brand-red" />,
      metric: "100%",
      metricLabel: "Environment Parity",
    },
    {
      title: "SRE & 24/7 Observability Pods",
      desc: "Distributed tracing, synthetic uptime checks, SLO/SLI error budgeting, and sub-15 minute P1 emergency incident response.",
      icon: <Activity className="w-5 h-5 text-brand-red" />,
      metric: "99.99%",
      metricLabel: "Availability SLA",
    },
  ];

  return (
    <section className="py-20 bg-[#09090b] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-red">
            Platform Engineering & Reliability
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 tracking-tight">
            Managed DevOps, Kubernetes & Site Reliability Engineering
          </h2>
          <p className="text-sm sm:text-base text-text-secondary mt-3">
            Accelerate your software engineering lifecycle. Devopstrio handles your underlying deployment pipelines, container clusters, and infrastructure automation so your developers can focus on building great products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {devopsPillars.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-card border border-border-subtle hover:border-brand-red/50 transition-all flex flex-col justify-between glow-hover group"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-sm font-bold text-white mb-2 group-hover:text-brand-red transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed mb-6">
                  {item.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-border-subtle/70">
                <p className="text-2xl font-extrabold text-white">{item.metric}</p>
                <p className="text-[11px] text-text-muted">{item.metricLabel}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/managed-services/managed-devops"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold shadow-red-glow transition-all"
          >
            Explore Managed DevOps Services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
