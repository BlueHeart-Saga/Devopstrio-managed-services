import React from "react";
import { ShieldCheck, CheckCircle2 } from "lucide-react";

export const TrustBar: React.FC = () => {
  const ecosystem = [
    { name: "Microsoft Azure", role: "Solutions Partner" },
    { name: "Amazon Web Services", role: "DevOps & Cloud Partner" },
    { name: "Google Cloud", role: "Cloud Partner" },
    { name: "Kubernetes (CNCF)", role: "Orchestration" },
    { name: "HashiCorp Terraform", role: "IaC Automation" },
    { name: "Microsoft 365", role: "Enterprise Workplace" },
    { name: "Datadog", role: "Observability Partner" },
    { name: "CrowdStrike & SentinelOne", role: "Endpoint Defense" },
  ];

  return (
    <section className="py-10 border-y border-border-subtle bg-[#0c0c0f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold text-text-muted uppercase tracking-widest mb-6">
          Enterprise Technology Ecosystem & Certified Operations
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 items-center">
          {ecosystem.map((tech) => (
            <div
              key={tech.name}
              className="p-3 rounded-xl bg-card border border-border-subtle/70 text-center hover:border-brand-red/30 transition-colors"
            >
              <p className="text-xs font-bold text-white tracking-wide truncate">
                {tech.name}
              </p>
              <p className="text-[10px] text-text-muted truncate mt-0.5">
                {tech.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
