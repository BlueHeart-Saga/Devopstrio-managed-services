"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { 
  ChevronDown, 
  Menu, 
  X, 
  ArrowRight,
  ArrowUpRight,
  PhoneCall,
  Sliders,
  ShieldCheck,
  Clock,
  Cloud,
  Server,
  Terminal,
  Coins,
  Briefcase,
  Layers,
  Headphones,
  Wrench,
  AlertTriangle,
  RefreshCw,
  LifeBuoy,
  Landmark,
  HeartPulse,
  ShoppingBag,
  Factory,
  Scale,
  Code2,
  Zap,
  Building2,
  TrendingUp,
  Globe,
  GraduationCap,
  Radio,
  Building,
  Film,
  Mail,
  Phone,
  Laptop,
  Sparkles,
  Lock,
  CheckCircle2,
  Activity,
  Boxes,
  Workflow
} from "lucide-react";
import MegaMenu, { itAiServices, cloudInfraServices, securityDevOpsServices } from "./MegaMenu";
import { companyData } from "@/data/companyData";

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

// Standardized 3-column datasets for each mega dropdown (exact word length + premium icons)
const consultingCol1 = [
  { name: "Cloud Architecture Strategy", href: "/managed-services/managed-cloud", icon: Cloud },
  { name: "Infrastructure Health Audit", href: "/request-it-assessment", icon: Server },
  { name: "Technology Modernization", href: "/managed-services/sre-observability", icon: Sparkles },
];
const consultingCol2 = [
  { name: "DevOps Modernization Roadmap", href: "/managed-services/managed-devops", icon: Terminal },
  { name: "Cybersecurity Risk Governance", href: "/managed-services/managed-cybersecurity", icon: ShieldCheck },
  { name: "Zero Trust Architecture", href: "/managed-services/managed-detection-response", icon: Lock },
];
const consultingCol3 = [
  { name: "FinOps Cost Optimization", href: "/managed-services/managed-finops", icon: Coins },
  { name: "Executive vCIO Advisory", href: "/request-consultation", icon: Briefcase },
  { name: "Compliance Audit Readiness", href: "/managed-services/cyber-essentials-certification", icon: CheckCircle2 },
];

const supportCol1 = [
  { name: "24/7 Global IT Helpdesk", href: "/managed-services/it-support-services", icon: Headphones },
  { name: "Remote Engineering Support", href: "/managed-services/it-support-services", icon: Laptop },
  { name: "Desktop Lifecycle Services", href: "/managed-services/device-lifecycle-management", icon: Layers },
];
const supportCol2 = [
  { name: "Onsite Technical Dispatch", href: "/managed-services/outsourced-it-support", icon: Wrench },
  { name: "Incident Outage Triage", href: "/service-level-agreements", icon: AlertTriangle },
  { name: "Rapid Escalation Management", href: "/service-level-agreements", icon: Activity },
];
const supportCol3 = [
  { name: "Automated Fleet Patching", href: "/managed-services/server-management", icon: RefreshCw },
  { name: "Disaster Recovery Drills", href: "/managed-services/backup-disaster-recovery", icon: LifeBuoy },
  { name: "Guaranteed Response SLAs", href: "/service-level-agreements", icon: Clock },
];

const industriesCol1 = [
  { name: "Banking & Finance", href: "/case-studies", icon: Landmark },
  { name: "Manufacturing", href: "/case-studies", icon: Factory },
  { name: "Education", href: "/case-studies", icon: GraduationCap },
];
const industriesCol2 = [
  { name: "Healthcare & Life Sciences", href: "/case-studies", icon: HeartPulse },
  { name: "Telecommunications", href: "/case-studies", icon: Radio },
  { name: "Government & Public Sector", href: "/case-studies", icon: Building },
];
const industriesCol3 = [
  { name: "Retail & E-Commerce", href: "/case-studies", icon: ShoppingBag },
  { name: "Media & Entertainment", href: "/case-studies", icon: Film },
  { name: "Software & Technology", href: "/case-studies", icon: Code2 },
];

