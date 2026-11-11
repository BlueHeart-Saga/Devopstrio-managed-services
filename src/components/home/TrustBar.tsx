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
    <section className="py-12 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold text-zinc-400 mb-6">
          Enterprise Technology Ecosystem & Certified Operations
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 items-center">
          {ecosystem.map((tech) => (
            <div
              key={tech.name}
              className="p-3.5 rounded-xl bg-zinc-900/40 hover:bg-zinc-900/70 transition-colors text-center"
            >
              <p className="text-sm font-semibold text-white truncate">
                {tech.name}
              </p>
              <p className="text-xs text-zinc-400 truncate mt-0.5 font-medium">
                {tech.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
