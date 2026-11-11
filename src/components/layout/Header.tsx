"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  ChevronDown, 
  Menu, 
  X, 
  PhoneCall, 
  ArrowRight
} from "lucide-react";
import { MegaMenu } from "./MegaMenu";
import MegaMenuComponent from "./MegaMenu";
import { consultingLinks, supportLinks, industryLinks, solutionsBySizeLinks } from "@/data/navigation";
import { companyData } from "@/data/companyData";

export default function Header() {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setIsMegaMenuOpen(false);
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {/* Top Notification / Emergency Support Banner */}
      <div className="bg-black text-xs text-zinc-400 py-2 px-4 z-50 relative">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-white font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Global 24/7 Operations Active
            </span>
            <span className="hidden md:inline text-zinc-600">|</span>
            <span className="hidden md:inline text-zinc-400 font-medium">
              Critical P1 Incident Response: <strong className="text-white font-semibold">&lt;15 Minutes</strong>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a 
              href={`tel:${companyData.phone}`}
              className="flex items-center gap-1.5 text-zinc-300 hover:text-white font-medium transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-brand-red" />
              <span>{companyData.phoneDisplay}</span>
            </a>
            <span className="text-zinc-600">|</span>
            <Link 
              href="/request-it-assessment"
              className="text-brand-red hover:text-brand-red-hover font-semibold transition-colors flex items-center gap-1"
            >
              Free Assessment <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        ref={navRef}
        className={`sticky top-0 w-full z-40 transition-all duration-300 ${
          isScrolled 
            ? "bg-black/95 backdrop-blur-md shadow-2xl py-3" 
            : "bg-black py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group shrink-0">
              <div className="relative h-8 w-36">
                <Image
                  src="/logo/logo.webp"
                  alt="Devopstrio"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="relative h-3 w-3 hidden sm:block">
                <Image
                  src="/logo/registered-trademark-white.png"
                  alt="Registered Trademark"
                  fill
                  className="object-contain opacity-70"
                />
              </div>
              <div className="pl-2 hidden lg:block">
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-brand-red/15 text-brand-red">
                  MSP
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center gap-1 lg:gap-2">
              {/* Managed Services with MegaMenu */}
              <div
                className="relative"
                onMouseEnter={() => {
                  setIsMegaMenuOpen(true);
                  setActiveDropdown(null);
                }}
              >
                <button
                  type="button"
                  onClick={() => setIsMegaMenuOpen(!isMegaMenuOpen)}
                  className={`px-3 py-2 text-sm font-semibold rounded-lg flex items-center gap-1 transition-colors ${
                    isMegaMenuOpen 
                      ? "text-brand-red bg-zinc-900" 
                      : "text-zinc-200 hover:text-brand-red hover:bg-zinc-900/60"
                  }`}
                >
                  Managed Services
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isMegaMenuOpen ? "rotate-180" : ""}`} />
                </button>
              </div>

              {/* Consulting Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => {
                  setActiveDropdown("consulting");
                  setIsMegaMenuOpen(false);
                }}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  type="button"
                  className={`px-3 py-2 text-sm font-semibold rounded-lg flex items-center gap-1 transition-colors ${
                    activeDropdown === "consulting"
                      ? "text-brand-red bg-zinc-900"
                      : "text-zinc-200 hover:text-brand-red hover:bg-zinc-900/60"
                  }`}
                >
                  Consulting
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === "consulting" ? "rotate-180" : ""}`} />
                </button>

                {activeDropdown === "consulting" && (
                  <div className="absolute top-full left-0 w-80 bg-zinc-950 rounded-xl p-3 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2">
                    <div className="space-y-1">
                      {consultingLinks.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          onClick={() => setActiveDropdown(null)}
                          className="block p-3 rounded-lg hover:bg-zinc-900 transition-colors group"
                        >
                          <p className="text-sm font-semibold text-white group-hover:text-brand-red transition-colors">
                            {item.name}
                          </p>
                          <p className="text-xs text-zinc-400 line-clamp-1 mt-0.5">
                            {item.description}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Technical Support Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => {
                  setActiveDropdown("support");
                  setIsMegaMenuOpen(false);
                }}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  type="button"
                  className={`px-3 py-2 text-sm font-semibold rounded-lg flex items-center gap-1 transition-colors ${
                    activeDropdown === "support"
                      ? "text-brand-red bg-zinc-900"
                      : "text-zinc-200 hover:text-brand-red hover:bg-zinc-900/60"
                  }`}
                >
                  Support
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === "support" ? "rotate-180" : ""}`} />
                </button>

                {activeDropdown === "support" && (
                  <div className="absolute top-full left-0 w-80 bg-zinc-950 rounded-xl p-3 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2">
                    <div className="space-y-1">
                      {supportLinks.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          onClick={() => setActiveDropdown(null)}
                          className="block p-3 rounded-lg hover:bg-zinc-900 transition-colors group"
                        >
                          <p className="text-sm font-semibold text-white group-hover:text-brand-red transition-colors">
                            {item.name}
                          </p>
                          <p className="text-xs text-zinc-400 line-clamp-1 mt-0.5">
                            {item.description}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Industries Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => {
                  setActiveDropdown("industries");
                  setIsMegaMenuOpen(false);
                }}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  type="button"
                  className={`px-3 py-2 text-sm font-semibold rounded-lg flex items-center gap-1 transition-colors ${
                    activeDropdown === "industries"
                      ? "text-brand-red bg-zinc-900"
                      : "text-zinc-200 hover:text-brand-red hover:bg-zinc-900/60"
                  }`}
                >
                  Industries
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === "industries" ? "rotate-180" : ""}`} />
                </button>

                {activeDropdown === "industries" && (
                  <div className="absolute top-full left-0 w-80 bg-zinc-950 rounded-xl p-3 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2">
                    <div className="space-y-1">
                      {industryLinks.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          onClick={() => setActiveDropdown(null)}
                          className="block p-3 rounded-lg hover:bg-zinc-900 transition-colors group"
                        >
                          <p className="text-sm font-semibold text-white group-hover:text-brand-red transition-colors">
                            {item.name}
                          </p>
                          <p className="text-xs text-zinc-400 line-clamp-1 mt-0.5">
                            {item.desc}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Solutions by Business Size */}
              <div 
                className="relative"
                onMouseEnter={() => {
                  setActiveDropdown("solutions");
                  setIsMegaMenuOpen(false);
                }}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  type="button"
                  className={`px-3 py-2 text-sm font-semibold rounded-lg flex items-center gap-1 transition-colors ${
                    activeDropdown === "solutions"
                      ? "text-brand-red bg-zinc-900"
                      : "text-zinc-200 hover:text-brand-red hover:bg-zinc-900/60"
                  }`}
                >
                  By Business Size
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === "solutions" ? "rotate-180" : ""}`} />
                </button>

                {activeDropdown === "solutions" && (
                  <div className="absolute top-full left-0 w-80 bg-zinc-950 rounded-xl p-3 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2">
                    <div className="space-y-1">
                      {solutionsBySizeLinks.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          onClick={() => setActiveDropdown(null)}
                          className="block p-3 rounded-lg hover:bg-zinc-900 transition-colors group"
                        >
                          <p className="text-sm font-semibold text-white group-hover:text-brand-red transition-colors">
                            {item.name}
                          </p>
                          <p className="text-xs text-zinc-400 line-clamp-1 mt-0.5">
                            {item.desc}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Direct Links */}
              <Link
                href="/how-we-work"
                className="px-3 py-2 text-sm font-semibold text-zinc-200 hover:text-brand-red hover:bg-zinc-900/60 rounded-lg transition-colors"
              >
                How We Work
              </Link>
              <Link
                href="/service-level-agreements"
                className="px-3 py-2 text-sm font-semibold text-zinc-200 hover:text-brand-red hover:bg-zinc-900/60 rounded-lg transition-colors"
              >
                SLAs
              </Link>
              <Link
                href="/case-studies"
                className="px-3 py-2 text-sm font-semibold text-zinc-200 hover:text-brand-red hover:bg-zinc-900/60 rounded-lg transition-colors"
              >
                Case Studies
              </Link>
              <Link
                href="/about"
                className="px-3 py-2 text-sm font-semibold text-zinc-200 hover:text-brand-red hover:bg-zinc-900/60 rounded-lg transition-colors"
              >
                About
              </Link>
              <Link
                href="/contact"
                className="px-3 py-2 text-sm font-semibold text-zinc-200 hover:text-brand-red hover:bg-zinc-900/60 rounded-lg transition-colors"
              >
                Contact
              </Link>
            </nav>

            {/* Right CTAs */}
            <div className="hidden sm:flex items-center gap-3">
              <Link
                href="/service-finder"
                className="text-sm font-semibold px-4 py-2.5 rounded-xl text-zinc-300 hover:text-white hover:bg-zinc-900 transition-all"
              >
                Service Finder
              </Link>
              <Link
                href="/request-consultation"
                className="text-sm font-semibold px-5 py-2.5 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white shadow-red-glow transition-all duration-200 flex items-center gap-2"
              >
                Talk to an Expert
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex xl:hidden items-center gap-2">
              <Link
                href="/request-consultation"
                className="text-[11px] font-semibold px-3 py-1.5 rounded-md bg-brand-red text-white sm:hidden"
              >
                Consult
              </Link>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-text-secondary hover:text-white hover:bg-card-surface rounded-lg transition-colors"
                aria-label="Toggle Navigation"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* MegaMenu Component */}
        <MegaMenu 
          isOpen={isMegaMenuOpen} 
          onClose={() => setIsMegaMenuOpen(false)} 
        />
      </header>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="xl:hidden fixed inset-0 top-[88px] z-50 bg-[#09090b]/98 backdrop-blur-2xl border-t border-border-subtle overflow-y-auto p-6 animate-in slide-in-from-top-4">
          <div className="space-y-6 max-w-lg mx-auto">
            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/service-finder"
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-3 text-center text-xs font-semibold rounded-lg bg-card-surface border border-border-subtle text-white"
              >
                Service Finder
              </Link>
              <Link
                href="/request-it-assessment"
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-3 text-center text-xs font-semibold rounded-lg bg-brand-red/15 border border-brand-red/30 text-brand-red"
              >
                Free Assessment
              </Link>
            </div>

            {/* Links list */}
            <div className="space-y-3 pt-2">
              <div className="border-b border-border-subtle pb-3">
                <Link
                  href="/managed-services"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-base font-bold text-white hover:text-brand-red flex items-center justify-between"
                >
                  Managed Services
                  <ArrowRight className="w-4 h-4 text-brand-red" />
                </Link>
                <div className="mt-2 pl-3 space-y-2 border-l border-border-subtle text-xs text-text-secondary">
                  <Link href="/managed-services/managed-it-services" onClick={() => setIsMobileMenuOpen(false)} className="block hover:text-white">Managed IT Services</Link>
                  <Link href="/managed-services/azure-managed-services" onClick={() => setIsMobileMenuOpen(false)} className="block hover:text-white">Azure Managed Services</Link>
                  <Link href="/managed-services/aws-managed-services" onClick={() => setIsMobileMenuOpen(false)} className="block hover:text-white">AWS Managed Services</Link>
                  <Link href="/managed-services/managed-devops" onClick={() => setIsMobileMenuOpen(false)} className="block hover:text-white">Managed DevOps & SRE</Link>
                  <Link href="/managed-services/managed-cybersecurity" onClick={() => setIsMobileMenuOpen(false)} className="block hover:text-white">Managed Cybersecurity</Link>
                  <Link href="/managed-services/backup-disaster-recovery" onClick={() => setIsMobileMenuOpen(false)} className="block hover:text-white">Backup & Disaster Recovery</Link>
                </div>
              </div>

              <div className="border-b border-border-subtle pb-3">
                <Link
                  href="/consulting"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-base font-bold text-white hover:text-brand-red flex items-center justify-between"
                >
                  Technology Consulting
                  <ArrowRight className="w-4 h-4 text-brand-red" />
                </Link>
              </div>

              <div className="border-b border-border-subtle pb-3">
                <Link
                  href="/technical-support"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-base font-bold text-white hover:text-brand-red flex items-center justify-between"
                >
                  Technical Support
                  <ArrowRight className="w-4 h-4 text-brand-red" />
                </Link>
              </div>

              <div className="border-b border-border-subtle pb-3">
                <Link
                  href="/industries"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-base font-bold text-white hover:text-brand-red flex items-center justify-between"
                >
                  Industries
                  <ArrowRight className="w-4 h-4 text-brand-red" />
                </Link>
              </div>

              <div className="border-b border-border-subtle pb-3">
                <Link
                  href="/how-we-work"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-base font-bold text-white hover:text-brand-red flex items-center justify-between"
                >
                  How We Work
                </Link>
              </div>

              <div className="border-b border-border-subtle pb-3">
                <Link
                  href="/service-level-agreements"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-base font-bold text-white hover:text-brand-red flex items-center justify-between"
                >
                  Service Level Agreements (SLAs)
                </Link>
              </div>

              <div className="border-b border-border-subtle pb-3">
                <Link
                  href="/case-studies"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-base font-bold text-white hover:text-brand-red flex items-center justify-between"
                >
                  Case Studies
                </Link>
              </div>

              <div className="border-b border-border-subtle pb-3">
                <Link
                  href="/about"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-base font-bold text-white hover:text-brand-red flex items-center justify-between"
                >
                  About Devopstrio
                </Link>
              </div>

              <div>
                <Link
                  href="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-base font-bold text-white hover:text-brand-red flex items-center justify-between"
                >
                  Contact & Global Offices
                </Link>
              </div>
            </div>

            {/* Mobile CTA Button */}
            <div className="pt-4">
              <Link
                href="/request-consultation"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-3 px-4 rounded-xl bg-brand-red text-white text-center font-bold text-sm block shadow-red-glow"
              >
                Schedule Consultation
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export { Header };
