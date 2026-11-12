"use client";

import React from "react";
import Link from "next/link";
import { managedServicesMegaMenu, MegaMenuGroup } from "@/data/navigation";
import { companyData } from "@/data/companyData";
import { 
  ArrowRight, 
  ArrowUpRight,
  ShieldCheck, 
  Sliders, 
  Sparkles,
  Server,
  Cloud,
  Terminal,
  Cpu,
  MonitorCheck,
  Clock,
  Mail,
  Phone
} from "lucide-react";

const LinkedInIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const FacebookIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 5.848 5.848 0 0 0-.742-.018c-1.384 0-1.884.582-1.884 1.986v1.989h3.766l-.587 3.667h-3.179v7.98H9.101z" />
  </svg>
);

const InstagramIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const WhatsappIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M18.403 5.638A8.955 8.955 0 0 0 12.053 3c-4.948 0-8.976 4.027-8.978 8.977 0 1.582.413 3.126 1.2 4.488L3 21l4.704-1.233a8.941 8.941 0 0 0 4.348 1.127h.004c4.947 0 8.975-4.027 8.977-8.977 0-2.398-.934-4.653-2.63-6.279zM12.057 19.387h-.003a7.465 7.465 0 0 1-3.803-1.042l-.272-.162-2.828.741.754-2.757-.178-.283a7.457 7.457 0 0 1-1.142-3.907c.002-4.12 3.352-7.47 7.474-7.47 1.996 0 3.872.778 5.281 2.188a7.433 7.433 0 0 1 2.184 5.285c-.002 4.122-3.353 7.473-7.468 7.473zm4.097-5.596c-.225-.113-1.327-.655-1.533-.73-.205-.075-.354-.112-.504.113-.15.224-.58.73-.711.879-.131.15-.262.169-.487.056-.225-.113-.949-.349-1.808-1.115-.668-.596-1.12-1.33-1.251-1.555-.131-.225-.014-.347.098-.459.1-.1.225-.262.337-.393.113-.131.15-.225.225-.375.075-.15.038-.281-.019-.393-.056-.113-.504-1.217-.691-1.667-.182-.437-.367-.378-.504-.385l-.43-.008c-.15 0-.393.056-.599.281-.206.225-.786.768-.786 1.873 0 1.104.804 2.171.916 2.321.112.15 1.582 2.416 3.834 3.387.536.231.954.369 1.279.473.539.172 1.03.148 1.418.09.432-.065 1.327-.543 1.514-1.068.187-.525.187-.974.131-1.068-.056-.094-.206-.15-.431-.263z" />
  </svg>
);

interface MegaMenuProps {
  isOpen?: boolean;
  onClose: () => void;
}

function getGroupIcon(title: string) {
  switch (title) {
    case "IT Management":
      return <MonitorCheck className="w-4 h-4 text-brand-red shrink-0" />;
    case "Cloud & Platforms":
      return <Cloud className="w-4 h-4 text-brand-red shrink-0" />;
    case "Cybersecurity":
      return <ShieldCheck className="w-4 h-4 text-brand-red shrink-0" />;
    case "DevOps & SRE":
      return <Terminal className="w-4 h-4 text-brand-red shrink-0" />;
    case "Infrastructure & Continuity":
      return <Server className="w-4 h-4 text-brand-red shrink-0" />;
    case "AI & Automation Ops":
      return <Cpu className="w-4 h-4 text-brand-red shrink-0" />;
    default:
      return <Sparkles className="w-4 h-4 text-brand-red shrink-0" />;
  }
}

