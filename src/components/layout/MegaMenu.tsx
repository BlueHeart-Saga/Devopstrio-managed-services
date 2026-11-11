"use client";

import React from "react";
import Link from "next/link";
import { managedServicesMegaMenu } from "@/data/navigation";
import { 
  ArrowRight, 
  ShieldCheck, 
  Sliders, 
  Sparkles,
  Server,
  Cloud,
  Terminal,
  Cpu,
  MonitorCheck
} from "lucide-react";

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

function getGroupIcon(title: string) {
  switch (title) {
    case "IT Management":
      return <MonitorCheck className="w-4 h-4 text-brand-red" />;
    case "Cloud & Platforms":
      return <Cloud className="w-4 h-4 text-brand-red" />;
    case "Cybersecurity":
      return <ShieldCheck className="w-4 h-4 text-brand-red" />;
    case "DevOps & SRE":
      return <Terminal className="w-4 h-4 text-brand-red" />;
    case "Infrastructure & Continuity":
      return <Server className="w-4 h-4 text-brand-red" />;
    case "AI & Automation Ops":
      return <Cpu className="w-4 h-4 text-brand-red" />;
    default:
      return <Sparkles className="w-4 h-4 text-brand-red" />;
  }
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="absolute top-full left-0 w-full bg-black/98 backdrop-blur-2xl shadow-2xl transition-all duration-200 z-50 animate-in fade-in slide-in-from-top-2"
      onMouseLeave={onClose}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Bar inside Mega Menu */}
        <div className="flex items-center justify-between pb-6 mb-6">
          <div>
            <h3 className="text-base font-semibold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-red animate-pulse" />
              Devopstrio Managed Technology Services
            </h3>
            <p className="text-sm text-zinc-400 mt-1">
              End-to-end technology operations, proactive 24/7 monitoring, and guaranteed SLAs.
            </p>
          </div>
          <Link
            href="/managed-services"
            onClick={onClose}
            className="text-sm font-semibold text-brand-red hover:text-brand-red-hover flex items-center gap-1.5 transition-colors group"
          >
            Explore All Services
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 6 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
          {managedServicesMegaMenu.map((group) => (
            <div key={group.title} className="flex flex-col space-y-3">
              <div className="pb-2">
                <div className="flex items-center gap-2 mb-1">
                  {getGroupIcon(group.title)}
                  <h4 className="text-sm font-semibold text-white">
                    {group.title}
                  </h4>
                </div>
                <p className="text-xs text-zinc-400 leading-snug">
                  {group.tagline}
                </p>
              </div>

              <div className="space-y-1">
                {group.items.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={onClose}
                    className="group block p-2 rounded-lg hover:bg-zinc-900/70 transition-all"
                  >
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="text-sm font-semibold text-zinc-200 group-hover:text-brand-red transition-colors">
                        {item.name}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Callout Strip */}
        <div className="mt-8 pt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-zinc-900/40 hover:bg-zinc-900/70 transition-all flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-brand-red/10 flex items-center justify-center">
                <Sliders className="w-4 h-4 text-brand-red" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Interactive Service Finder</p>
                <p className="text-xs text-zinc-400">Match your exact stack & company size</p>
              </div>
            </div>
            <Link
              href="/service-finder"
              onClick={onClose}
              className="text-xs font-semibold text-white hover:text-brand-red transition-colors flex items-center gap-1"
            >
              Start <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-4 rounded-xl bg-zinc-900/40 hover:bg-zinc-900/70 transition-all flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-brand-red/10 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-brand-red" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Free IT & Cloud Assessment</p>
                <p className="text-xs text-zinc-400">Vulnerability & cost audit</p>
              </div>
            </div>
            <Link
              href="/request-it-assessment"
              onClick={onClose}
              className="text-xs font-semibold text-brand-red hover:text-brand-red-hover transition-colors flex items-center gap-1"
            >
              Request <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-4 rounded-xl bg-zinc-900/40 hover:bg-zinc-900/70 transition-all flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-white">Guaranteed 24/7 Operations</p>
              <p className="text-xs text-zinc-400">Critical response under 15 minutes</p>
            </div>
            <Link
              href="/service-level-agreements"
              onClick={onClose}
              className="text-xs font-semibold text-white hover:text-brand-red transition-colors flex items-center gap-1"
            >
              View SLAs <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MegaMenu;
