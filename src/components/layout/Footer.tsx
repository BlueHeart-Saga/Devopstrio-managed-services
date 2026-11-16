"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUp, ArrowUpRight, MapPin } from "lucide-react";
import { companyData } from "@/data/companyData";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 5000);
      setEmail("");
    }
  };

  return (
    <footer
      className="w-full bg-[#030303] text-zinc-400 pt-16 sm:pt-20 pb-6 relative font-sans mt-20 sm:mt-24"
      suppressHydrationWarning
    >
      {/* Premium Dual-Line White Top Border */}
      <div className="absolute top-0 inset-x-0 flex flex-col items-center z-10 pointer-events-none">
        <div className="relative w-full flex justify-center opacity-90">
          <div className="w-full h-[2px] bg-gradient-to-r from-zinc-950 via-white/70 to-zinc-950" />
          <div className="absolute top-0 w-[60%] h-[2px] bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_20px_rgba(255,255,255,0.9)]" />
        </div>
        <div className="w-[70%] h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mt-[3px]" />
      </div>

      {/* Background Glows for visual depth */}
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-[radial-gradient(circle_at_center,rgba(225,29,72,0.015),transparent_70%)] pointer-events-none z-0 overflow-hidden" />
      <div className="absolute top-0 left-[20%] w-[350px] h-[350px] bg-[radial-gradient(circle_at_center,rgba(225,29,72,0.01),transparent_70%)] pointer-events-none z-0 overflow-hidden" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 lg:px-16 relative z-10">
        {/* Floating Newsletter Card (Cleanly positioned with full visibility) */}
        <div className="max-w-5xl mx-auto w-full bg-white rounded-2xl p-6 sm:p-8 md:px-10 md:py-8 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 mb-16 sm:mb-20 shadow-[0_20px_50px_rgba(0,0,0,0.6)] relative z-20 border border-zinc-200/80">
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-zinc-950 mb-2 tracking-tight leading-tight">
              Subscribe Newsletter
            </h3>
            <p className="text-zinc-600 text-xs sm:text-sm font-medium max-w-md mx-auto md:mx-0 leading-relaxed">
              Get the latest insights on enterprise cloud transformations, managed operations, and technical engineering directly to your inbox.
            </p>
          </div>

          <div className="w-full md:w-[420px] shrink-0">
            {subscribed ? (
              <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-800 text-xs sm:text-sm font-semibold text-center">
                Thank you! Your briefing subscription is confirmed.
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex relative w-full border border-zinc-200 rounded-xl bg-zinc-50 focus-within:border-brand-red focus-within:shadow-[0_0_15px_rgba(227,38,54,0.15)] transition-all duration-300 p-1.5 shadow-sm"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-grow bg-transparent px-3.5 py-2.5 text-xs sm:text-sm font-medium text-black focus:outline-none placeholder:text-zinc-400 min-w-0"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-5 sm:px-6 py-2.5 rounded-lg text-xs sm:text-sm font-bold tracking-wider uppercase bg-black hover:bg-zinc-800 text-white transition-all duration-300 whitespace-nowrap cursor-pointer shadow-md"
                  aria-label="Subscribe"
                >
                  Get Started
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 6-Column Mega Menu (Row 1): Services | Solutions | Industries | Resources | Company */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-12 mb-20">
          {/* Col 1: Brand Intro */}
          <div className="flex flex-col items-center text-center gap-0">
            <Link href="/" className="flex flex-col items-center gap-3 group inline-flex mb-4">
              <div className="relative inline-block">
                <Image
                  src="/logo/logo.webp"
                  alt="Devopstrio logo"
                  width={64}
                  height={64}
                  className="w-16 h-16 object-contain transition-all duration-500 group-hover:scale-105 filter drop-shadow-[0_0_15px_rgba(255,255,255,0.15)]"
                />
                <Image
                  src="/logo/registered-trademark-white.png"
                  alt="Registered Trademark"
                  width={16}
                  height={16}
                  className="absolute -top-1 -right-2.5 w-4 h-4 object-contain opacity-90 group-hover:opacity-100 transition-opacity drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]"
                />
              </div>
              <div className="flex flex-col items-center text-center">
                <span className="text-3xl font-semibold text-white tracking-tight leading-none">
                  Devopstrio
                </span>
              </div>
            </Link>
          </div>

          {/* Col 2: Services (Real Navbar Links) */}
          <div>
            <h4 className="text-base md:text-lg font-semibold text-white mb-5 tracking-wider uppercase font-sans">
              Services
            </h4>
            <ul className="flex flex-col gap-3.5 text-base text-zinc-300 font-normal tracking-wide">
              <li><Link href="/managed-services/managed-it-services" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Managed IT Services</Link></li>
              <li><Link href="/managed-services/managed-cloud" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Managed Cloud Services</Link></li>
              <li><Link href="/managed-services/managed-cybersecurity" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Cybersecurity & 24/7 SOC</Link></li>
              <li><Link href="/managed-services/managed-devops" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">DevOps & CI/CD Pipelines</Link></li>
              <li><Link href="/managed-services/kubernetes-management" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Kubernetes & Containers</Link></li>
              <li><Link href="/managed-services/it-support-services" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">IT Helpdesk & Support</Link></li>
              <li><Link href="/managed-services/outsourced-it-support" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Outsourced IT Support</Link></li>
              <li><Link href="/managed-services/managed-finops" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Managed FinOps</Link></li>
            </ul>
          </div>

          {/* Col 3: Solutions (Real Navbar Links) */}
          <div>
            <h4 className="text-base md:text-lg font-semibold text-white mb-5 tracking-wider uppercase font-sans">
              Solutions
            </h4>
            <ul className="flex flex-col gap-3.5 text-base text-zinc-300 font-normal tracking-wide">
              <li><Link href="/service-finder" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Startups & Scaleups</Link></li>
              <li><Link href="/service-finder" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Small & Mid Businesses</Link></li>
              <li><Link href="/service-finder" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Mid-Market Enterprise</Link></li>
              <li><Link href="/managed-services/outsourced-it-support" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Complete IT Outsourcing</Link></li>
              <li><Link href="/managed-services/managed-it-services" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Co-Managed IT Operations</Link></li>
              <li><Link href="/managed-services/managed-finops" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Cloud Cost Optimization</Link></li>
              <li><Link href="/managed-services/microsoft-365-management" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Zero-Trust Workplace</Link></li>
              <li><Link href="/managed-services/sre-observability" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">High-Availability 99.99%</Link></li>
            </ul>
          </div>

          {/* Col 4: Industries (Real Navbar Links) */}
          <div>
            <h4 className="text-base md:text-lg font-semibold text-white mb-5 tracking-wider uppercase font-sans">
              Industries
            </h4>
            <ul className="flex flex-col gap-3.5 text-base text-zinc-300 font-normal tracking-wide">
              <li><Link href="/industries/financial-services" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Banking & Finance</Link></li>
              <li><Link href="/industries/healthcare" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Healthcare & NHS</Link></li>
              <li><Link href="/industries/retail-ecommerce" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Retail & E-Commerce</Link></li>
              <li><Link href="/industries/manufacturing" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Manufacturing & Logistics</Link></li>
              <li><Link href="/industries/professional-services" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Legal & Professional</Link></li>
              <li><Link href="/industries/technology-software" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Technology & SaaS</Link></li>
              <li><Link href="/industries/logistics-transportation" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Logistics & Supply Chain</Link></li>
              <li><Link href="/industries/education" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Education & EdTech</Link></li>
            </ul>
          </div>

          {/* Col 5: Resources (Real Navbar Links) */}
          <div>
            <h4 className="text-base md:text-lg font-semibold text-white mb-5 tracking-wider uppercase font-sans">
              Resources
            </h4>
            <ul className="flex flex-col gap-3.5 text-base text-zinc-300 font-normal tracking-wide">
              <li><Link href="/request-it-assessment" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Free IT Health Audit</Link></li>
              <li><Link href="/service-finder" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Interactive Service Finder</Link></li>
              <li><Link href="/service-level-agreements" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Service Level Agreements</Link></li>
              <li><Link href="/how-we-work" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">7-Stage Delivery Method</Link></li>
              <li><Link href="/case-studies" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Client Case Studies</Link></li>
              <li><Link href="/managed-services/cyber-essentials-certification" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Cyber Essentials Hardening</Link></li>
              <li><Link href="/managed-services/backup-disaster-recovery" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Disaster Recovery (BCDR)</Link></li>
              <li><Link href="/request-consultation" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Architecture Consultation</Link></li>
            </ul>
          </div>

          {/* Col 6: Company */}
          <div>
            <h4 className="text-base md:text-lg font-semibold text-white mb-5 tracking-wider uppercase font-sans">
              Company
            </h4>
            <ul className="flex flex-col gap-3.5 text-base text-zinc-300 font-normal tracking-wide">
              <li><Link href="/about" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Company Overview</Link></li>
              <li><Link href="/how-we-work" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">How We Work</Link></li>
              <li><Link href="/service-level-agreements" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Service Level Agreements</Link></li>
              <li><Link href="/case-studies" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Client Case Studies</Link></li>
              <li><Link href="/request-consultation" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Request Consultation</Link></li>
              <li><Link href="/request-it-assessment" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Free IT Assessment</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">UK Headquarters & NOC</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        {/* Row 2: City Delivery Hubs (6-Column Grid matching reference) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-12 mb-20">
          {/* Col 1: Empty under Brand Logo */}
          <div className="hidden lg:block" aria-hidden="true" />

          {/* Col 2: UK Key Delivery Hubs */}
          <div>
            <ul className="flex flex-col gap-3.5 text-base text-zinc-300 font-normal tracking-wide">
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">London</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Manchester</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Birmingham</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Cambridge</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Oxford</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Leeds</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Bristol</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Reading</Link></li>
            </ul>
          </div>

          {/* Col 3: UK Regional Centers */}
          <div>
            <ul className="flex flex-col gap-3.5 text-base text-zinc-300 font-normal tracking-wide">
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Newcastle</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Sheffield</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Liverpool</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Nottingham</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Southampton</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Brighton</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Leicester</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">York</Link></li>
            </ul>
          </div>

          {/* Col 4: UK Devolved Nations */}
          <div>
            <ul className="flex flex-col gap-3.5 text-base text-zinc-300 font-normal tracking-wide">
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Edinburgh</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Glasgow</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Aberdeen</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Cardiff</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Swansea</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Newport</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Belfast</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Derry</Link></li>
            </ul>
          </div>

          {/* Col 5: India Delivery Centers */}
          <div>
            <ul className="flex flex-col gap-3.5 text-base text-zinc-300 font-normal tracking-wide">
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Bengaluru</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Chennai</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Hyderabad</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Mumbai</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Pune</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Coimbatore</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Kochi</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Thoothukudi</Link></li>
            </ul>
          </div>

          {/* Col 6: United States Technology Hubs */}
          <div>
            <ul className="flex flex-col gap-3.5 text-base text-zinc-300 font-normal tracking-wide">
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Nashville</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Mt. Juliet</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Austin</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Dallas</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">New York</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">San Francisco</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Seattle</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Atlanta</Link></li>
            </ul>
          </div>
        </div>

        {/* Global Operations Centers Strip */}
        <div className="border-t border-zinc-900 pt-10 pb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-rose-500 block mb-1">
                Global Operations Network
              </span>
              <h5 className="text-base sm:text-lg font-bold text-white">
                Follow-the-Sun Operations Centers
              </h5>
            </div>
            <p className="text-xs text-zinc-400 max-w-md">
              Engineers stationed across the UK, USA, and India to guarantee under 15-minute response times worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {companyData.offices.map((office, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/60 hover:border-zinc-700/80 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-semibold text-white text-sm flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-rose-500" />
                      {office.city}
                    </span>
                    {office.isHeadquarters && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-rose-500/15 text-rose-500 font-bold">
                        HQ
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] font-semibold text-rose-500 mb-1">
                    {office.role}
                  </p>
                  <p className="text-xs text-zinc-400 leading-snug line-clamp-2">
                    {office.address}
                  </p>
                </div>
                <a
                  href={office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-zinc-400 hover:text-white transition-colors mt-3"
                >
                  <span>View Map</span>
                  <ArrowUpRight className="w-3 h-3 text-rose-500" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* BOTTOM ROW: Socials, Legal, and Copyright matching reference */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 pt-8 border-t border-zinc-900 gap-6 w-full">
          {/* Legal Links */}
          <div className="flex flex-wrap justify-center md:justify-start gap-x-5 gap-y-2 text-xs md:text-sm font-semibold tracking-wide text-zinc-400">
            <Link href="/about" className="hover:text-white transition-colors duration-300">Disclaimer</Link>
            <span className="text-zinc-800">•</span>
            <Link href="/about" className="hover:text-white transition-colors duration-300">Privacy Policy</Link>
            <span className="text-zinc-800">•</span>
            <Link href="/about" className="hover:text-white transition-colors duration-300">Terms of Service</Link>
            <span className="text-zinc-800">•</span>
            <Link href="/about" className="hover:text-white transition-colors duration-300">Cookie Policy</Link>
            <span className="text-zinc-800">•</span>
            <Link href="/about" className="hover:text-white transition-colors duration-300">GDPR Compliance</Link>
            <span className="text-zinc-800">•</span>
            <Link href="/sitemap.xml" className="hover:text-white transition-colors duration-300">Sitemap</Link>
          </div>

          {/* Social Icons */}
          <div className="flex flex-wrap justify-center gap-6 items-center">
            <a
              href="https://www.linkedin.com/company/devopstrioglobal/posts/?feedView=all"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white transition-all duration-200 hover:scale-110 flex items-center justify-center"
              title="LinkedIn"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61579126233218"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white transition-all duration-200 hover:scale-110 flex items-center justify-center"
              title="Facebook"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 5.848 5.848 0 0 0-.742-.018c-1.384 0-1.884.582-1.884 1.986v1.989h3.766l-.587 3.667h-3.179v7.98H9.101z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/devopstrio_offcl/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white transition-all duration-200 hover:scale-110 flex items-center justify-center"
              title="Instagram"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <a
              href="https://wa.me/447471482903"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-emerald-400 transition-all duration-200 hover:scale-110 flex items-center justify-center"
              title="WhatsApp"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" clipRule="evenodd" d="M18.403 5.638A8.955 8.955 0 0 0 12.053 3c-4.948 0-8.976 4.027-8.978 8.977 0 1.582.413 3.126 1.2 4.488L3 21l4.704-1.233a8.941 8.941 0 0 0 4.348 1.127h.004c4.947 0 8.975-4.027 8.977-8.977 0-2.398-.934-4.653-2.63-6.279zM12.057 19.387h-.003a7.465 7.465 0 0 1-3.803-1.042l-.272-.162-2.828.741.754-2.757-.178-.283a7.457 7.457 0 0 1-1.142-3.907c.002-4.12 3.352-7.47 7.474-7.47 1.996 0 3.872.778 5.281 2.188a7.433 7.433 0 0 1 2.184 5.285c-.002 4.122-3.353 7.473-7.468 7.473zm4.097-5.596c-.225-.113-1.327-.655-1.533-.73-.205-.075-.354-.112-.504.113-.15.224-.58.73-.711.879-.131.15-.262.169-.487.056-.225-.113-.949-.349-1.808-1.115-.668-.596-1.12-1.33-1.251-1.555-.131-.225-.014-.347.098-.459.1-.1.225-.262.337-.393.113-.131.15-.225.225-.375.075-.15.038-.281-.019-.393-.056-.113-.504-1.217-.691-1.667-.182-.437-.367-.378-.504-.385l-.43-.008c-.15 0-.393.056-.599.281-.206.225-.786.768-.786 1.873 0 1.104.804 2.171.916 2.321.112.15 1.582 2.416 3.834 3.387.536.231.954.369 1.279.473.539.172 1.03.148 1.418.09.432-.065 1.327-.543 1.514-1.068.187-.525.187-.974.131-1.068-.056-.094-.206-.15-.431-.263z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center pt-2">
          <span className="text-xs text-zinc-500 font-medium tracking-wide">
            Copyright © {new Date().getFullYear()} Devopstrio Limited. All rights reserved.
          </span>
        </div>
      </div>

      {/* Floating Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-0 right-0 z-50 p-3.5 rounded-tl-[1.5rem] bg-zinc-900/40 backdrop-blur-xl border-t border-l border-white/[0.08] text-zinc-400 hover:text-white hover:bg-zinc-800/60 transition-all duration-500 shadow-[-10px_-10px_30px_rgba(0,0,0,0.5)] ${
          showScrollTop
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none translate-y-full"
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp size={22} strokeWidth={2} />
      </button>
    </footer>
  );
}

export default Footer;