export default function MegaMenu({ isOpen = true, onClose }: MegaMenuProps) {
  if (!isOpen) return null;

  // Group columns for structured 3-column layout
  const col1Groups = managedServicesMegaMenu.filter(
    (g) => g.title === "IT Management" || g.title === "AI & Automation Ops"
  );
  const col2Groups = managedServicesMegaMenu.filter(
    (g) => g.title === "Cloud & Platforms" || g.title === "Infrastructure & Continuity"
  );
  const col3Groups = managedServicesMegaMenu.filter(
    (g) => g.title === "Cybersecurity" || g.title === "DevOps & SRE"
  );

  const renderGroup = (group: MegaMenuGroup) => (
    <div key={group.title} className="flex flex-col gap-1.5">
      <div className="flex items-center gap-1.5 pb-1">
        {getGroupIcon(group.title)}
        <h5 className="text-[13px] font-bold text-white tracking-wide font-sans">
          {group.title}
        </h5>
      </div>
      <div className="flex flex-col gap-0.5">
        {group.items.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            onClick={onClose}
            className="group/item flex items-center justify-between py-1 px-2 rounded-lg hover:bg-zinc-900/60 transition-colors"
          >
            <span className="text-[13px] font-medium text-zinc-300 group-hover/item:text-brand-red transition-colors leading-tight truncate">
              {item.name}
            </span>
            {item.badge && (
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-brand-red/15 text-brand-red border border-brand-red/30 shrink-0 ml-1.5">
                {item.badge}
              </span>
            )}
          </Link>
        ))}
      </div>
    </div>
  );

  return (
    <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3.5 w-[1220px] max-w-[95vw] pointer-events-auto z-50">
      <div className="animate-fadeIn bg-[#070709] border border-zinc-800/80 rounded-3xl p-6 sm:p-7 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.95)] relative text-left">
        {/* Top Gloss Reflection Line */}
        <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-brand-red/60 to-transparent pointer-events-none" />

        {/* Inner Content Grid: Left Callout Card + Right 3 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-x-8 gap-y-4">
          
          {/* Left Callout Box */}
          <div className="relative overflow-hidden rounded-2xl border border-zinc-800/90 p-5 sm:p-6 flex flex-col justify-between min-h-[380px] h-full group bg-[#0c0c10] shadow-2xl transition-all duration-300 hover:border-brand-red/50">
            {/* Ambient Radial Red Glow */}
            <div className="absolute -top-12 -right-12 w-36 h-36 bg-brand-red/15 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border border-brand-red/30 bg-brand-red/10 text-brand-red mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-pulse" />
                Managed Technology Suite
              </div>

              <h4 className="text-xl sm:text-2xl font-bold leading-snug text-white tracking-tight mb-2 font-sans">
                Powering Managed <span className="text-brand-red">Operations</span>
              </h4>

              <div className="w-10 h-[3px] bg-brand-red rounded-full my-3" />

              <p className="text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed">
                Enterprise workplace IT, certified multi-cloud operations, 24/7 SOC threat containment, and SRE reliability engineering.
              </p>

              <div className="mt-4 pt-4 border-t border-zinc-800/80 space-y-1.5 text-xs text-zinc-400">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>24/7 Global Follow-the-Sun</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>Sub-15 Minute P1 Response</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>ISO 27001 & Cyber Essentials</span>
                </div>
              </div>
            </div>

            <Link
              href="/managed-services"
              onClick={onClose}
              className="relative z-10 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white hover:text-brand-red transition-colors mt-6 group/cta"
            >
              <span>EXPLORE ALL SERVICES</span>
              <ArrowRight className="w-4 h-4 text-brand-red group-hover/cta:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Right Area: Header Bar + 3 Columns of Categories */}
          <div className="flex flex-col justify-between">
            {/* Header Bar */}
            <div className="pb-3 mb-4 border-b border-zinc-800/80 flex items-center justify-between">
              <span className="text-xs sm:text-sm font-bold tracking-wider text-brand-red uppercase font-sans">
                ENTERPRISE MANAGED SERVICES CATALOG
              </span>
              <Link
                href="/managed-services"
                onClick={onClose}
                className="text-xs sm:text-sm font-semibold text-zinc-300 hover:text-brand-red transition-colors flex items-center gap-1"
              >
                <span>View Full Catalog</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>

            {/* 3 Columns */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-4">
              {/* Column 1: IT Management & AI Ops */}
              <div className="flex flex-col gap-4">
                {col1Groups.map((g) => renderGroup(g))}
              </div>

              {/* Column 2: Cloud & Infrastructure */}
              <div className="flex flex-col gap-4 md:border-l md:border-zinc-800/70 md:pl-6">
                {col2Groups.map((g) => renderGroup(g))}
              </div>

              {/* Column 3: Cybersecurity & DevOps */}
              <div className="flex flex-col gap-4 md:border-l md:border-zinc-800/70 md:pl-6">
                {col3Groups.map((g) => renderGroup(g))}
              </div>
            </div>

            {/* Mega Menu Footer Strip */}
            <div className="border-t border-zinc-800/80 pt-4 mt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs font-semibold text-zinc-300">
                <Link
                  href="/service-finder"
                  onClick={onClose}
                  className="hover:text-brand-red transition-colors flex items-center gap-1.5"
                >
                  <Sliders className="w-3.5 h-3.5 text-brand-red" />
                  <span>Service Finder</span>
                </Link>
                <span className="text-zinc-800">|</span>
                <Link
                  href="/service-level-agreements"
                  onClick={onClose}
                  className="hover:text-brand-red transition-colors flex items-center gap-1.5"
                >
                  <Clock className="w-3.5 h-3.5 text-brand-red" />
                  <span>&lt;15 Min P1 SLA</span>
                </Link>
                <span className="text-zinc-800">|</span>
                <Link
                  href="/request-it-assessment"
                  onClick={onClose}
                  className="text-brand-red hover:text-brand-red-hover transition-colors flex items-center gap-1.5"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-red" />
                  <span>Free IT Assessment</span>
                </Link>
                <span className="text-zinc-800">|</span>
                <div className="flex items-center gap-2">
                  <span className="text-zinc-400 font-normal">Direct:</span>
                  <a
                    href={`mailto:${companyData.email}`}
                    className="text-zinc-400 hover:text-white transition-colors"
                    title="Email"
                  >
                    <Mail className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={companyData.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-emerald-400 transition-colors"
                    title="WhatsApp"
                  >
                    <Phone className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[11px] font-semibold tracking-wider uppercase text-zinc-400">Connect</span>
                <div className="flex items-center gap-2.5 border-l border-zinc-800/80 pl-3">
                  <a
                    href={companyData.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-white transition-colors"
                    title="LinkedIn"
                  >
                    <LinkedInIcon className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://www.facebook.com/profile.php?id=61579126233218"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-white transition-colors"
                    title="Facebook"
                  >
                    <FacebookIcon className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://www.instagram.com/devopstrio_offcl/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-white transition-colors"
                    title="Instagram"
                  >
                    <InstagramIcon className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export { MegaMenu };