const solutionsCol1 = [
  { name: "Early Stage Startups", href: "/service-finder", icon: Zap },
  { name: "High Growth Scaleups", href: "/service-finder", icon: TrendingUp },
  { name: "Small Business IT Bundles", href: "/service-finder", icon: Building2 },
];
const solutionsCol2 = [
  { name: "Mid Market Scale", href: "/service-finder", icon: Workflow },
  { name: "Multi Site Business Systems", href: "/service-finder", icon: Boxes },
  { name: "Private Equity Portfolios", href: "/service-finder", icon: Coins },
];
const solutionsCol3 = [
  { name: "Global Enterprise Operations", href: "/service-finder", icon: Globe },
  { name: "Regulated Sector Workloads", href: "/service-finder", icon: ShieldCheck },
  { name: "Public Sector Organizations", href: "/service-finder", icon: Building },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpandedSection, setMobileExpandedSection] = useState<string | null>(null);

  const navRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  // Close menus on route change
  useEffect(() => {
    setIsVisible(true);
    setMobileOpen(false);
    setActiveMenu(null);
    setMobileExpandedSection(null);
  }, [pathname]);

  // Click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Dynamic RAF scroll listener (hide on scroll down past 100px, show on scroll up)
  useEffect(() => {
    let ticking = false;
    let rafId: number | null = null;

    const performScroll = () => {
      const currentScrollY = window.scrollY;
      const nextScrolled = currentScrollY > 20;
      setScrolled((prev) => (prev !== nextScrolled ? nextScrolled : prev));

      let nextVisible = true;
      if (currentScrollY > 100) {
        nextVisible = currentScrollY <= lastScrollY.current;
      } else {
        nextVisible = true;
      }

      setIsVisible((prev) => (prev !== nextVisible ? nextVisible : prev));
      lastScrollY.current = currentScrollY;
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        rafId = requestAnimationFrame(() => {
          performScroll();
          ticking = false;
        });
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const toggleMobileSection = (section: string) => {
    setMobileExpandedSection((prev) => (prev === section ? null : section));
  };

  // Shared Mega Dropdown Footer matching the reference screenshot
  const renderDropdownFooter = () => (
    <div className="col-span-full border-t border-zinc-900/60 pt-4 mt-2 flex flex-row justify-between items-center">
      <div className="flex items-center gap-4 text-base font-semibold text-zinc-300">
        <Link
          href="/case-studies"
          onClick={() => setActiveMenu(null)}
          className="hover:text-rose-500 transition-colors flex items-center gap-1.5 font-semibold text-sm sm:text-base"
        >
          <span>Events</span>
        </Link>
        <span className="text-zinc-800">|</span>
        <Link
          href="/service-finder"
          onClick={() => setActiveMenu(null)}
          className="hover:text-rose-500 transition-colors flex items-center gap-1.5 font-semibold text-sm sm:text-base"
        >
          <span>Service Finder</span>
        </Link>
        <span className="text-zinc-800">|</span>
        <Link
          href="/service-level-agreements"
          onClick={() => setActiveMenu(null)}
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
  );

  return (
    <>
      {/* Blurred Backdrop Overlay */}
      <div
        onClick={() => {
          setActiveMenu(null);
          setMobileOpen(false);
        }}
        className={`fixed inset-0 z-40 bg-black/65 backdrop-blur-md transition-all duration-300 ${
          activeMenu || mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Floating Capsule Header */}
      <div
        ref={navRef}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-2.5 sm:px-4 py-2 sm:py-3.5 pointer-events-none"
      >
        <header
          className={`w-full max-w-7xl relative rounded-full border transition-all duration-300 ${
            isVisible
              ? "translate-y-0 opacity-100 pointer-events-auto"
              : "-translate-y-24 opacity-0 pointer-events-none"
          } ${
            scrolled
              ? "border-zinc-800 bg-[#070709]/95 backdrop-blur-xl shadow-[0_20px_45px_rgba(0,0,0,0.75)] py-2.5 sm:py-3 px-4 sm:px-8"
              : "border-zinc-800/60 bg-[#070709]/80 backdrop-blur-xl shadow-[0_12px_35px_rgba(0,0,0,0.5)] py-2.5 sm:py-3.5 px-4 sm:px-8"
          } text-white flex items-center justify-between`}
        >
          {/* Logo near brand name write Devopstrio and use this logo image and brand name */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group shrink-0"
            onMouseEnter={() => setActiveMenu(null)}
          >
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center">
              <Image
                src="/logo/logo.webp"
                alt="Devopstrio logo"
                width={40}
                height={40}
                className="w-9 h-9 sm:w-10 sm:h-10 object-contain transition-transform duration-300 group-hover:scale-105"
                priority
              />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-white font-sans">
                Devopstrio
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-brand-red/15 text-brand-red border border-brand-red/30 tracking-wider">
                MSP
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links with Improved Text Size & Semibold Typography */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-2 xl:gap-3.5 2xl:gap-5">
            
            {/* 1. Managed Services Dropdown (w-[1200px] max-w-[95vw]) */}
            <div onMouseEnter={() => setActiveMenu("services")}>
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "services" ? null : "services")}
                className={`flex items-center gap-1 xl:gap-1.5 px-2.5 xl:px-3 py-1.5 text-base xl:text-[17px] 2xl:text-[18px] font-semibold tracking-wide transition-colors ${
                  activeMenu === "services" ? "text-rose-500" : "text-white hover:text-rose-500"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-300 ${
                    activeMenu === "services" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {activeMenu === "services" && (
                <MegaMenu onClose={() => setActiveMenu(null)} />
              )}
            </div>

            {/* 2. Industries Dropdown (Matching the reference screenshot exactly: w-[1200px] max-w-[95vw]) */}
            <div onMouseEnter={() => setActiveMenu("industries")}>
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "industries" ? null : "industries")}
                className={`flex items-center gap-1 xl:gap-1.5 px-2.5 xl:px-3 py-1.5 text-base xl:text-[17px] 2xl:text-[18px] font-semibold tracking-wide transition-colors ${
                  activeMenu === "industries" ? "text-rose-500" : "text-white hover:text-rose-500"
                }`}
              >
                <span>Industries</span>
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-300 ${
                    activeMenu === "industries" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {activeMenu === "industries" && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[1200px] max-w-[95vw] pointer-events-auto z-50">
                  <div className="animate-fadeIn bg-black border border-zinc-900 rounded-2xl pt-7 px-8 pb-5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.95)] grid grid-cols-[220px_1fr] xl:grid-cols-[280px_1fr] gap-x-6 xl:gap-x-8 gap-y-3 text-left relative">
                    
                    {/* Top gloss reflection line */}
                    <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-zinc-900 to-transparent pointer-events-none" />

                    {/* Left Callout Box (Industries Interactive Graphic) */}
                    <div className="relative overflow-hidden rounded-2xl border border-zinc-800/90 p-6 flex flex-col justify-between min-h-[350px] h-[350px] group bg-[#09090C] shadow-2xl transition-all duration-500 hover:border-red-500/50 cursor-pointer">
                      <img
                        src="/webp/assets/wavebg/navbar/industriesdrop.webp"
                        alt="Compliance First"
                        className="absolute inset-0 w-full h-full object-cover opacity-95 group-hover:opacity-70 group-hover:blur-md scale-100 group-hover:scale-105 transition-all duration-700 ease-out pointer-events-none"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent group-hover:bg-black/75 transition-all duration-500 pointer-events-none" />

                      <div className="relative z-10">
                        <h4 className="text-xl sm:text-2xl font-bold leading-snug text-white tracking-tight mb-2 font-sans drop-shadow-md">
                          Compliance <span className="text-red-500">First</span> <br />Solutions
                        </h4>
                        <div className="w-10 h-[3px] bg-red-600 rounded-full my-3" />
                        
                        <div className="transition-all duration-500 ease-out max-h-0 opacity-0 group-hover:max-h-[140px] group-hover:opacity-100 overflow-hidden">
                          <p className="text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed pt-1">
                            Deploying regulatory-safe software runtimes and enterprise digital platforms across international sectors.
                          </p>
                        </div>
                      </div>

                      <Link
                        href="/case-studies"
                        onClick={() => setActiveMenu(null)}
                        className="relative z-10 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white group-hover:text-rose-400 transition-colors mt-6 group/cta"
                      >
                        <span>EXPLORE ALL DOMAINS</span>
                        <span className="text-rose-500 text-sm group-hover/cta:translate-x-1 transition-transform">
                          &rarr;
                        </span>
                      </Link>
                    </div>

                    {/* Right Industries List Grid (3 Columns) */}
                    <div className="flex flex-col justify-between min-h-[350px] pl-2">
                      <span className="text-base xl:text-lg font-bold tracking-wider text-rose-500 uppercase block mb-4 font-sans">
                        TARGET SECTORS
                      </span>
                      
                      <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3 flex-1">
                        {/* Column 1 */}
                        <div className="flex flex-col gap-1">
                          {industriesCol1.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setActiveMenu(null)}
                                className="group/ind flex items-center gap-2.5 py-2 px-2.5 rounded-lg hover:bg-zinc-900/50 transition-colors"
                              >
                                <Icon className="w-4 h-4 text-rose-500 shrink-0 transition-transform duration-200 group-hover/ind:scale-110" />
                                <span className="block text-base xl:text-lg font-semibold text-white group-hover/ind:text-rose-400 transition-colors leading-snug truncate">
                                  {item.name}
                                </span>
                              </Link>
                            );
                          })}
                        </div>

                        {/* Column 2 */}
                        <div className="flex flex-col gap-1 border-l border-zinc-900/80 pl-4">
                          {industriesCol2.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setActiveMenu(null)}
                                className="group/ind flex items-center gap-2.5 py-2 px-2.5 rounded-lg hover:bg-zinc-900/50 transition-colors"
                              >
                                <Icon className="w-4 h-4 text-rose-500 shrink-0 transition-transform duration-200 group-hover/ind:scale-110" />
                                <span className="block text-base xl:text-lg font-semibold text-white group-hover/ind:text-rose-400 transition-colors leading-snug truncate">
                                  {item.name}
                                </span>
                              </Link>
                            );
                          })}
                        </div>

                        {/* Column 3 */}
                        <div className="flex flex-col gap-1 border-l border-zinc-900/80 pl-4">
                          {industriesCol3.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setActiveMenu(null)}
                                className="group/ind flex items-center gap-2.5 py-2 px-2.5 rounded-lg hover:bg-zinc-900/50 transition-colors"
                              >
                                <Icon className="w-4 h-4 text-rose-500 shrink-0 transition-transform duration-200 group-hover/ind:scale-110" />
                                <span className="block text-base xl:text-lg font-semibold text-white group-hover/ind:text-rose-400 transition-colors leading-snug truncate">
                                  {item.name}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Shared Dropdown Footer */}
                    {renderDropdownFooter()}

                  </div>
                </div>
              )}
            </div>

            {/* 3. Consulting Dropdown (w-[1200px] max-w-[95vw] - Same Width & Height!) */}
            <div onMouseEnter={() => setActiveMenu("consulting")}>
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "consulting" ? null : "consulting")}
                className={`flex items-center gap-1 xl:gap-1.5 px-2.5 xl:px-3 py-1.5 text-base xl:text-[17px] 2xl:text-[18px] font-semibold tracking-wide transition-colors ${
                  activeMenu === "consulting" ? "text-rose-500" : "text-white hover:text-rose-500"
                }`}
              >
                <span>Consulting</span>
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-300 ${
                    activeMenu === "consulting" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {activeMenu === "consulting" && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[1200px] max-w-[95vw] pointer-events-auto z-50">
                  <div className="animate-fadeIn bg-black border border-zinc-900 rounded-2xl pt-7 px-8 pb-5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.95)] grid grid-cols-[220px_1fr] xl:grid-cols-[280px_1fr] gap-x-6 xl:gap-x-8 gap-y-3 text-left relative">
                    <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-zinc-900 to-transparent pointer-events-none" />

                    {/* Left Callout Card */}
                    <div className="relative overflow-hidden rounded-2xl border border-zinc-800/90 p-6 flex flex-col justify-between min-h-[350px] h-[350px] group bg-[#09090C] shadow-2xl transition-all duration-500 hover:border-red-500/50 cursor-pointer">
                      <img
                        src="/webp/assets/wavebg/navbar/insightsdrop.webp"
                        alt="Enterprise Advisory"
                        className="absolute inset-0 w-full h-full object-cover opacity-95 group-hover:opacity-70 group-hover:blur-md scale-100 group-hover:scale-105 transition-all duration-700 ease-out pointer-events-none"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent group-hover:bg-black/75 transition-all duration-500 pointer-events-none" />

                      <div className="relative z-10">
                        <h4 className="text-xl sm:text-2xl font-bold leading-snug text-white tracking-tight mb-2 font-sans drop-shadow-md">
                          Strategic <span className="text-red-500">Advisory</span> <br />Services
                        </h4>
                        <div className="w-10 h-[3px] bg-red-600 rounded-full my-3" />
                        
                        <div className="transition-all duration-500 ease-out max-h-0 opacity-0 group-hover:max-h-[140px] group-hover:opacity-100 overflow-hidden">
                          <p className="text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed pt-1">
                            Multi-cloud architecture, DevOps modernization roadmaps, and cybersecurity risk governance.
                          </p>
                        </div>
                      </div>

                      <Link
                        href="/request-consultation"
                        onClick={() => setActiveMenu(null)}
                        className="relative z-10 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white group-hover:text-rose-400 transition-colors mt-6 group/cta"
                      >
                        <span>EXPLORE ALL ADVISORY</span>
                        <span className="text-rose-500 text-sm group-hover/cta:translate-x-1 transition-transform">
                          &rarr;
                        </span>
                      </Link>
                    </div>

                    {/* Right Columns */}
                    <div className="flex flex-col justify-between min-h-[350px] pl-2">
                      <span className="text-base xl:text-lg font-bold tracking-wider text-rose-500 uppercase block mb-4 font-sans">
                        CONSULTING PRACTICES
                      </span>
                      
                      <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3 flex-1">
                        <div className="flex flex-col gap-1">
                          {consultingCol1.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setActiveMenu(null)}
                                className="group/ind flex items-center gap-2.5 py-2 px-2.5 rounded-lg hover:bg-zinc-900/50 transition-colors"
                              >
                                <Icon className="w-4 h-4 text-rose-500 shrink-0 transition-transform duration-200 group-hover/ind:scale-110" />
                                <span className="block text-base xl:text-lg font-semibold text-white group-hover/ind:text-rose-400 transition-colors leading-snug truncate">
                                  {item.name}
                                </span>
                              </Link>
                            );
                          })}
                        </div>

                        <div className="flex flex-col gap-1 border-l border-zinc-900/80 pl-4">
                          {consultingCol2.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setActiveMenu(null)}
                                className="group/ind flex items-center gap-2.5 py-2 px-2.5 rounded-lg hover:bg-zinc-900/50 transition-colors"
                              >
                                <Icon className="w-4 h-4 text-rose-500 shrink-0 transition-transform duration-200 group-hover/ind:scale-110" />
                                <span className="block text-base xl:text-lg font-semibold text-white group-hover/ind:text-rose-400 transition-colors leading-snug truncate">
                                  {item.name}
                                </span>
                              </Link>
                            );
                          })}
                        </div>

                        <div className="flex flex-col gap-1 border-l border-zinc-900/80 pl-4">
                          {consultingCol3.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setActiveMenu(null)}
                                className="group/ind flex items-center gap-2.5 py-2 px-2.5 rounded-lg hover:bg-zinc-900/50 transition-colors"
                              >
                                <Icon className="w-4 h-4 text-rose-500 shrink-0 transition-transform duration-200 group-hover/ind:scale-110" />
                                <span className="block text-base xl:text-lg font-semibold text-white group-hover/ind:text-rose-400 transition-colors leading-snug truncate">
                                  {item.name}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {renderDropdownFooter()}

                  </div>
                </div>
              )}
            </div>

            {/* 4. Support Dropdown (w-[1200px] max-w-[95vw] - Same Width & Height!) */}
            <div onMouseEnter={() => setActiveMenu("support")}>
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "support" ? null : "support")}
                className={`flex items-center gap-1 xl:gap-1.5 px-2.5 xl:px-3 py-1.5 text-base xl:text-[17px] 2xl:text-[18px] font-semibold tracking-wide transition-colors ${
                  activeMenu === "support" ? "text-rose-500" : "text-white hover:text-rose-500"
                }`}
              >
                <span>Support</span>
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-300 ${
                    activeMenu === "support" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {activeMenu === "support" && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[1200px] max-w-[95vw] pointer-events-auto z-50">
                  <div className="animate-fadeIn bg-black border border-zinc-900 rounded-2xl pt-7 px-8 pb-5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.95)] grid grid-cols-[220px_1fr] xl:grid-cols-[280px_1fr] gap-x-6 xl:gap-x-8 gap-y-3 text-left relative">
                    <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-zinc-900 to-transparent pointer-events-none" />

                    {/* Left Callout Card */}
                    <div className="relative overflow-hidden rounded-2xl border border-zinc-800/90 p-6 flex flex-col justify-between min-h-[350px] h-[350px] group bg-[#09090C] shadow-2xl transition-all duration-500 hover:border-red-500/50 cursor-pointer">
                      <img
                        src="/webp/assets/wavebg/navbar/aboutdrop.webp"
                        alt="Mission Critical Support"
                        className="absolute inset-0 w-full h-full object-cover opacity-95 group-hover:opacity-70 group-hover:blur-md scale-100 group-hover:scale-105 transition-all duration-700 ease-out pointer-events-none"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent group-hover:bg-black/75 transition-all duration-500 pointer-events-none" />

                      <div className="relative z-10">
                        <h4 className="text-xl sm:text-2xl font-bold leading-snug text-white tracking-tight mb-2 font-sans drop-shadow-md">
                          Mission Critical <br /><span className="text-red-500">Support</span> Tiers
                        </h4>
                        <div className="w-10 h-[3px] bg-red-600 rounded-full my-3" />
                        
                        <div className="transition-all duration-500 ease-out max-h-0 opacity-0 group-hover:max-h-[140px] group-hover:opacity-100 overflow-hidden">
                          <p className="text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed pt-1">
                            Round-the-clock proactive monitoring, sub-15 minute P1 emergency response, and global desk triage.
                          </p>
                        </div>
                      </div>

                      <Link
                        href="/managed-services/it-support-services"
                        onClick={() => setActiveMenu(null)}
                        className="relative z-10 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white group-hover:text-rose-400 transition-colors mt-6 group/cta"
                      >
                        <span>EXPLORE ALL TIERS</span>
                        <span className="text-rose-500 text-sm group-hover/cta:translate-x-1 transition-transform">
                          &rarr;
                        </span>
                      </Link>
                    </div>

                    {/* Right Columns */}
                    <div className="flex flex-col justify-between min-h-[350px] pl-2">
                      <span className="text-base xl:text-lg font-bold tracking-wider text-rose-500 uppercase block mb-4 font-sans">
                        TECHNICAL SUPPORT OPERATIONS
                      </span>
                      
                      <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3 flex-1">
                        <div className="flex flex-col gap-1">
                          {supportCol1.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setActiveMenu(null)}
                                className="group/ind flex items-center gap-2.5 py-2 px-2.5 rounded-lg hover:bg-zinc-900/50 transition-colors"
                              >
                                <Icon className="w-4 h-4 text-rose-500 shrink-0 transition-transform duration-200 group-hover/ind:scale-110" />
                                <span className="block text-base xl:text-lg font-semibold text-white group-hover/ind:text-rose-400 transition-colors leading-snug truncate">
                                  {item.name}
                                </span>
                              </Link>
                            );
                          })}
                        </div>

                        <div className="flex flex-col gap-1 border-l border-zinc-900/80 pl-4">
                          {supportCol2.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setActiveMenu(null)}
                                className="group/ind flex items-center gap-2.5 py-2 px-2.5 rounded-lg hover:bg-zinc-900/50 transition-colors"
                              >
                                <Icon className="w-4 h-4 text-rose-500 shrink-0 transition-transform duration-200 group-hover/ind:scale-110" />
                                <span className="block text-base xl:text-lg font-semibold text-white group-hover/ind:text-rose-400 transition-colors leading-snug truncate">
                                  {item.name}
                                </span>
                              </Link>
                            );
                          })}
                        </div>

                        <div className="flex flex-col gap-1 border-l border-zinc-900/80 pl-4">
                          {supportCol3.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setActiveMenu(null)}
                                className="group/ind flex items-center gap-2.5 py-2 px-2.5 rounded-lg hover:bg-zinc-900/50 transition-colors"
                              >
                                <Icon className="w-4 h-4 text-rose-500 shrink-0 transition-transform duration-200 group-hover/ind:scale-110" />
                                <span className="block text-base xl:text-lg font-semibold text-white group-hover/ind:text-rose-400 transition-colors leading-snug truncate">
                                  {item.name}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {renderDropdownFooter()}

                  </div>
                </div>
              )}
            </div>

            {/* 5. By Size Dropdown (w-[1200px] max-w-[95vw] - Same Width & Height!) */}
            <div onMouseEnter={() => setActiveMenu("solutions")}>
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "solutions" ? null : "solutions")}
                className={`flex items-center gap-1 xl:gap-1.5 px-2.5 xl:px-3 py-1.5 text-base xl:text-[17px] 2xl:text-[18px] font-semibold tracking-wide transition-colors ${
                  activeMenu === "solutions" ? "text-rose-500" : "text-white hover:text-rose-500"
                }`}
              >
                <span>By Size</span>
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-300 ${
                    activeMenu === "solutions" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {activeMenu === "solutions" && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[1200px] max-w-[95vw] pointer-events-auto z-50">
                  <div className="animate-fadeIn bg-black border border-zinc-900 rounded-2xl pt-7 px-8 pb-5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.95)] grid grid-cols-[220px_1fr] xl:grid-cols-[280px_1fr] gap-x-6 xl:gap-x-8 gap-y-3 text-left relative">
                    <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-zinc-900 to-transparent pointer-events-none" />

                    {/* Left Callout Card */}
                    <div className="relative overflow-hidden rounded-2xl border border-zinc-800/90 p-6 flex flex-col justify-between min-h-[350px] h-[350px] group bg-[#09090C] shadow-2xl transition-all duration-500 hover:border-red-500/50 cursor-pointer">
                      <img
                        src="/webp/assets/wavebg/navbar/ecosystemdrop.webp"
                        alt="Scale Solutions"
                        className="absolute inset-0 w-full h-full object-cover opacity-95 group-hover:opacity-70 group-hover:blur-md scale-100 group-hover:scale-105 transition-all duration-700 ease-out pointer-events-none"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent group-hover:bg-black/75 transition-all duration-500 pointer-events-none" />

                      <div className="relative z-10">
                        <h4 className="text-xl sm:text-2xl font-bold leading-snug text-white tracking-tight mb-2 font-sans drop-shadow-md">
                          Tailored for <br /><span className="text-red-500">Your</span> Scale
                        </h4>
                        <div className="w-10 h-[3px] bg-red-600 rounded-full my-3" />
                        
                        <div className="transition-all duration-500 ease-out max-h-0 opacity-0 group-hover:max-h-[140px] group-hover:opacity-100 overflow-hidden">
                          <p className="text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed pt-1">
                            Right-sized technology management blueprints engineered for every stage of corporate growth.
                          </p>
                        </div>
                      </div>

                      <Link
                        href="/service-finder"
                        onClick={() => setActiveMenu(null)}
                        className="relative z-10 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white group-hover:text-rose-400 transition-colors mt-6 group/cta"
                      >
                        <span>EXPLORE ALL SOLUTIONS</span>
                        <span className="text-rose-500 text-sm group-hover/cta:translate-x-1 transition-transform">
                          &rarr;
                        </span>
                      </Link>
                    </div>

                    {/* Right Columns */}
                    <div className="flex flex-col justify-between min-h-[350px] pl-2">
                      <span className="text-base xl:text-lg font-bold tracking-wider text-rose-500 uppercase block mb-4 font-sans">
                        SOLUTIONS BY BUSINESS SIZE
                      </span>
                      
                      <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3 flex-1">
                        <div className="flex flex-col gap-1">
                          {solutionsCol1.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setActiveMenu(null)}
                                className="group/ind flex items-center gap-2.5 py-2 px-2.5 rounded-lg hover:bg-zinc-900/50 transition-colors"
                              >
                                <Icon className="w-4 h-4 text-rose-500 shrink-0 transition-transform duration-200 group-hover/ind:scale-110" />
                                <span className="block text-base xl:text-lg font-semibold text-white group-hover/ind:text-rose-400 transition-colors leading-snug truncate">
                                  {item.name}
                                </span>
                              </Link>
                            );
                          })}
                        </div>

                        <div className="flex flex-col gap-1 border-l border-zinc-900/80 pl-4">
                          {solutionsCol2.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setActiveMenu(null)}
                                className="group/ind flex items-center gap-2.5 py-2 px-2.5 rounded-lg hover:bg-zinc-900/50 transition-colors"
                              >
                                <Icon className="w-4 h-4 text-rose-500 shrink-0 transition-transform duration-200 group-hover/ind:scale-110" />
                                <span className="block text-base xl:text-lg font-semibold text-white group-hover/ind:text-rose-400 transition-colors leading-snug truncate">
                                  {item.name}
                                </span>
                              </Link>
                            );
                          })}
                        </div>

                        <div className="flex flex-col gap-1 border-l border-zinc-900/80 pl-4">
                          {solutionsCol3.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setActiveMenu(null)}
                                className="group/ind flex items-center gap-2.5 py-2 px-2.5 rounded-lg hover:bg-zinc-900/50 transition-colors"
                              >
                                <Icon className="w-4 h-4 text-rose-500 shrink-0 transition-transform duration-200 group-hover/ind:scale-110" />
                                <span className="block text-base xl:text-lg font-semibold text-white group-hover/ind:text-rose-400 transition-colors leading-snug truncate">
                                  {item.name}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {renderDropdownFooter()}

                  </div>
                </div>
              )}
            </div>

            {/* Direct Links with Prominent Semibold Typography */}
            <Link
              href="/how-we-work"
              onMouseEnter={() => setActiveMenu(null)}
              className="px-2.5 xl:px-3 py-1.5 text-base xl:text-[17px] 2xl:text-[18px] font-semibold text-white hover:text-rose-500 transition-colors"
            >
              How We Work
            </Link>

            <Link
              href="/service-level-agreements"
              onMouseEnter={() => setActiveMenu(null)}
              className="px-2.5 xl:px-3 py-1.5 text-base xl:text-[17px] 2xl:text-[18px] font-semibold text-white hover:text-rose-500 transition-colors"
            >
              SLAs
            </Link>

            <Link
              href="/about"
              onMouseEnter={() => setActiveMenu(null)}
              className="px-2.5 xl:px-3 py-1.5 text-base xl:text-[17px] 2xl:text-[18px] font-semibold text-white hover:text-rose-500 transition-colors"
            >
              About
            </Link>

          </nav>

          {/* Right CTA Action: Rounded Pill with Rose Accent / Glow */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/request-consultation"
              onMouseEnter={() => setActiveMenu(null)}
              className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-full border border-rose-600/70 bg-black/60 hover:bg-rose-600/20 text-white text-sm sm:text-base font-semibold transition-all duration-300 shadow-[0_0_15px_rgba(244,63,94,0.3)] hover:shadow-[0_0_25px_rgba(244,63,94,0.55)] flex items-center gap-1.5 group whitespace-nowrap"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 text-rose-500" />
            </Link>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-zinc-300 hover:text-white hover:bg-zinc-800/60 rounded-full transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </header>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-[64px] sm:top-[74px] z-40 bg-[#070709]/98 backdrop-blur-2xl flex flex-col p-5 sm:p-7 border-t border-zinc-800 pointer-events-auto animate-fadeIn overflow-y-auto">
          <div className="flex flex-col gap-4 max-w-lg mx-auto w-full pb-10">
            
            {/* Quick Action Tiles */}
            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <Link
                href="/service-finder"
                onClick={() => setMobileOpen(false)}
                className="p-3 text-center text-xs font-semibold rounded-xl bg-zinc-900 border border-zinc-800 text-white flex items-center justify-center gap-1.5 hover:border-zinc-700 transition-colors"
              >
                <Sliders size={13} className="text-brand-red" />
                <span>Service Finder</span>
              </Link>
              <Link
                href="/request-it-assessment"
                onClick={() => setMobileOpen(false)}
                className="p-3 text-center text-xs font-semibold rounded-xl bg-brand-red/15 border border-brand-red/30 text-brand-red flex items-center justify-center gap-1.5 hover:bg-brand-red/20 transition-colors"
              >
                <ShieldCheck size={13} />
                <span>Free Assessment</span>
              </Link>
            </div>

            {/* Accordion List with Semibold Viewable Text */}
            <div className="flex flex-col gap-1 border-t border-zinc-800/80 pt-3">
              
              {/* Managed Services Collapsible */}
              <div className="border-b border-zinc-800/70 pb-2">
                <button
                  type="button"
                  onClick={() => toggleMobileSection("services")}
                  className="w-full flex items-center justify-between py-2 text-base font-bold text-white uppercase tracking-wider"
                >
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-red" />
                    Managed Services
                  </span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${
                      mobileExpandedSection === "services" ? "rotate-180 text-brand-red" : "text-zinc-500"
                    }`}
                  />
                </button>
                {mobileExpandedSection === "services" && (
                  <div className="pl-3.5 py-2 space-y-2 border-l border-zinc-800 text-sm">
                    <Link
                      href="/managed-services"
                      onClick={() => setMobileOpen(false)}
                      className="block font-semibold text-brand-red hover:underline mb-1"
                    >
                      All Managed Services &rarr;
                    </Link>
                    {[...itAiServices, ...cloudInfraServices, ...securityDevOpsServices].map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block text-zinc-300 hover:text-white font-medium"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Industries Collapsible */}
              <div className="border-b border-zinc-800/70 pb-2">
                <button
                  type="button"
                  onClick={() => toggleMobileSection("industries")}
                  className="w-full flex items-center justify-between py-2 text-base font-bold text-white uppercase tracking-wider"
                >
                  <span>Industries</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${
                      mobileExpandedSection === "industries" ? "rotate-180 text-brand-red" : "text-zinc-500"
                    }`}
                  />
                </button>
                {mobileExpandedSection === "industries" && (
                  <div className="pl-3.5 py-2 space-y-2 border-l border-zinc-800 text-sm">
                    <Link
                      href="/case-studies"
                      onClick={() => setMobileOpen(false)}
                      className="block font-semibold text-brand-red hover:underline mb-1"
                    >
                      All Industry Sectors &rarr;
                    </Link>
                    {[...industriesCol1, ...industriesCol2, ...industriesCol3].map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block text-zinc-300 hover:text-white font-medium"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Consulting Collapsible */}
              <div className="border-b border-zinc-800/70 pb-2">
                <button
                  type="button"
                  onClick={() => toggleMobileSection("consulting")}
                  className="w-full flex items-center justify-between py-2 text-base font-bold text-white uppercase tracking-wider"
                >
                  <span>Technology Consulting</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${
                      mobileExpandedSection === "consulting" ? "rotate-180 text-brand-red" : "text-zinc-500"
                    }`}
                  />
                </button>
                {mobileExpandedSection === "consulting" && (
                  <div className="pl-3.5 py-2 space-y-2 border-l border-zinc-800 text-sm">
                    <Link
                      href="/request-consultation"
                      onClick={() => setMobileOpen(false)}
                      className="block font-semibold text-brand-red hover:underline mb-1"
                    >
                      Consulting Overview &rarr;
                    </Link>
                    {[...consultingCol1, ...consultingCol2, ...consultingCol3].map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block text-zinc-300 hover:text-white font-medium"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Technical Support Collapsible */}
              <div className="border-b border-zinc-800/70 pb-2">
                <button
                  type="button"
                  onClick={() => toggleMobileSection("support")}
                  className="w-full flex items-center justify-between py-2 text-base font-bold text-white uppercase tracking-wider"
                >
                  <span>Technical Support</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${
                      mobileExpandedSection === "support" ? "rotate-180 text-brand-red" : "text-zinc-500"
                    }`}
                  />
                </button>
                {mobileExpandedSection === "support" && (
                  <div className="pl-3.5 py-2 space-y-2 border-l border-zinc-800 text-sm">
                    <Link
                      href="/managed-services/it-support-services"
                      onClick={() => setMobileOpen(false)}
                      className="block font-semibold text-brand-red hover:underline mb-1"
                    >
                      Support Overview &rarr;
                    </Link>
                    {[...supportCol1, ...supportCol2, ...supportCol3].map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block text-zinc-300 hover:text-white font-medium"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* By Business Size Collapsible */}
              <div className="border-b border-zinc-800/70 pb-2">
                <button
                  type="button"
                  onClick={() => toggleMobileSection("solutions")}
                  className="w-full flex items-center justify-between py-2 text-base font-bold text-white uppercase tracking-wider"
                >
                  <span>Solutions By Size</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${
                      mobileExpandedSection === "solutions" ? "rotate-180 text-brand-red" : "text-zinc-500"
                    }`}
                  />
                </button>
                {mobileExpandedSection === "solutions" && (
                  <div className="pl-3.5 py-2 space-y-2 border-l border-zinc-800 text-sm">
                    {[...solutionsCol1, ...solutionsCol2, ...solutionsCol3].map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block text-zinc-300 hover:text-white font-medium"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Direct Links */}
              <Link
                href="/how-we-work"
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-semibold text-zinc-200 hover:text-brand-red border-b border-zinc-800/70"
              >
                How We Work
              </Link>

              <Link
                href="/service-level-agreements"
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-semibold text-zinc-200 hover:text-brand-red border-b border-zinc-800/70"
              >
                Service Level Agreements (SLAs)
              </Link>

              <Link
                href="/case-studies"
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-semibold text-zinc-200 hover:text-brand-red border-b border-zinc-800/70"
              >
                Case Studies
              </Link>

              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-semibold text-zinc-200 hover:text-brand-red border-b border-zinc-800/70"
              >
                About Devopstrio
              </Link>

              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-semibold text-zinc-200 hover:text-brand-red"
              >
                Contact & Global Offices
              </Link>

            </div>

            {/* Mobile CTA Button */}
            <div className="pt-2">
              <Link
                href="/request-consultation"
                onClick={() => setMobileOpen(false)}
                className="w-full py-3.5 px-4 rounded-full bg-gradient-to-r from-brand-red via-brand-red to-red-600 text-white text-center font-bold text-base block shadow-red-glow"
              >
                Schedule Consultation
              </Link>
            </div>

            {/* Mobile Contact & Social Footer */}
            <div className="mt-4 pt-4 border-t border-zinc-800/80 flex flex-col items-center gap-3">
              <div className="flex items-center gap-4 text-xs text-zinc-400">
                <a
                  href={`tel:${companyData.phone}`}
                  className="flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <PhoneCall size={13} className="text-brand-red" />
                  <span>{companyData.phoneDisplay}</span>
                </a>
                <span>|</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  24/7 Operations Active
                </span>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <a
                  href={companyData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full border border-zinc-800 bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white hover:border-brand-red/50 transition-colors"
                  title="LinkedIn"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61579126233218"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full border border-zinc-800 bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white hover:border-brand-red/50 transition-colors"
                  title="Facebook"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.instagram.com/devopstrio_offcl/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full border border-zinc-800 bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white hover:border-brand-red/50 transition-colors"
                  title="Instagram"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
}

export { Header };