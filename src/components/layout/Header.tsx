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
import { MegaMenu, servicesColumns, solutionsColumns, industriesColumns, resourcesColumns } from "./MegaMenu";
import { companyData } from "@/data/companyData";

export default function Header() {
  const pathname = usePathname();
  const [activeMenu, setActiveMenu] = useState<"services" | "solutions" | "industries" | "resources" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navContainerRef = useRef<HTMLDivElement>(null);

  // Track scroll state for subtle shadow enhancement
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
  const handleMouseEnter = (menu: "services" | "solutions" | "industries" | "resources") => {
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

  return (
    <>
      {/* Dimmed backdrop when mega menu is active */}
      <div
        aria-hidden="true"
        onClick={() => setActiveMenu(null)}
        className={`fixed inset-0 top-20 bg-slate-900/35 backdrop-blur-[2px] z-40 transition-opacity duration-300 ${
          activeMenu ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Main Sticky White Navbar */}
      <header
        ref={navContainerRef}
        onMouseLeave={handleMouseLeave}
        className={`sticky top-0 z-50 w-full bg-white/98 backdrop-blur-md transition-all duration-200 border-b ${
          scrolled ? "border-slate-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.06)]" : "border-slate-200 shadow-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={() => setActiveMenu(null)}
            className="flex items-center gap-3 group shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded-lg p-1"
            aria-label="Devopstrio Home"
          >
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center">
              <Image
                src="/logo/logo.webp"
                alt="Devopstrio Logo"
                width={40}
                height={40}
                className="w-9 h-9 sm:w-10 sm:h-10 object-contain transition-transform duration-300 group-hover:scale-105"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 leading-none">
                Devopstrio
              </span>
              <span className="text-[10px] font-bold text-red-600 tracking-wider uppercase mt-1">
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
                className={`flex items-center gap-1.5 px-3 py-2 text-[15px] xl:text-base font-semibold rounded-md transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                  activeMenu === "services"
                    ? "text-red-600 bg-red-50/60"
                    : "text-slate-700 hover:text-red-600 hover:bg-slate-50"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    activeMenu === "services" ? "rotate-180 text-red-600" : "text-slate-400"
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
                className={`flex items-center gap-1.5 px-3 py-2 text-[15px] xl:text-base font-semibold rounded-md transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                  activeMenu === "solutions"
                    ? "text-red-600 bg-red-50/60"
                    : "text-slate-700 hover:text-red-600 hover:bg-slate-50"
                }`}
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    activeMenu === "solutions" ? "rotate-180 text-red-600" : "text-slate-400"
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
                className={`flex items-center gap-1.5 px-3 py-2 text-[15px] xl:text-base font-semibold rounded-md transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                  activeMenu === "industries"
                    ? "text-red-600 bg-red-50/60"
                    : "text-slate-700 hover:text-red-600 hover:bg-slate-50"
                }`}
              >
                <span>Industries</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    activeMenu === "industries" ? "rotate-180 text-red-600" : "text-slate-400"
                  }`}
                />
              </button>
            </div>

            {/* 4. Resources */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter("resources")}
            >
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "resources" ? null : "resources")}
                aria-expanded={activeMenu === "resources"}
                aria-haspopup="true"
                className={`flex items-center gap-1.5 px-3 py-2 text-[15px] xl:text-base font-semibold rounded-md transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                  activeMenu === "resources"
                    ? "text-red-600 bg-red-50/60"
                    : "text-slate-700 hover:text-red-600 hover:bg-slate-50"
                }`}
              >
                <span>Resources</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    activeMenu === "resources" ? "rotate-180 text-red-600" : "text-slate-400"
                  }`}
                />
              </button>
            </div>

            {/* 5. About Us (Direct Link) */}
            <Link
              href="/about"
              onClick={() => setActiveMenu(null)}
              className={`px-3 py-2 text-[15px] xl:text-base font-semibold rounded-md transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                pathname === "/about"
                  ? "text-red-600 bg-red-50/60 font-bold"
                  : "text-slate-700 hover:text-red-600 hover:bg-slate-50"
              }`}
            >
              About Us
            </Link>

            {/* 6. Contact Us (Direct Link) */}
            <Link
              href="/contact"
              onClick={() => setActiveMenu(null)}
              className={`px-3 py-2 text-[15px] xl:text-base font-semibold rounded-md transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                pathname === "/contact"
                  ? "text-red-600 bg-red-50/60 font-bold"
                  : "text-slate-700 hover:text-red-600 hover:bg-slate-50"
              }`}
            >
              Contact Us
            </Link>
          </nav>

          {/* Right Action: Red CTA Button */}
          <div className="flex items-center gap-3">
            <Link
              href="/request-consultation"
              className="hidden sm:inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-semibold text-sm xl:text-[15px] px-5 py-2.5 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
            >
              <span>Talk to an IT Expert</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-800 hover:text-red-600 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={26} /> : <Menu size={26} />}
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

      {/* Mobile Drawer (Accordion-Based) */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-all duration-300 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Dark backdrop */}
        <div
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />

        {/* Slide-over panel */}
        <div
          className={`absolute inset-y-0 right-0 w-full max-w-sm sm:max-w-md bg-white shadow-2xl flex flex-col justify-between overflow-y-auto transform transition-transform duration-300 ease-in-out ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Mobile Header */}
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2.5"
            >
              <Image
                src="/logo/logo.webp"
                alt="Devopstrio Logo"
                width={32}
                height={32}
                className="w-8 h-8 object-contain"
              />
              <span className="text-xl font-bold tracking-tight text-slate-900">
                Devopstrio
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="p-2 text-slate-500 hover:text-slate-800 rounded-lg hover:bg-slate-100 transition-colors"
              aria-label="Close navigation"
            >
              <X size={22} />
            </button>
          </div>

          {/* Accordion Navigation Links */}
          <div className="flex-1 overflow-y-auto px-5 py-4 divide-y divide-slate-100">
            
            {/* 1. Services Accordion */}
            <div className="py-2.5">
              <button
                type="button"
                onClick={() => toggleMobileAccordion("services")}
                className="w-full flex items-center justify-between py-2 text-base font-bold text-slate-900 hover:text-red-600 transition-colors"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                    mobileExpanded === "services" ? "rotate-180 text-red-600" : ""
                  }`}
                />
              </button>
              {mobileExpanded === "services" && (
                <div className="pt-2 pb-3 space-y-4 pl-2">
                  {servicesColumns.map((col, idx) => (
                    <div key={idx}>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-red-600 block mb-1.5">
                        {col.title}
                      </span>
                      <div className="space-y-1.5 pl-2 border-l border-slate-100">
                        {col.items.map((item) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-1 text-sm font-medium text-slate-700 hover:text-red-600"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                  <Link
                    href="/managed-services"
                    onClick={() => setMobileOpen(false)}
                    className="block text-xs font-bold text-red-600 hover:underline pt-1"
                  >
                    View All 24 Managed Services →
                  </Link>
                </div>
              )}
            </div>

            {/* 2. Solutions Accordion */}
            <div className="py-2.5">
              <button
                type="button"
                onClick={() => toggleMobileAccordion("solutions")}
                className="w-full flex items-center justify-between py-2 text-base font-bold text-slate-900 hover:text-red-600 transition-colors"
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                    mobileExpanded === "solutions" ? "rotate-180 text-red-600" : ""
                  }`}
                />
              </button>
              {mobileExpanded === "solutions" && (
                <div className="pt-2 pb-3 space-y-4 pl-2">
                  {solutionsColumns.map((col, idx) => (
                    <div key={idx}>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-red-600 block mb-1.5">
                        {col.title}
                      </span>
                      <div className="space-y-1.5 pl-2 border-l border-slate-100">
                        {col.items.map((item) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-1 text-sm font-medium text-slate-700 hover:text-red-600"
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
                className="w-full flex items-center justify-between py-2 text-base font-bold text-slate-900 hover:text-red-600 transition-colors"
              >
                <span>Industries</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                    mobileExpanded === "industries" ? "rotate-180 text-red-600" : ""
                  }`}
                />
              </button>
              {mobileExpanded === "industries" && (
                <div className="pt-2 pb-3 space-y-4 pl-2">
                  {industriesColumns.map((col, idx) => (
                    <div key={idx}>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-red-600 block mb-1.5">
                        {col.title}
                      </span>
                      <div className="space-y-1.5 pl-2 border-l border-slate-100">
                        {col.items.map((item) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-1 text-sm font-medium text-slate-700 hover:text-red-600"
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

            {/* 4. Resources Accordion */}
            <div className="py-2.5">
              <button
                type="button"
                onClick={() => toggleMobileAccordion("resources")}
                className="w-full flex items-center justify-between py-2 text-base font-bold text-slate-900 hover:text-red-600 transition-colors"
              >
                <span>Resources</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                    mobileExpanded === "resources" ? "rotate-180 text-red-600" : ""
                  }`}
                />
              </button>
              {mobileExpanded === "resources" && (
                <div className="pt-2 pb-3 space-y-4 pl-2">
                  {resourcesColumns.map((col, idx) => (
                    <div key={idx}>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-red-600 block mb-1.5">
                        {col.title}
                      </span>
                      <div className="space-y-1.5 pl-2 border-l border-slate-100">
                        {col.items.map((item) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-1 text-sm font-medium text-slate-700 hover:text-red-600"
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
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-base font-bold text-slate-900 hover:text-red-600"
              >
                About Us
              </Link>
            </div>
            <div className="py-2.5">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-base font-bold text-slate-900 hover:text-red-600"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Mobile Footer & Prominent CTA */}
          <div className="p-5 border-t border-slate-100 bg-slate-50 space-y-3">
            <Link
              href="/request-consultation"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-bold text-sm rounded-lg shadow transition-colors"
            >
              <span>Talk to an IT Expert</span>
              <ArrowRight size={16} />
            </Link>

            <div className="pt-2 text-xs text-slate-600 space-y-1">
              <p className="flex items-center gap-1.5">
                <Phone size={13} className="text-red-600" />
                <span>NOC Helpdesk: </span>
                <a href={`tel:${companyData.phone}`} className="font-semibold text-slate-900">
                  {companyData.phone}
                </a>
              </p>
              <p className="flex items-center gap-1.5">
                <MapPin size={13} className="text-red-600" />
                <span>128 City Road, London, EC1V 2NX</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
