"use client";

import React from "react";
import { 
  Headphones, 
  Laptop, 
  KeyRound, 
  ShieldCheck, 
  RotateCw, 
  Boxes, 
  Layers, 
  Sparkles 
} from "lucide-react";

export interface CapabilityItem {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  iconType?: "helpdesk" | "endpoint" | "identity" | "patching" | "security" | "lifecycle" | "default";
}

export interface ServiceCapabilitiesProps {
  eyebrow?: string;
  heading: string;
  subheading: string;
  capabilities: CapabilityItem[];
}

export const ServiceCapabilities: React.FC<ServiceCapabilitiesProps> = ({
  eyebrow = "Technical Workstreams",
  heading,
  subheading,
  capabilities,
}) => {
  const renderIcon = (type?: string) => {
    switch (type) {
      case "helpdesk":
        return <Headphones className="w-5 h-5 text-rose-500" />;
      case "endpoint":
        return <Laptop className="w-5 h-5 text-rose-500" />;
      case "identity":
        return <KeyRound className="w-5 h-5 text-rose-500" />;
      case "patching":
        return <RotateCw className="w-5 h-5 text-rose-500" />;
      case "security":
        return <ShieldCheck className="w-5 h-5 text-rose-500" />;
      case "lifecycle":
        return <Boxes className="w-5 h-5 text-rose-500" />;
      default:
        return <Layers className="w-5 h-5 text-rose-500" />;
    }
  };

  return (
    <section className="py-20 sm:py-24 bg-black border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 text-rose-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>{eyebrow}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">
            {heading}
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            {subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {capabilities.map((cap, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-zinc-950/70 border border-white/[0.08] hover:border-zinc-700/80 hover:bg-zinc-900/50 transition-all flex flex-col justify-between group space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-rose-500/10 flex items-center justify-center group-hover:bg-rose-500 group-hover:text-white transition-colors">
                    {renderIcon(cap.iconType)}
                  </div>
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/[0.04] text-zinc-400 border border-white/[0.08]">
                    {cap.number}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-normal text-white tracking-wide group-hover:text-rose-400 transition-colors">
                  {cap.title}
                </h3>

                <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
                  {cap.description}
                </p>
              </div>

              {/* Deliverable Bullets */}
              <div className="pt-4 border-t border-white/[0.06] space-y-2">
                <p className="text-xs font-mono uppercase tracking-wider text-rose-400 font-medium">Key Deliverables:</p>
                <ul className="space-y-1.5">
                  {cap.deliverables.map((item, dIdx) => (
                    <li key={dIdx} className="text-xs sm:text-sm text-zinc-300 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceCapabilities;
