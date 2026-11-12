"use client";

import React from "react";
import Link from "next/link";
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
  Phone,
  Headphones,
  Users,
  Laptop,
  Layers,
  Boxes,
  Globe,
  Coins,
  ShieldAlert,
  CheckCircle2,
  Lock,
  Workflow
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

export interface ServiceLinkItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const itAiServices: ServiceLinkItem[] = [
  { name: "Managed IT Services", href: "/managed-services/managed-it-services", icon: MonitorCheck },
  { name: "IT Support Helpdesk", href: "/managed-services/it-support-services", icon: Headphones },
  { name: "Outsourced IT Support", href: "/managed-services/outsourced-it-support", icon: Users },
  { name: "Device Lifecycle Management", href: "/managed-services/device-lifecycle-management", icon: Laptop },
  { name: "Managed AI Operations", href: "/managed-services/managed-ai-operations", icon: Cpu },
  { name: "Site Reliability Engineering", href: "/managed-services/sre-observability", icon: Sparkles },
];

export const cloudInfraServices: ServiceLinkItem[] = [
  { name: "Multi Cloud Operations", href: "/managed-services/managed-cloud", icon: Cloud },
  { name: "Azure Cloud Services", href: "/managed-services/azure-managed-services", icon: Layers },
  { name: "AWS Cloud Operations", href: "/managed-services/aws-managed-services", icon: Boxes },
  { name: "Google Cloud Operations", href: "/managed-services/google-cloud-managed-services", icon: Globe },
  { name: "Microsoft 365 Operations", href: "/managed-services/microsoft-365-management", icon: Server },
  { name: "FinOps Cost Management", href: "/managed-services/managed-finops", icon: Coins },
];

export const securityDevOpsServices: ServiceLinkItem[] = [
  { name: "Managed Cybersecurity", href: "/managed-services/managed-cybersecurity", icon: ShieldCheck },
  { name: "Detection Incident Response", href: "/managed-services/managed-detection-response", icon: ShieldAlert },
  { name: "Cyber Essentials Certification", href: "/managed-services/cyber-essentials-certification", icon: CheckCircle2 },
  { name: "Vulnerability Threat Management", href: "/managed-services/vulnerability-management", icon: Lock },
  { name: "DevOps Platform Engineering", href: "/managed-services/managed-devops", icon: Terminal },
  { name: "Kubernetes Cluster SRE", href: "/managed-services/kubernetes-management", icon: Workflow },
];

interface MegaMenuProps {
  isOpen?: boolean;
  onClose: () => void;
}

