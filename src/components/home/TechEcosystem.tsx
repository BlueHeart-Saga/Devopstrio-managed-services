import React from "react";
import Link from "next/link";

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
    <section className="py-20 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Supported Technology Ecosystem
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 mt-3 font-semibold leading-relaxed">
            We operate and support modern open-standard technologies and leading enterprise cloud vendor ecosystems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.category}
              className="p-6 rounded-2xl bg-zinc-900/40 hover:bg-zinc-900/70 transition-all"
            >
              <h3 className="text-base font-bold text-white mb-4">
                {cat.category === "Multi-Cloud Platforms" ? (<Link href="/multi-cloud-managed-services" className="contextual-internal-link">{cat.category}</Link>) : cat.category === "Containers & GitOps" ? (<Link href="/kubernetes-managed-services" className="contextual-internal-link">{cat.category}</Link>) : cat.category === "Infrastructure as Code" ? (<Link href="/infrastructure-as-code-managed-services" className="contextual-internal-link">{cat.category}</Link>) : cat.category === "Workplace & Endpoints" ? (<Link href="/endpoint-security-managed-services" className="contextual-internal-link">{cat.category}</Link>) : cat.category === "Observability & Telemetry" ? (<Link href="/sre-observability-managed-services" className="contextual-internal-link">{cat.category}</Link>) : cat.category === "Cybersecurity & SOC" ? (<Link href="/cybersecurity-managed-services" className="contextual-internal-link">{cat.category}</Link>) : cat.category === "High-Availability Databases" ? (<Link href="/database-managed-services" className="contextual-internal-link">{cat.category}</Link>) : cat.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1.5 rounded-lg bg-zinc-800/60 text-sm font-semibold text-zinc-200 hover:text-white transition-colors"
                  >
                    {tool === "Microsoft Azure" ? (<Link href="/azure" className="contextual-internal-link">{tool}</Link>) : tool === "Amazon Web Services (AWS)" ? (<Link href="/aws" className="contextual-internal-link">{tool}</Link>) : tool === "Google Cloud Platform" ? (<Link href="/gcp" className="contextual-internal-link">{tool}</Link>) : tool === "Kubernetes (AKS/EKS/GKE)" ? (<Link href="/kubernetes-managed-services" className="contextual-internal-link">{tool}</Link>) : tool === "GitHub Actions" ? (<Link href="/ci-cd-pipeline-managed-services" className="contextual-internal-link">{tool}</Link>) : tool === "GitLab CI" ? (<Link href="/ci-cd-pipeline-managed-services" className="contextual-internal-link">{tool}</Link>) : tool === "HashiCorp Terraform" ? (<Link href="/infrastructure-as-code-managed-services" className="contextual-internal-link">{tool}</Link>) : tool === "Azure Bicep" ? (<Link href="/azure-platform-engineering-managed-services" className="contextual-internal-link">{tool}</Link>) : tool === "AWS CloudFormation" ? (<Link href="/aws-infrastructure-as-code-managed-services" className="contextual-internal-link">{tool}</Link>) : tool === "Microsoft 365" ? (<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{tool}</Link>) : tool === "Microsoft Intune MDM" ? (<Link href="/device-lifecycle-managed-services" className="contextual-internal-link">{tool}</Link>) : tool === "Azure Monitor" ? (<Link href="/azure-infrastructure-managed-services" className="contextual-internal-link">{tool}</Link>) : tool === "AWS CloudWatch" ? (<Link href="/aws-infrastructure-managed-services" className="contextual-internal-link">{tool}</Link>) : tool === "Amazon Aurora" ? (<Link href="/aws-aurora-managed-services" className="contextual-internal-link">{tool}</Link>) : tool === "Azure SQL" ? (<Link href="/azure-database-managed-services" className="contextual-internal-link">{tool}</Link>) : tool === "PostgreSQL" ? (<Link href="/database-managed-services" className="contextual-internal-link">{tool}</Link>) : tool === "MySQL" ? (<Link href="/database-managed-services" className="contextual-internal-link">{tool}</Link>) : tool === "Tenable Nessus" ? (<Link href="/vulnerability-managed-services" className="contextual-internal-link">{tool}</Link>) : tool}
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
