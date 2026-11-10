import React from "react";

export const TechEcosystem: React.FC = () => {
  const categories = [
    {
      category: "Multi-Cloud Platforms",
      tools: ["Microsoft Azure", "Amazon Web Services (AWS)", "Google Cloud Platform", "Cloudflare"],
    },
    {
      category: "Containers & GitOps",
      tools: ["Kubernetes (AKS/EKS/GKE)", "Docker", "ArgoCD", "Helm", "GitHub Actions", "GitLab CI"],
    },
    {
      category: "Infrastructure as Code",
      tools: ["HashiCorp Terraform", "OpenTofu", "Ansible", "Azure Bicep", "AWS CloudFormation"],
    },
    {
      category: "Workplace & Endpoints",
      tools: ["Microsoft 365", "Microsoft Intune MDM", "Microsoft Entra ID", "Jamf Pro", "Google Workspace"],
    },
    {
      category: "Observability & Telemetry",
      tools: ["Datadog", "Prometheus", "Grafana", "Azure Monitor", "AWS CloudWatch"],
    },
    {
      category: "Cybersecurity & SOC",
      tools: ["SentinelOne", "CrowdStrike Falcon", "Microsoft Defender", "Wazuh SIEM", "Tenable Nessus"],
    },
    {
      category: "High-Availability Databases",
      tools: ["PostgreSQL", "Amazon Aurora", "Azure SQL", "MySQL", "Redis", "MongoDB"],
    },
  ];

  return (
    <section className="py-20 bg-[#09090b] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-red">
            Production-Grade Tooling
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 tracking-tight">
            Supported Technology Ecosystem
          </h2>
          <p className="text-sm sm:text-base text-text-secondary mt-3">
            We operate and support modern open-standard technologies and leading enterprise cloud vendor ecosystems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.category}
              className="p-6 rounded-2xl bg-card border border-border-subtle hover:border-brand-red/40 transition-all glow-hover"
            >
              <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4 pb-2 border-b border-border-subtle">
                {cat.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-1 rounded-lg bg-card-surface border border-border-subtle/80 text-xs text-text-secondary hover:text-white hover:border-brand-red/30 transition-colors"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
