import React from "react";
import Link from "next/link";
import { companyData } from "@/data/companyData";
import { ShieldAlert, Clock, ArrowRight, CheckCircle2 } from "lucide-react";

export const SLABlock: React.FC = () => {
  return (
    <section className="py-20 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Transparent Service Level Agreements (SLAs)
            </h2>
            <p className="text-base sm:text-lg text-zinc-300 mt-2 max-w-xl font-semibold leading-relaxed">
              <Link href="/service-level-agreements" className="contextual-internal-link">Contractually backed response and resolution targets</Link> with financial penalty guarantees.
            </p>
          </div>

          <Link
            href="/service-level-agreements"
            className="self-start lg:self-auto text-sm sm:text-base font-semibold text-brand-red hover:text-brand-red-hover flex items-center gap-1.5 transition-colors"
          >
            Read Complete SLA Policy
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {companyData.slas.map((sla, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl bg-zinc-900/40 hover:bg-zinc-900/70 transition-all flex flex-col justify-between group ${
                idx === 0 ? "bg-zinc-900/60" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs sm:text-sm font-semibold px-2.5 py-1 rounded ${
                    idx === 0 ? "bg-brand-red text-white" : "bg-zinc-800 text-zinc-200"
                  }`}>
                    {sla.priority.split(" - ")[0]}
                  </span>
                  <span className="text-xs sm:text-sm text-zinc-300 font-semibold">{sla.coverage}</span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2">
                  {sla.priority.split(" - ")[1]}
                </h3>

                <p className="text-sm sm:text-base text-zinc-300 font-semibold leading-relaxed mb-6">
                  {sla.description}
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-850 space-y-2">
                <div className="flex items-center justify-between text-sm sm:text-base">
                  <span className="text-zinc-300 font-semibold">Target Response:</span>
                  <strong className={idx === 0 ? "text-brand-red font-bold text-base" : "text-white font-bold"}>
                    {sla.targetResponse}
                  </strong>
                </div>
                <div className="flex items-center justify-between text-sm sm:text-base">
                  <span className="text-zinc-300 font-semibold">Target Resolution:</span>
                  <strong className="text-white font-bold">{sla.targetResolution}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
