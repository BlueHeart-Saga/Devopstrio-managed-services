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
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  ExternalLink
} from "lucide-react";
import { 
  MegaMenu, 
  servicesCol1, 
  servicesCol2, 
  servicesCol3, 
  servicesCol4,
  servicesColumns, 
  solutionsColumns, 
  industriesColumns 
} from "./MegaMenu";
import { companyData } from "@/data/companyData";

export default function Header() {
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const [activeMenu, setActiveMenu] = useState<"services" | "solutions" | "industries" | "insights" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Track scroll state for subtle shadow enhancement
  useEffect(() => {
    if (!mounted) return;
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mounted]);

  // Close menus on route change
  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  // Handle ESC key to dismiss menus
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Lock body scroll when mobile menu is open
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

  // Smooth hover intent with debounce
  const handleMouseEnter = (menu: "services" | "solutions" | "industries" | "insights") => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setActiveMenu(menu);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 150);
  };

  const toggleMobileAccordion = (key: string) => {
    setMobileExpanded((prev) => (prev === key ? null : key));
  };

  if (!mounted) {
    return (
      <header className="sticky top-0 z-50 w-full h-20 lg:h-[78px] bg-black/50 backdrop-blur-xl border-b border-white/[0.08]" />
    );
  }

  return (
    <>
      {/* Dimmed backdrop when mega menu is active */}
      <div
        aria-hidden="true"
        onClick={() => setActiveMenu(null)}
        className={`fixed inset-0 top-20 lg:top-[78px] bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          activeMenu ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Main Sticky Glass Theme Navbar */}
      <header
        ref={navContainerRef}
        onMouseLeave={handleMouseLeave}
        className={`sticky top-0 z-50 w-full transition-all duration-300 border-b ${
          scrolled 
            ? "bg-black/80 backdrop-blur-2xl border-white/[0.12] shadow-[0_10px_40px_rgba(0,0,0,0.6)]" 
            : "bg-black/50 backdrop-blur-xl border-white/[0.08] shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 lg:h-[78px] flex items-center justify-between">
          
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={() => setActiveMenu(null)}
            className="flex items-center gap-3 sm:gap-3.5 group shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-lg p-1"
            aria-label="Devopstrio Home"
          >
            <div className="relative w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center">
              <Image
                src="/logo/logo.webp"
                alt="Devopstrio Logo"
                width={48}
                height={48}
                className="w-11 h-11 sm:w-12 sm:h-12 object-contain transition-transform duration-300 group-hover:scale-105 filter drop-shadow-[0_0_12px_rgba(255,255,255,0.15)]"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-semibold tracking-tight text-white leading-none group-hover:text-zinc-100 transition-colors drop-shadow-[0_2px_10px_rgba(255,255,255,0.1)]">
                Devopstrio
              </span>
              <span className="text-[10.5px] sm:text-[11.5px] font-light text-white tracking-[0.18em] uppercase mt-1 sm:mt-1.5">
                Managed Services
              </span>
            </div>
          </Link>

          {/* Desktop Primary Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1 xl:gap-2">
            
            {/* 1. Services */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter("services")}
            >
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "services" ? null : "services")}
                aria-expanded={activeMenu === "services"}
                aria-haspopup="true"
                className={`relative flex items-center gap-1.5 px-3 py-2 text-[15px] font-normal rounded-lg transition-all duration-200 group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-red-500 ${
                  activeMenu === "services"
                    ? "text-white"
                    : "text-zinc-300 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeMenu === "services" ? "rotate-180 text-red-500" : "text-zinc-400 group-hover:text-zinc-200"
                  }`}
                />
                {/* Clean Bottom Hover / Active Glow Indicator */}
                <span
                  className={`absolute bottom-0 inset-x-2 h-[2px] rounded-full transition-all duration-200 ${
                    activeMenu === "services"
                      ? "bg-red-500 opacity-100 shadow-[0_0_10px_rgba(239,68,68,0.9)]"
                      : "bg-red-500/80 opacity-0 group-hover:opacity-100 shadow-[0_0_8px_rgba(239,68,68,0.7)]"
                  }`}
                />
              </button>
            </div>

            {/* 2. Solutions */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter("solutions")}
            >
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "solutions" ? null : "solutions")}
                aria-expanded={activeMenu === "solutions"}
                aria-haspopup="true"
                className={`relative flex items-center gap-1.5 px-3 py-2 text-[15px] font-normal rounded-lg transition-all duration-200 group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-red-500 ${
                  activeMenu === "solutions"
                    ? "text-white"
                    : "text-zinc-300 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeMenu === "solutions" ? "rotate-180 text-red-500" : "text-zinc-400 group-hover:text-zinc-200"
                  }`}
                />
                <span
                  className={`absolute bottom-0 inset-x-2 h-[2px] rounded-full transition-all duration-200 ${
                    activeMenu === "solutions"
                      ? "bg-red-500 opacity-100 shadow-[0_0_10px_rgba(239,68,68,0.9)]"
                      : "bg-red-500/80 opacity-0 group-hover:opacity-100 shadow-[0_0_8px_rgba(239,68,68,0.7)]"
                  }`}
                />
              </button>
            </div>

            {/* 3. Industries */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter("industries")}
            >
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "industries" ? null : "industries")}
                aria-expanded={activeMenu === "industries"}
                aria-haspopup="true"
                className={`relative flex items-center gap-1.5 px-3 py-2 text-[15px] font-normal rounded-lg transition-all duration-200 group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-red-500 ${
                  activeMenu === "industries"
                    ? "text-white"
                    : "text-zinc-300 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                <span>Industries</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeMenu === "industries" ? "rotate-180 text-red-500" : "text-zinc-400 group-hover:text-zinc-200"
                  }`}
                />
                <span
                  className={`absolute bottom-0 inset-x-2 h-[2px] rounded-full transition-all duration-200 ${
                    activeMenu === "industries"
                      ? "bg-red-500 opacity-100 shadow-[0_0_10px_rgba(239,68,68,0.9)]"
                      : "bg-red-500/80 opacity-0 group-hover:opacity-100 shadow-[0_0_8px_rgba(239,68,68,0.7)]"
                  }`}
                />
              </button>
            </div>


            {/* 5. Pricing (Direct Link) */}
            <Link
              href="/pricing"
              onClick={() => setActiveMenu(null)}
              className={`relative flex items-center px-3 py-2 text-[15px] font-normal rounded-lg transition-all duration-200 group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-red-500 ${
                pathname === "/pricing" || pathname.startsWith("/pricing/")
                  ? "text-white font-medium"
                  : "text-zinc-300 hover:text-white hover:bg-white/[0.04]"
              }`}
            >
              <span>Pricing</span>
              <span
                className={`absolute bottom-0 inset-x-2 h-[2px] rounded-full transition-all duration-200 ${
                  pathname === "/pricing" || pathname.startsWith("/pricing/")
                    ? "bg-red-500 opacity-100 shadow-[0_0_10px_rgba(239,68,68,0.9)]"
                    : "bg-red-500/80 opacity-0 group-hover:opacity-100 shadow-[0_0_8px_rgba(239,68,68,0.7)]"
                }`}
              />
            </Link>

            {/* 6. Insights */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter("insights")}
            >
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "insights" ? null : "insights")}
                aria-expanded={activeMenu === "insights"}
                aria-haspopup="true"
                className={`relative flex items-center gap-1.5 px-3 py-2 text-[15px] font-normal rounded-lg transition-all duration-200 group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-red-500 ${
                  activeMenu === "insights" || pathname === "/insights" || pathname.startsWith("/insights/")
                    ? "text-white font-medium"
                    : "text-zinc-300 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                <span>Insights</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeMenu === "insights" ? "rotate-180 text-red-500" : "text-zinc-400 group-hover:text-zinc-200"
                  }`}
                />
                <span
                  className={`absolute bottom-0 inset-x-2 h-[2px] rounded-full transition-all duration-200 ${
                    activeMenu === "insights" || pathname === "/insights" || pathname.startsWith("/insights/")
                      ? "bg-red-500 opacity-100 shadow-[0_0_10px_rgba(239,68,68,0.9)]"
                      : "bg-red-500/80 opacity-0 group-hover:opacity-100 shadow-[0_0_8px_rgba(239,68,68,0.7)]"
                  }`}
                />
              </button>
            </div>

            {/* 7. About Us (Direct Link) */}
            <Link
              href="/about"
              onClick={() => setActiveMenu(null)}
              className={`relative flex items-center px-3 py-2 text-[15px] font-normal rounded-lg transition-all duration-200 group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-red-500 ${
                pathname === "/about"
                  ? "text-white font-medium"
                  : "text-zinc-300 hover:text-white hover:bg-white/[0.04]"
              }`}
            >
              <span>About Us</span>
              <span
                className={`absolute bottom-0 inset-x-2 h-[2px] rounded-full transition-all duration-200 ${
                  pathname === "/about"
                    ? "bg-red-500 opacity-100 shadow-[0_0_10px_rgba(239,68,68,0.9)]"
                    : "bg-red-500/80 opacity-0 group-hover:opacity-100 shadow-[0_0_8px_rgba(239,68,68,0.7)]"
                }`}
              />
            </Link>

            {/* 6. Contact Us (Direct Link) */}
            <Link
              href="/contact"
              onClick={() => setActiveMenu(null)}
              className={`relative flex items-center px-3 py-2 text-[15px] font-normal rounded-lg transition-all duration-200 group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-red-500 ${
                pathname === "/contact"
                  ? "text-white font-medium"
                  : "text-zinc-300 hover:text-white hover:bg-white/[0.04]"
              }`}
            >
              <span>Contact Us</span>
              <span
                className={`absolute bottom-0 inset-x-2 h-[2px] rounded-full transition-all duration-200 ${
                  pathname === "/contact"
                    ? "bg-red-500 opacity-100 shadow-[0_0_10px_rgba(239,68,68,0.9)]"
                    : "bg-red-500/80 opacity-0 group-hover:opacity-100 shadow-[0_0_8px_rgba(239,68,68,0.7)]"
                }`}
              />
            </Link>
          </nav>

          {/* Right Action: Red Glass CTA Button */}
          <div className="flex items-center gap-3">
            <Link
              href="/request-consultation"
              className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-medium text-xs sm:text-sm px-4 py-2 rounded-xl shadow-[0_0_20px_rgba(239,68,68,0.35)] hover:shadow-[0_0_30px_rgba(239,68,68,0.55)] border border-red-400/30 transition-all duration-200 group active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <span>Talk to an IT Expert</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2.5 rounded-xl text-zinc-200 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Full-Width Mega Menus Container */}
        {activeMenu && (
          <div onMouseEnter={() => handleMouseEnter(activeMenu)}>
            <MegaMenu type={activeMenu} onClose={() => setActiveMenu(null)} />
          </div>
        )}
      </header>

      {/* Mobile Drawer (Accordion-Based Glass Theme) */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-all duration-300 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Dark backdrop */}
        <div
          className="absolute inset-0 bg-black/75 backdrop-blur-md"
          onClick={() => setMobileOpen(false)}
        />

        {/* Slide-over panel */}
        <div
          className={`absolute inset-y-0 right-0 w-full max-w-sm sm:max-w-md bg-zinc-950/95 backdrop-blur-2xl border-l border-white/[0.1] text-white shadow-2xl flex flex-col justify-between overflow-y-auto transform transition-transform duration-300 ease-in-out ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Mobile Header */}
          <div className="p-5 border-b border-white/[0.08] flex items-center justify-between">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3"
            >
              <Image
                src="/logo/logo.webp"
                alt="Devopstrio Logo"
                width={44}
                height={44}
                className="w-10 h-10 object-contain"
              />
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-semibold tracking-tight text-white leading-none">
                  Devopstrio
                </span>
                <span className="text-[10.5px] sm:text-[11px] font-light text-white tracking-[0.18em] uppercase mt-1">
                  Managed Services
                </span>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-white/[0.08] transition-colors"
              aria-label="Close navigation"
            >
              <X size={22} />
            </button>
          </div>

          {/* Accordion Navigation Links */}
          <div className="flex-1 overflow-y-auto px-5 py-4 divide-y divide-white/[0.06]">
            
            {/* 1. Services Accordion */}
            <div className="py-2.5">
              <button
                type="button"
                onClick={() => toggleMobileAccordion("services")}
                className="w-full flex items-center justify-between py-2 text-base font-bold text-white hover:text-red-400 transition-colors"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 text-zinc-400 transition-transform duration-200 ${
                    mobileExpanded === "services" ? "rotate-180 text-red-500" : ""
                  }`}
                />
              </button>
              {mobileExpanded === "services" && (
                <div className="pt-2 pb-3 space-y-4 pl-2">
                  {/* Col 1 */}
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-red-400 block mb-1.5">
                      {servicesCol1.title}
                    </span>
                    <div className="space-y-1 pl-2 border-l border-white/[0.1]">
                      {servicesCol1.links.map((link) => (
                        <Link
                          key={link.name}
                          href={link.href}
                          onClick={() => setMobileOpen(false)}
                          className="block py-1.5 px-2 rounded-lg text-sm font-normal text-zinc-300 hover:text-white hover:bg-white/[0.05] transition-colors"
                        >
                          {link.name}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Col 2 */}
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-red-400 block mb-1.5">
                      {servicesCol2.title}
                    </span>
                    <div className="space-y-1 pl-2 border-l border-white/[0.1]">
                      {servicesCol2.links.map((link) => (
                        <Link
                          key={link.name}
                          href={link.href}
                          onClick={() => setMobileOpen(false)}
                          className="block py-1.5 px-2 rounded-lg text-sm font-normal text-zinc-300 hover:text-white hover:bg-white/[0.05] transition-colors"
                        >
                          {link.name}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Col 3 */}
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-red-400 block mb-1.5">
                      {servicesCol3.title}
                    </span>
                    <div className="space-y-1 pl-2 border-l border-white/[0.1]">
                      {servicesCol3.items.map((item) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="block py-1.5 px-2 rounded-lg text-sm font-normal text-zinc-300 hover:text-white hover:bg-white/[0.05] transition-colors"
                        >
                          <span>{item.title}</span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Col 4 */}
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-red-400 block mb-1.5">
                      {servicesCol4.title}
                    </span>
                    <div className="space-y-1 pl-2 border-l border-white/[0.1]">
                      {servicesCol4.items.map((item) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="block py-1.5 px-2 rounded-lg text-sm font-normal text-zinc-300 hover:text-white hover:bg-white/[0.05] transition-colors"
                        >
                          <span>{item.title}</span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <Link
                    href="/managed-services"
                    onClick={() => setMobileOpen(false)}
                    className="block text-xs font-bold text-red-400 hover:text-red-300 pt-1"
                  >
                    View All Managed Services →
                  </Link>
                </div>
              )}
            </div>

            {/* 2. Solutions Accordion */}
            <div className="py-2.5">
              <button
                type="button"
                onClick={() => toggleMobileAccordion("solutions")}
                className="w-full flex items-center justify-between py-2 text-base font-bold text-white hover:text-red-400 transition-colors"
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`w-4 h-4 text-zinc-400 transition-transform duration-200 ${
                    mobileExpanded === "solutions" ? "rotate-180 text-red-500" : ""
                  }`}
                />
              </button>
              {mobileExpanded === "solutions" && (
                <div className="pt-2 pb-3 space-y-4 pl-2">
                  {solutionsColumns.map((col, idx) => (
                    <div key={idx}>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-red-400 block mb-1.5">
                        {col.title}
                      </span>
                      <div className="space-y-1 pl-2 border-l border-white/[0.1]">
                        {col.items.map((item) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-1.5 px-2 rounded-lg text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/[0.05] transition-colors"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 3. Industries Accordion */}
            <div className="py-2.5">
              <button
                type="button"
                onClick={() => toggleMobileAccordion("industries")}
                className="w-full flex items-center justify-between py-2 text-base font-bold text-white hover:text-red-400 transition-colors"
              >
                <span>Industries</span>
                <ChevronDown
                  className={`w-4 h-4 text-zinc-400 transition-transform duration-200 ${
                    mobileExpanded === "industries" ? "rotate-180 text-red-500" : ""
                  }`}
                />
              </button>
              {mobileExpanded === "industries" && (
                <div className="pt-2 pb-3 space-y-4 pl-2">
                  <div className="pb-1 border-b border-white/[0.08]">
                    <Link
                      href="/industries"
                      onClick={() => setMobileOpen(false)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-400 hover:text-rose-300 transition-colors"
                    >
                      <span>Explore All Industries</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  {industriesColumns.map((col, idx) => (
                    <div key={idx}>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-red-400 block mb-1.5">
                        {col.title}
                      </span>
                      <div className="space-y-1 pl-2 border-l border-white/[0.1]">
                        {col.items.map((item) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-1.5 px-2 rounded-lg text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/[0.05] transition-colors"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>


            {/* Direct Links */}
            <div className="py-2.5">
              <Link
                href="/pricing"
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-base font-bold text-white hover:text-red-400"
              >
                Pricing Guide
              </Link>
            </div>
            {/* 5. Insights Accordion */}
            <div className="py-2.5">
              <button
                type="button"
                onClick={() => toggleMobileAccordion("insights")}
                className="w-full flex items-center justify-between py-2 text-base font-bold text-white hover:text-red-400 transition-colors"
              >
                <span>Insights</span>
                <ChevronDown
                  className={`w-4 h-4 text-zinc-400 transition-transform duration-200 ${
                    mobileExpanded === "insights" ? "rotate-180 text-red-500" : ""
                  }`}
                />
              </button>
              {mobileExpanded === "insights" && (
                <div className="pt-2 pb-3 space-y-3 pl-2">
                  <div className="pb-1 border-b border-white/[0.08]">
                    <Link
                      href="/insights"
                      onClick={() => setMobileOpen(false)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-400 hover:text-rose-300 transition-colors"
                    >
                      <span>Explore All Insights & Hubs</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <div className="space-y-1 pl-2 border-l border-white/[0.1]">
                    <Link
                      href="/insights/blogs"
                      onClick={() => setMobileOpen(false)}
                      className="block py-1.5 px-2 rounded-lg text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/[0.05] transition-colors"
                    >
                      Blogs & Architecture Logs
                    </Link>
                    <Link
                      href="/insights/case-studies"
                      onClick={() => setMobileOpen(false)}
                      className="block py-1.5 px-2 rounded-lg text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/[0.05] transition-colors"
                    >
                      Case Studies & Migrations
                    </Link>
                    <Link
                      href="/insights/white-paper"
                      onClick={() => setMobileOpen(false)}
                      className="block py-1.5 px-2 rounded-lg text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/[0.05] transition-colors"
                    >
                      White Papers & Blueprints
                    </Link>
                    <Link
                      href="/insights/newsletters"
                      onClick={() => setMobileOpen(false)}
                      className="block py-1.5 px-2 rounded-lg text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/[0.05] transition-colors"
                    >
                      Newsletters & Tech Digests
                    </Link>
                    <Link
                      href="/insights/podcasts"
                      onClick={() => setMobileOpen(false)}
                      className="block py-1.5 px-2 rounded-lg text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/[0.05] transition-colors"
                    >
                      Engineering Podcasts
                    </Link>
                  </div>
                </div>
              )}
            </div>
            <div className="py-2.5">
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-base font-bold text-white hover:text-red-400"
              >
                About Us
              </Link>
            </div>
            <div className="py-2.5">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-base font-bold text-white hover:text-red-400"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Mobile Footer & Prominent CTA */}
          <div className="p-5 border-t border-white/[0.08] bg-black/60 space-y-3">
            <Link
              href="/request-consultation"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold text-sm rounded-xl shadow-[0_0_20px_rgba(239,68,68,0.35)] transition-all"
            >
              <span>Talk to an IT Expert</span>
              <ArrowRight size={16} />
            </Link>

            <div className="pt-2 text-xs text-zinc-400 space-y-1">
              <p className="flex items-center gap-1.5">
                <Phone size={13} className="text-red-500" />
                <span>NOC Helpdesk: </span>
                <a href={`tel:${companyData.phone}`} className="font-semibold text-white hover:text-red-400">
                  {companyData.phone}
                </a>
              </p>
              <p className="flex items-center gap-1.5">
                <MapPin size={13} className="text-red-500" />
                <span>128 City Road, London, EC1V 2NX</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