export default function MegaMenu({ isOpen = true, onClose }: MegaMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[1200px] max-w-[95vw] pointer-events-auto z-50">
      <div className="animate-fadeIn bg-black border border-zinc-900 rounded-2xl pt-7 px-8 pb-5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.95)] grid grid-cols-[220px_1fr] xl:grid-cols-[280px_1fr] gap-x-6 xl:gap-x-8 gap-y-3 text-left relative">
        
        {/* Gloss reflection line */}
        <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent pointer-events-none" />

        {/* Left Callout Box */}
        <div className="relative overflow-hidden rounded-2xl border border-zinc-800/90 p-6 flex flex-col justify-between min-h-[350px] h-[350px] group bg-[#09090C] shadow-2xl transition-all duration-500 hover:border-red-500/50 cursor-pointer">
          <img
            src="/webp/assets/wavebg/navbar/servicesdrop.webp"
            alt="Enterprise Services"
            className="absolute inset-0 w-full h-full object-cover opacity-95 group-hover:opacity-70 group-hover:blur-md scale-100 group-hover:scale-105 transition-all duration-700 ease-out pointer-events-none"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent group-hover:bg-black/75 transition-all duration-500 pointer-events-none" />

          <div className="relative z-10">
            <h4 className="text-xl sm:text-2xl font-bold leading-snug text-white tracking-tight mb-2 font-sans drop-shadow-md">
              Powering Managed <br /><span className="text-red-500">Operations</span>
            </h4>
            <div className="w-10 h-[3px] bg-red-600 rounded-full my-3" />

            <div className="transition-all duration-500 ease-out max-h-0 opacity-0 group-hover:max-h-[140px] group-hover:opacity-100 overflow-hidden">
              <p className="text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed pt-1">
                Deploying certified cloud-native operations, 24/7 SOC defense, and high-performance engineering worldwide.
              </p>
            </div>
          </div>

          <Link
            href="/managed-services"
            onClick={onClose}
            className="relative z-10 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white group-hover:text-rose-400 transition-colors group/cta"
          >
            <span>EXPLORE ALL SERVICES</span>
            <span className="text-rose-500 text-sm group-hover/cta:translate-x-1 transition-transform">
              &rarr;
            </span>
          </Link>
        </div>

        {/* Right Content Area: 3 Columns of Services */}
        <div className="flex flex-col justify-between min-h-[350px] pl-2">
          {/* Header */}
          <div className="pb-2.5 mb-2 border-b border-zinc-800/80 flex items-center justify-between">
            <span className="text-base xl:text-lg font-bold tracking-wider text-rose-500 uppercase font-sans">
              CORE MANAGED SERVICES
            </span>
            <Link
              href="/managed-services"
              onClick={onClose}
              className="text-sm font-semibold text-rose-500 hover:text-rose-400 transition-colors flex items-center gap-1"
            >
              <span>View All Services</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>

          {/* 3 Columns Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-1.5 flex-1">
            {/* Col 1 */}
            <div className="flex flex-col gap-1">
              {itAiServices.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={onClose}
                    className="group/item flex items-center gap-2.5 py-1.5 px-2.5 rounded-lg hover:bg-zinc-900/50 transition-colors"
                  >
                    <Icon className="w-4 h-4 text-rose-500 shrink-0 transition-transform duration-200 group-hover/item:scale-110" />
                    <span className="block text-base xl:text-lg font-semibold text-white group-hover/item:text-rose-400 transition-colors leading-snug truncate">
                      {item.name}
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Col 2 */}
            <div className="flex flex-col gap-1 border-l border-zinc-900/80 pl-4">
              {cloudInfraServices.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={onClose}
                    className="group/item flex items-center gap-2.5 py-1.5 px-2.5 rounded-lg hover:bg-zinc-900/50 transition-colors"
                  >
                    <Icon className="w-4 h-4 text-rose-500 shrink-0 transition-transform duration-200 group-hover/item:scale-110" />
                    <span className="block text-base xl:text-lg font-semibold text-white group-hover/item:text-rose-400 transition-colors leading-snug truncate">
                      {item.name}
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Col 3 */}
            <div className="flex flex-col gap-1 border-l border-zinc-900/80 pl-4">
              {securityDevOpsServices.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={onClose}
                    className="group/item flex items-center gap-2.5 py-1.5 px-2.5 rounded-lg hover:bg-zinc-900/50 transition-colors"
                  >
                    <Icon className="w-4 h-4 text-rose-500 shrink-0 transition-transform duration-200 group-hover/item:scale-110" />
                    <span className="block text-base xl:text-lg font-semibold text-white group-hover/item:text-rose-400 transition-colors leading-snug truncate">
                      {item.name}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mega Menu Footer (Matching Reference Screenshot) */}
        <div className="col-span-full border-t border-zinc-900/60 pt-4 mt-2 flex flex-row justify-between items-center">
          <div className="flex items-center gap-4 text-base font-semibold text-zinc-300">
            <Link
              href="/case-studies"
              onClick={onClose}
              className="hover:text-rose-500 transition-colors flex items-center gap-1.5 font-semibold text-sm sm:text-base"
            >
              <span>Events</span>
            </Link>
            <span className="text-zinc-800">|</span>
            <Link
              href="/service-finder"
              onClick={onClose}
              className="hover:text-rose-500 transition-colors flex items-center gap-1.5 font-semibold text-sm sm:text-base"
            >
              <span>Service Finder</span>
            </Link>
            <span className="text-zinc-800">|</span>
            <Link
              href="/service-level-agreements"
              onClick={onClose}
              className="hover:text-rose-500 transition-colors flex items-center gap-1.5 font-semibold text-sm sm:text-base"
            >
              <span>&lt;15 Min P1 SLA</span>
            </Link>
            <span className="text-zinc-800">|</span>
            <div className="flex items-center gap-2.5">
              <span className="text-zinc-300 text-sm sm:text-base font-semibold">Chat now:</span>
              <a
                href={`mailto:${companyData.email}`}
                className="text-zinc-400 hover:text-white transition-all duration-200 hover:scale-110 flex items-center justify-center p-0.5 rounded"
                title="Email Us"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href={companyData.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-emerald-400 transition-all duration-200 hover:scale-110 flex items-center justify-center p-0.5 rounded"
                title="WhatsApp"
              >
                <WhatsappIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm sm:text-base font-semibold tracking-wider uppercase text-zinc-300">
              CONNECT WITH US
            </span>
            <div className="flex items-center gap-4 border-l border-zinc-800/80 pl-4">
              <a
                href={companyData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-white transition-all duration-200 hover:scale-110 flex items-center justify-center"
                title="LinkedIn"
              >
                <LinkedInIcon className="w-5 h-5" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61579126233218"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-white transition-all duration-200 hover:scale-110 flex items-center justify-center"
                title="Facebook"
              >
                <FacebookIcon className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/devopstrio_offcl/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-white transition-all duration-200 hover:scale-110 flex items-center justify-center"
                title="Instagram"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export { MegaMenu };