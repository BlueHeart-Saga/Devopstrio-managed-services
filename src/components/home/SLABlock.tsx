import React from "react";
import Link from "next/link";
import { companyData } from "@/data/companyData";
import { ShieldAlert, Clock, ArrowRight, CheckCircle2 } from "lucide-react";

export const SLABlock: React.FC = () => {
  return (
    <section className="py-20 bg-[#09090b] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red">
              Contractually Guaranteed Metrics
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 tracking-tight">
              Transparent Service Level Agreements (SLAs)
            </h2>
            <p className="text-sm text-text-secondary mt-2 max-w-xl">
              We hold ourselves accountable with contractually backed financial penalties if we ever fail to meet our response or resolution time targets.
            </p>
          </div>

          <Link
            href="/service-level-agreements"
            className="self-start lg:self-auto text-xs font-bold text-brand-red hover:text-brand-red-hover flex items-center gap-1.5 transition-colors"
          >
            Read Complete SLA Policy
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {companyData.slas.map((sla, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl bg-card border transition-all flex flex-col justify-between glow-hover ${
                idx === 0
                  ? "border-brand-red/60 shadow-red-glow/50 bg-gradient-to-b from-[#180d0e] to-card"
                  : "border-border-subtle hover:border-brand-red/40"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                    idx === 0 ? "bg-brand-red text-white" : "bg-card-surface text-text-secondary border border-border-subtle"
                  }`}>
                    {sla.priority.split(" - ")[0]}
                  </span>
                  <span className="text-[10px] text-text-muted">{sla.coverage}</span>
                </div>

                <h3 className="text-base font-bold text-white mb-2">
                  {sla.priority.split(" - ")[1]}
                </h3>

                <p className="text-xs text-text-secondary leading-relaxed mb-6">
                  {sla.description}
                </p>
              </div>

              <div className="pt-4 border-t border-border-subtle/70 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-text-muted">Target Response:</span>
                  <strong className={idx === 0 ? "text-brand-red text-sm" : "text-white"}>
                    {sla.targetResponse}
                  </strong>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-text-muted">Target Resolution:</span>
                  <strong className="text-white">{sla.targetResolution}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
