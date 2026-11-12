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
  MonitorCheck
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

// Standardized 6 items for each dropdown with exact 3-word length & premium icons
const consultingMenuItems = [
  { name: "Cloud Architecture Strategy", href: "/managed-services/managed-cloud", icon: Cloud },
  { name: "Infrastructure Health Audit", href: "/request-it-assessment", icon: Server },
  { name: "DevOps Modernization Roadmap", href: "/managed-services/managed-devops", icon: Terminal },
  { name: "Cybersecurity Risk Assessment", href: "/managed-services/managed-cybersecurity", icon: ShieldCheck },
  { name: "FinOps Cost Optimization", href: "/managed-services/managed-finops", icon: Coins },
  { name: "Executive vCIO Advisory", href: "/request-consultation", icon: Briefcase },
];

const supportMenuItems = [
  { name: "Technical Support Tiers", href: "/managed-services/it-support-services", icon: Layers },
  { name: "Remote Helpdesk Support", href: "/managed-services/it-support-services", icon: Headphones },
  { name: "Onsite Engineering Support", href: "/managed-services/outsourced-it-support", icon: Wrench },
  { name: "Incident Outage Triage", href: "/service-level-agreements", icon: AlertTriangle },
  { name: "Automated System Patching", href: "/managed-services/server-management", icon: RefreshCw },
  { name: "Disaster Recovery Support", href: "/managed-services/backup-disaster-recovery", icon: LifeBuoy },
];

const industryMenuItems = [
  { name: "Banking Financial Services", href: "/case-studies", icon: Landmark },
  { name: "Healthcare Life Sciences", href: "/case-studies", icon: HeartPulse },
  { name: "Retail Ecommerce Platforms", href: "/case-studies", icon: ShoppingBag },
  { name: "Manufacturing Logistics Networks", href: "/case-studies", icon: Factory },
  { name: "Professional Legal Services", href: "/case-studies", icon: Scale },
  { name: "Software Technology Platforms", href: "/case-studies", icon: Code2 },
];

