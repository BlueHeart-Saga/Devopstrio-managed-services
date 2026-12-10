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
      title: <><Link href="/ci-cd-pipeline-managed-services" className="contextual-internal-link">{"GitOps & CI/CD Release Pipelines"}</Link></>,
      desc: <>{"Fully automated build, test, and zero-downtime deployment workflows using "}<Link href="/ci-cd-pipeline-managed-services" className="contextual-internal-link">{"GitHub Actions"}</Link>{", GitLab CI, and ArgoCD."}</>,
      icon: <GitMerge className="w-5 h-5 text-brand-red" />,
      metric: "10x",
      metricLabel: "Faster Release Cadence",
    },
    {
      title: <><Link href="/kubernetes-managed-services" className="contextual-internal-link">{"Kubernetes Cluster Fleet Management"}</Link></>,
      desc: <>{"Production "}<Link href="/azure-kubernetes-managed-services" className="contextual-internal-link">{"AKS"}</Link>{", "}<Link href="/aws-kubernetes-managed-services" className="contextual-internal-link">{"EKS"}</Link>{", and "}<Link href="/gcp-kubernetes-managed-services" className="contextual-internal-link">{"GKE"}</Link>{" provisioning, automated node autoscaling, ingress security, and seamless cluster version upgrades."}</>,
      icon: <Boxes className="w-5 h-5 text-brand-red" />,
      metric: "Zero",
      metricLabel: "Downtime Deployments",
    },
    {
      title: <>{"100% "}<Link href="/infrastructure-as-code-managed-services" className="contextual-internal-link">{"Infrastructure as Code (IaC)"}</Link></>,
      desc: <>{"Codified, version-controlled cloud environments managed via "}<Link href="/infrastructure-as-code-managed-services" className="contextual-internal-link">{"Terraform"}</Link>{", OpenTofu, and Ansible, eliminating human configuration drift."}</>,
      icon: <Terminal className="w-5 h-5 text-brand-red" />,
      metric: "100%",
      metricLabel: "Environment Parity",
    },
    {
      title: <><Link href="/sre-observability-managed-services" className="contextual-internal-link">{"SRE & 24/7 Observability Pods"}</Link></>,
      desc: <><Link href="/cloud-observability-managed-services" className="contextual-internal-link">{"Distributed tracing"}</Link>{", synthetic uptime checks, SLO/SLI error budgeting, and sub-15 minute "}<Link href="/service-level-agreements" className="contextual-internal-link">{"P1 emergency incident response"}</Link>{"."}</>,
      icon: <Activity className="w-5 h-5 text-brand-red" />,
      metric: "99.99%",
      metricLabel: "Availability SLA",
    },
  ];

  return (
    <section className="py-20 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Managed DevOps, Kubernetes & Site Reliability Engineering
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 mt-3 font-semibold leading-relaxed">
            Automated deployment pipelines, resilient container clusters, and infrastructure automation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {devopsPillars.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-zinc-900/40 hover:bg-zinc-900/70 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-brand-red/10 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-brand-red transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-zinc-300 font-semibold leading-relaxed mb-6">
                  {item.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-850">
                <p className="text-2xl font-bold text-white">{item.metric}</p>
                <p className="text-xs sm:text-sm font-semibold text-zinc-300 mt-0.5">{item.metricLabel}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/devops-managed-services"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-sm sm:text-base font-semibold shadow-red-glow transition-all"
          >
            Explore Managed DevOps Services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