const solutionsBySizeMenuItems = [
  { name: "Early Stage Startups", href: "/service-finder", icon: Zap },
  { name: "Small Medium Enterprises", href: "/service-finder", icon: Building2 },
  { name: "Mid Market Scale", href: "/service-finder", icon: TrendingUp },
  { name: "Global Enterprise Operations", href: "/service-finder", icon: Globe },
  { name: "Interactive Service Finder", href: "/service-finder", icon: Sliders },
  { name: "Guaranteed Uptime SLAs", href: "/service-level-agreements", icon: Clock },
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
              ? "border-zinc-800 bg-[#070709]/95 backdrop-blur-xl shadow-[0_20px_45px_rgba(0,0,0,0.75)] py-2 sm:py-2.5 px-3.5 sm:px-6"
              : "border-zinc-800/60 bg-[#070709]/80 backdrop-blur-xl shadow-[0_12px_35px_rgba(0,0,0,0.5)] py-2 sm:py-3 px-3.5 sm:px-6"
          } text-white flex items-center justify-between`}
        >
          {/* Logo near brand name write Devopstrio and use this logo image and brand name */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group shrink-0"
            onMouseEnter={() => setActiveMenu(null)}
          >
            <div className="relative w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center">
              <Image
                src="/logo/logo.webp"
                alt="Devopstrio logo"
                width={36}
                height={36}
                className="w-8 h-8 sm:w-9 sm:h-9 object-contain transition-transform duration-300 group-hover:scale-105"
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

          {/* Desktop Navigation Links */}
          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-1 2xl:gap-2">
            
            {/* Managed Services Dropdown (MegaMenu) */}
            <div onMouseEnter={() => setActiveMenu("services")}>
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "services" ? null : "services")}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold tracking-wide transition-colors rounded-full ${
                  activeMenu === "services"
                    ? "text-brand-red bg-zinc-900/60"
                    : "text-zinc-200 hover:text-white hover:bg-zinc-800/40"
                }`}
              >
                <span>Managed Services</span>
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-300 ${
                    activeMenu === "services" ? "rotate-180 text-brand-red" : ""
                  }`}
                />
              </button>

              {activeMenu === "services" && (
                <MegaMenu onClose={() => setActiveMenu(null)} />
              )}
            </div>

            {/* Consulting Dropdown (Uniform dimensions: w-[420px] h-[390px]) */}
            <div className="relative" onMouseEnter={() => setActiveMenu("consulting")}>
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "consulting" ? null : "consulting")}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold tracking-wide transition-colors rounded-full ${
                  activeMenu === "consulting"
                    ? "text-brand-red bg-zinc-900/60"
                    : "text-zinc-200 hover:text-white hover:bg-zinc-800/40"
                }`}
              >
                <span>Consulting</span>
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-300 ${
                    activeMenu === "consulting" ? "rotate-180 text-brand-red" : ""
                  }`}
                />
              </button>

              {activeMenu === "consulting" && (
                <div className="absolute top-full mt-3.5 left-1/2 -translate-x-1/2 w-[420px] pointer-events-auto z-50">
                  <div className="animate-fadeIn bg-[#070709] border border-zinc-800/80 rounded-3xl p-5 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.95)] relative overflow-hidden flex flex-col justify-between h-[390px]">
                    <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-brand-red/60 to-transparent pointer-events-none" />
                    
                    {/* Header */}
                    <div className="px-2 pb-2.5 border-b border-zinc-800/80 flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-brand-red font-sans">
                        Technology Consulting
                      </span>
                      <Link
                        href="/request-consultation"
                        onClick={() => setActiveMenu(null)}
                        className="text-xs font-medium text-zinc-400 hover:text-white flex items-center gap-1 transition-colors"
                      >
                        <span>All Advisory</span>
                        <ArrowUpRight size={13} />
                      </Link>
                    </div>

                    {/* Uniform 6 Items with Icons */}
                    <div className="flex flex-col gap-1 py-1">
                      {consultingMenuItems.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setActiveMenu(null)}
                            className="group flex items-center justify-between py-2 px-3 rounded-xl hover:bg-zinc-900/60 transition-colors"
                          >
                            <div className="flex items-center gap-2.5 truncate">
                              <Icon className="w-4 h-4 text-brand-red shrink-0 transition-transform duration-200 group-hover:scale-110" />
                              <span className="text-[13px] font-semibold text-zinc-200 group-hover:text-white transition-colors truncate">
                                {item.name}
                              </span>
                            </div>
                            <ArrowRight
                              size={13}
                              className="text-brand-red opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0 ml-2"
                            />
                          </Link>
                        );
                      })}
                    </div>

                    {/* Standardized Dropdown Footer */}
                    <div className="border-t border-zinc-800/80 pt-2.5 px-2 flex items-center justify-between text-xs">
                      <span className="text-zinc-400 font-medium">Need executive guidance?</span>
                      <Link
                        href="/request-consultation"
                        onClick={() => setActiveMenu(null)}
                        className="text-brand-red hover:text-brand-red-hover font-semibold flex items-center gap-1 transition-colors"
                      >
                        <span>Book Consultation</span>
                        <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Support Dropdown (Uniform dimensions: w-[420px] h-[390px]) */}
            <div className="relative" onMouseEnter={() => setActiveMenu("support")}>
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "support" ? null : "support")}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold tracking-wide transition-colors rounded-full ${
                  activeMenu === "support"
                    ? "text-brand-red bg-zinc-900/60"
                    : "text-zinc-200 hover:text-white hover:bg-zinc-800/40"
                }`}
              >
                <span>Support</span>
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-300 ${
                    activeMenu === "support" ? "rotate-180 text-brand-red" : ""
                  }`}
                />
              </button>

              {activeMenu === "support" && (
                <div className="absolute top-full mt-3.5 left-1/2 -translate-x-1/2 w-[420px] pointer-events-auto z-50">
                  <div className="animate-fadeIn bg-[#070709] border border-zinc-800/80 rounded-3xl p-5 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.95)] relative overflow-hidden flex flex-col justify-between h-[390px]">
                    <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-brand-red/60 to-transparent pointer-events-none" />
                    
                    {/* Header */}
                    <div className="px-2 pb-2.5 border-b border-zinc-800/80 flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-brand-red font-sans">
                        Technical Support Operations
                      </span>
                      <Link
                        href="/managed-services/it-support-services"
                        onClick={() => setActiveMenu(null)}
                        className="text-xs font-medium text-zinc-400 hover:text-white flex items-center gap-1 transition-colors"
                      >
                        <span>All Tiers</span>
                        <ArrowUpRight size={13} />
                      </Link>
                    </div>

                    {/* Uniform 6 Items with Icons */}
                    <div className="flex flex-col gap-1 py-1">
                      {supportMenuItems.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setActiveMenu(null)}
                            className="group flex items-center justify-between py-2 px-3 rounded-xl hover:bg-zinc-900/60 transition-colors"
                          >
                            <div className="flex items-center gap-2.5 truncate">
                              <Icon className="w-4 h-4 text-brand-red shrink-0 transition-transform duration-200 group-hover:scale-110" />
                              <span className="text-[13px] font-semibold text-zinc-200 group-hover:text-white transition-colors truncate">
                                {item.name}
                              </span>
                            </div>
                            <ArrowRight
                              size={13}
                              className="text-brand-red opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0 ml-2"
                            />
                          </Link>
                        );
                      })}
                    </div>

                    {/* Standardized Dropdown Footer */}
                    <div className="border-t border-zinc-800/80 pt-2.5 px-2 flex items-center justify-between text-xs">
                      <span className="text-zinc-400 font-medium">Critical P1 incident?</span>
                      <a
                        href={`tel:${companyData.phone}`}
                        className="text-brand-red hover:text-brand-red-hover font-semibold flex items-center gap-1 transition-colors"
                      >
                        <span>Call 24/7 Desk</span>
                        <ArrowRight size={12} />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Industries Dropdown (Uniform dimensions: w-[420px] h-[390px]) */}
            <div className="relative" onMouseEnter={() => setActiveMenu("industries")}>
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "industries" ? null : "industries")}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold tracking-wide transition-colors rounded-full ${
                  activeMenu === "industries"
                    ? "text-brand-red bg-zinc-900/60"
                    : "text-zinc-200 hover:text-white hover:bg-zinc-800/40"
                }`}
              >
                <span>Industries</span>
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-300 ${
                    activeMenu === "industries" ? "rotate-180 text-brand-red" : ""
                  }`}
                />
              </button>

              {activeMenu === "industries" && (
                <div className="absolute top-full mt-3.5 left-1/2 -translate-x-1/2 w-[420px] pointer-events-auto z-50">
                  <div className="animate-fadeIn bg-[#070709] border border-zinc-800/80 rounded-3xl p-5 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.95)] relative overflow-hidden flex flex-col justify-between h-[390px]">
                    <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-brand-red/60 to-transparent pointer-events-none" />
                    
                    {/* Header */}
                    <div className="px-2 pb-2.5 border-b border-zinc-800/80 flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-brand-red font-sans">
                        Target Industry Sectors
                      </span>
                      <Link
                        href="/case-studies"
                        onClick={() => setActiveMenu(null)}
                        className="text-xs font-medium text-zinc-400 hover:text-white flex items-center gap-1 transition-colors"
                      >
                        <span>All Sectors</span>
                        <ArrowUpRight size={13} />
                      </Link>
                    </div>

                    {/* Uniform 6 Items with Icons */}
                    <div className="flex flex-col gap-1 py-1">
                      {industryMenuItems.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setActiveMenu(null)}
                            className="group flex items-center justify-between py-2 px-3 rounded-xl hover:bg-zinc-900/60 transition-colors"
                          >
                            <div className="flex items-center gap-2.5 truncate">
                              <Icon className="w-4 h-4 text-brand-red shrink-0 transition-transform duration-200 group-hover:scale-110" />
                              <span className="text-[13px] font-semibold text-zinc-200 group-hover:text-white transition-colors truncate">
                                {item.name}
                              </span>
                            </div>
                            <ArrowRight
                              size={13}
                              className="text-brand-red opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0 ml-2"
                            />
                          </Link>
                        );
                      })}
                    </div>

                    {/* Standardized Dropdown Footer */}
                    <div className="border-t border-zinc-800/80 pt-2.5 px-2 flex items-center justify-between text-xs">
                      <span className="text-zinc-400 font-medium">Compliance-driven IT?</span>
                      <Link
                        href="/case-studies"
                        onClick={() => setActiveMenu(null)}
                        className="text-brand-red hover:text-brand-red-hover font-semibold flex items-center gap-1 transition-colors"
                      >
                        <span>View Case Studies</span>
                        <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* By Size Dropdown (Uniform dimensions: w-[420px] h-[390px]) */}
            <div className="relative" onMouseEnter={() => setActiveMenu("solutions")}>
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "solutions" ? null : "solutions")}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold tracking-wide transition-colors rounded-full ${
                  activeMenu === "solutions"
                    ? "text-brand-red bg-zinc-900/60"
                    : "text-zinc-200 hover:text-white hover:bg-zinc-800/40"
                }`}
              >
                <span>By Size</span>
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-300 ${
                    activeMenu === "solutions" ? "rotate-180 text-brand-red" : ""
                  }`}
                />
              </button>

              {activeMenu === "solutions" && (
                <div className="absolute top-full mt-3.5 left-1/2 -translate-x-1/2 w-[420px] pointer-events-auto z-50">
                  <div className="animate-fadeIn bg-[#070709] border border-zinc-800/80 rounded-3xl p-5 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.95)] relative overflow-hidden flex flex-col justify-between h-[390px]">
                    <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-brand-red/60 to-transparent pointer-events-none" />
                    
                    {/* Header */}
                    <div className="px-2 pb-2.5 border-b border-zinc-800/80 flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-brand-red font-sans">
                        Solutions by Business Size
                      </span>
                      <Link
                        href="/service-finder"
                        onClick={() => setActiveMenu(null)}
                        className="text-xs font-medium text-zinc-400 hover:text-white flex items-center gap-1 transition-colors"
                      >
                        <span>Stack Qualifier</span>
                        <ArrowUpRight size={13} />
                      </Link>
                    </div>

                    {/* Uniform 6 Items with Icons */}
                    <div className="flex flex-col gap-1 py-1">
                      {solutionsBySizeMenuItems.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setActiveMenu(null)}
                            className="group flex items-center justify-between py-2 px-3 rounded-xl hover:bg-zinc-900/60 transition-colors"
                          >
                            <div className="flex items-center gap-2.5 truncate">
                              <Icon className="w-4 h-4 text-brand-red shrink-0 transition-transform duration-200 group-hover:scale-110" />
                              <span className="text-[13px] font-semibold text-zinc-200 group-hover:text-white transition-colors truncate">
                                {item.name}
                              </span>
                            </div>
                            <ArrowRight
                              size={13}
                              className="text-brand-red opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0 ml-2"
                            />
                          </Link>
                        );
                      })}
                    </div>

                    {/* Standardized Dropdown Footer */}
                    <div className="border-t border-zinc-800/80 pt-2.5 px-2 flex items-center justify-between text-xs">
                      <span className="text-zinc-400 font-medium">Evaluate monthly pricing?</span>
                      <Link
                        href="/service-finder"
                        onClick={() => setActiveMenu(null)}
                        className="text-brand-red hover:text-brand-red-hover font-semibold flex items-center gap-1 transition-colors"
                      >
                        <span>Calculate Cost</span>
                        <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Direct Links */}
            <Link
              href="/how-we-work"
              onMouseEnter={() => setActiveMenu(null)}
              className="px-3 py-1.5 text-sm font-semibold text-zinc-200 hover:text-white hover:bg-zinc-800/40 rounded-full transition-colors"
            >
              How We Work
            </Link>

            <Link
              href="/service-level-agreements"
              onMouseEnter={() => setActiveMenu(null)}
              className="px-3 py-1.5 text-sm font-semibold text-zinc-200 hover:text-white hover:bg-zinc-800/40 rounded-full transition-colors"
            >
              SLAs
            </Link>

            <Link
              href="/about"
              onMouseEnter={() => setActiveMenu(null)}
              className="px-3 py-1.5 text-sm font-semibold text-zinc-200 hover:text-white hover:bg-zinc-800/40 rounded-full transition-colors"
            >
              About
            </Link>

          </nav>

          {/* Right CTAs */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Service Finder Button (Desktop) */}
            <Link
              href="/service-finder"
              onMouseEnter={() => setActiveMenu(null)}
              className="hidden 2xl:inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-full border border-zinc-800 hover:border-zinc-700 bg-zinc-900/60 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-all"
            >
              <Sliders size={13} className="text-brand-red" />
              <span>Service Finder</span>
            </Link>

            {/* Talk to an Expert / Consultation Pill CTA */}
            <Link
              href="/request-consultation"
              onMouseEnter={() => setActiveMenu(null)}
              className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-gradient-to-r from-brand-red via-brand-red to-red-600 hover:from-brand-red-hover hover:to-brand-red text-white text-xs sm:text-sm font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(227,38,54,0.35)] hover:shadow-[0_0_30px_rgba(227,38,54,0.55)] flex items-center gap-1.5 group whitespace-nowrap"
            >
              <span>Talk to an Expert</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden p-2 text-zinc-300 hover:text-white hover:bg-zinc-800/60 rounded-full transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </header>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden fixed inset-0 top-[64px] sm:top-[74px] z-40 bg-[#070709]/98 backdrop-blur-2xl flex flex-col p-5 sm:p-7 border-t border-zinc-800 pointer-events-auto animate-fadeIn overflow-y-auto">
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

            {/* Accordion List */}
            <div className="flex flex-col gap-1 border-t border-zinc-800/80 pt-3">
              
              {/* Managed Services Collapsible */}
              <div className="border-b border-zinc-800/70 pb-2">
                <button
                  type="button"
                  onClick={() => toggleMobileSection("services")}
                  className="w-full flex items-center justify-between py-2 text-sm font-bold text-white uppercase tracking-wider"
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
                  <div className="pl-3.5 py-2 space-y-2 border-l border-zinc-800 text-xs">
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
                        className="block text-zinc-300 hover:text-white"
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
                  className="w-full flex items-center justify-between py-2 text-sm font-bold text-white uppercase tracking-wider"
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
                  <div className="pl-3.5 py-2 space-y-2 border-l border-zinc-800 text-xs">
                    <Link
                      href="/request-consultation"
                      onClick={() => setMobileOpen(false)}
                      className="block font-semibold text-brand-red hover:underline mb-1"
                    >
                      Consulting Overview &rarr;
                    </Link>
                    {consultingMenuItems.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block text-zinc-300 hover:text-white"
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
                  className="w-full flex items-center justify-between py-2 text-sm font-bold text-white uppercase tracking-wider"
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
                  <div className="pl-3.5 py-2 space-y-2 border-l border-zinc-800 text-xs">
                    <Link
                      href="/managed-services/it-support-services"
                      onClick={() => setMobileOpen(false)}
                      className="block font-semibold text-brand-red hover:underline mb-1"
                    >
                      Support Overview &rarr;
                    </Link>
                    {supportMenuItems.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block text-zinc-300 hover:text-white"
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
                  className="w-full flex items-center justify-between py-2 text-sm font-bold text-white uppercase tracking-wider"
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
                  <div className="pl-3.5 py-2 space-y-2 border-l border-zinc-800 text-xs">
                    <Link
                      href="/case-studies"
                      onClick={() => setMobileOpen(false)}
                      className="block font-semibold text-brand-red hover:underline mb-1"
                    >
                      All Industry Sectors &rarr;
                    </Link>
                    {industryMenuItems.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block text-zinc-300 hover:text-white"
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
                  className="w-full flex items-center justify-between py-2 text-sm font-bold text-white uppercase tracking-wider"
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
                  <div className="pl-3.5 py-2 space-y-2 border-l border-zinc-800 text-xs">
                    {solutionsBySizeMenuItems.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block text-zinc-300 hover:text-white"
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
                className="py-2.5 text-sm font-semibold text-zinc-200 hover:text-brand-red border-b border-zinc-800/70"
              >
                How We Work
              </Link>

              <Link
                href="/service-level-agreements"
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-sm font-semibold text-zinc-200 hover:text-brand-red border-b border-zinc-800/70"
              >
                Service Level Agreements (SLAs)
              </Link>

              <Link
                href="/case-studies"
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-sm font-semibold text-zinc-200 hover:text-brand-red border-b border-zinc-800/70"
              >
                Case Studies
              </Link>

              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-sm font-semibold text-zinc-200 hover:text-brand-red border-b border-zinc-800/70"
              >
                About Devopstrio
              </Link>

              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-sm font-semibold text-zinc-200 hover:text-brand-red"
              >
                Contact & Global Offices
              </Link>

            </div>

            {/* Mobile CTA Button */}
            <div className="pt-2">
              <Link
                href="/request-consultation"
                onClick={() => setMobileOpen(false)}
                className="w-full py-3.5 px-4 rounded-full bg-gradient-to-r from-brand-red via-brand-red to-red-600 text-white text-center font-bold text-sm block shadow-red-glow"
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