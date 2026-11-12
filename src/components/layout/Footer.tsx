"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  MapPin, 
  Phone, 
  Mail, 
  ExternalLink, 
  ShieldCheck, 
  ArrowUpRight, 
  CheckCircle2,
  Clock,
  ArrowRight,
  Headphones
} from "lucide-react";
import { companyData } from "@/data/companyData";

const LinkedInIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const FacebookIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 5.848 5.848 0 0 0-.742-.018c-1.384 0-1.884.582-1.884 1.986v1.989h3.766l-.587 3.667h-3.179v7.98H9.101z" />
  </svg>
);

const InstagramIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const WhatsappIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M18.403 5.638A8.955 8.955 0 0 0 12.053 3c-4.948 0-8.976 4.027-8.978 8.977 0 1.582.413 3.126 1.2 4.488L3 21l4.704-1.233a8.941 8.941 0 0 0 4.348 1.127h.004c4.947 0 8.975-4.027 8.977-8.977 0-2.398-.934-4.653-2.63-6.279zM12.057 19.387h-.003a7.465 7.465 0 0 1-3.803-1.042l-.272-.162-2.828.741.754-2.757-.178-.283a7.457 7.457 0 0 1-1.142-3.907c.002-4.12 3.352-7.47 7.474-7.47 1.996 0 3.872.778 5.281 2.188a7.433 7.433 0 0 1 2.184 5.285c-.002 4.122-3.353 7.473-7.468 7.473zm4.097-5.596c-.225-.113-1.327-.655-1.533-.73-.205-.075-.354-.112-.504.113-.15.224-.58.73-.711.879-.131.15-.262.169-.487.056-.225-.113-.949-.349-1.808-1.115-.668-.596-1.12-1.33-1.251-1.555-.131-.225-.014-.347.098-.459.1-.1.225-.262.337-.393.113-.131.15-.225.225-.375.075-.15.038-.281-.019-.393-.056-.113-.504-1.217-.691-1.667-.182-.437-.367-.378-.504-.385l-.43-.008c-.15 0-.393.056-.599.281-.206.225-.786.768-.786 1.873 0 1.104.804 2.171.916 2.321.112.15 1.582 2.416 3.834 3.387.536.231.954.369 1.279.473.539.172 1.03.148 1.418.09.432-.065 1.327-.543 1.514-1.068.187-.525.187-.974.131-1.068-.056-.094-.206-.15-.431-.263z" />
  </svg>
);

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 5000);
      setEmail("");
    }
  };

  return (
    <footer className="w-full bg-[#030303] text-zinc-400 pt-24 sm:pt-28 pb-8 relative font-sans mt-24 sm:mt-32 overflow-hidden">
      {/* Premium Dual-Line Top Glow Border */}
      <div className="absolute top-0 inset-x-0 flex flex-col items-center z-10 pointer-events-none">
        <div className="relative w-full flex justify-center opacity-90">
          <div className="w-full h-[2px] bg-gradient-to-r from-zinc-950 via-zinc-800 to-zinc-950" />
          <div className="absolute top-0 w-[60%] h-[2px] bg-gradient-to-r from-transparent via-brand-red to-transparent shadow-[0_0_20px_rgba(227,38,54,0.7)]" />
        </div>
        <div className="w-[70%] h-px bg-gradient-to-r from-transparent via-brand-red/30 to-transparent mt-[3px]" />
      </div>

      {/* Ambient background glow accents */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,rgba(227,38,54,0.03),transparent_70%)] pointer-events-none z-0" />
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-[radial-gradient(circle_at_center,rgba(227,38,54,0.02),transparent_70%)] pointer-events-none z-0" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14 relative z-10">
        
        {/* Floating Executive Newsletter / Assessment Card */}
        <div className="max-w-5xl mx-auto w-full bg-[#0a0a0e] rounded-3xl p-6 sm:p-8 md:px-10 md:py-8 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 -mt-24 sm:-mt-28 mb-16 sm:mb-20 shadow-[0_25px_60px_rgba(0,0,0,0.85)] relative z-20 border border-zinc-800/80">
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold border border-brand-red/30 bg-brand-red/10 text-brand-red mb-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-pulse" />
              Enterprise Operations Briefing
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 tracking-tight leading-tight">
              Stay Ahead with Proactive IT & Cloud Intelligence
            </h3>
            <p className="text-zinc-400 text-xs sm:text-sm font-normal max-w-lg mx-auto md:mx-0 leading-relaxed">
              Receive weekly executive briefings on multi-cloud resilience, cybersecurity zero-day threats, and FinOps benchmarks.
            </p>
          </div>

          <div className="w-full md:w-[420px] shrink-0">
            {subscribed ? (
              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-semibold text-center">
                Thank you! Your briefing subscription is confirmed.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex relative w-full border border-zinc-800 rounded-2xl bg-zinc-950 p-1.5 focus-within:border-brand-red transition-all duration-300">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your corporate work email"
                  className="flex-grow bg-transparent px-3.5 py-2.5 text-xs sm:text-sm font-medium text-white focus:outline-none placeholder:text-zinc-500 min-w-0"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-5 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold tracking-wide uppercase bg-brand-red hover:bg-brand-red-hover text-white transition-all duration-300 whitespace-nowrap shadow-red-glow"
                  aria-label="Subscribe to briefing"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 6-Column Mega Directory Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-12 mb-16">
          
          {/* Col 1: Brand Intro & Global Operations */}
          <div className="flex flex-col items-start text-left gap-3">
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <div className="relative w-10 h-10 flex items-center justify-center">
                <Image
                  src="/logo/logo.webp"
                  alt="Devopstrio logo"
                  width={40}
                  height={40}
                  className="w-10 h-10 object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-2xl font-bold tracking-tight text-white font-sans">
                  Devopstrio
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-brand-red/15 text-brand-red border border-brand-red/30 tracking-wider">
                  MSP
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
              Global Managed Services Provider (MSP) delivering 24/7 IT management, multi-cloud operations, and cybersecurity defense with guaranteed SLAs.
            </p>

            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>24/7 Operations Active</span>
            </div>

            <div className="flex flex-col gap-1.5 text-xs text-zinc-300 pt-2">
              <a href={`tel:${companyData.phone}`} className="hover:text-brand-red transition-colors flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-brand-red" />
                <span>{companyData.phoneDisplay}</span>
              </a>
              <a href={`mailto:${companyData.email}`} className="hover:text-brand-red transition-colors flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-brand-red" />
                <span>{companyData.email}</span>
              </a>
            </div>
          </div>

          {/* Col 2: Managed Services */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4 tracking-wider uppercase font-sans">
              Managed Services
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs sm:text-sm text-zinc-300 font-medium">
              <li><Link href="/managed-services/managed-it-services" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">Managed IT Services</Link></li>
              <li><Link href="/managed-services/it-helpdesk-support" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">IT Support Helpdesk</Link></li>
              <li><Link href="/managed-services/outsourced-it-support" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">Outsourced IT Support</Link></li>
              <li><Link href="/managed-services/managed-cloud" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">Multi-Cloud Operations</Link></li>
              <li><Link href="/managed-services/managed-cybersecurity" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">Managed Cybersecurity</Link></li>
              <li><Link href="/managed-services/managed-devops" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">DevOps & Kubernetes SRE</Link></li>
            </ul>
          </div>

          {/* Col 3: Consulting */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4 tracking-wider uppercase font-sans">
              Consulting
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs sm:text-sm text-zinc-300 font-medium">
              <li><Link href="/consulting/cloud-strategy-architecture" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">Cloud Architecture Strategy</Link></li>
              <li><Link href="/consulting/it-infrastructure-assessment" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">Infrastructure Health Audit</Link></li>
              <li><Link href="/consulting/devops-transformation" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">DevOps Modernization</Link></li>
              <li><Link href="/consulting/cybersecurity-audit" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">Cybersecurity Risk Audit</Link></li>
              <li><Link href="/consulting/cloud-cost-optimization" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">FinOps Cost Optimization</Link></li>
              <li><Link href="/consulting/it-strategy-advisory" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">Executive vCIO Advisory</Link></li>
            </ul>
          </div>

          {/* Col 4: Technical Support */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4 tracking-wider uppercase font-sans">
              Support Ops
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs sm:text-sm text-zinc-300 font-medium">
              <li><Link href="/technical-support" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">Tier 1-4 Support Desk</Link></li>
              <li><Link href="/technical-support/remote-support" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">24/7 Remote Desk Support</Link></li>
              <li><Link href="/technical-support/onsite-support" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">Onsite UK Engineering</Link></li>
              <li><Link href="/technical-support/incident-management" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">Incident Outage Triage</Link></li>
              <li><Link href="/technical-support/maintenance-patching" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">Automated Fleet Patching</Link></li>
              <li><Link href="/managed-services/backup-disaster-recovery" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">Disaster Recovery (DR)</Link></li>
            </ul>
          </div>

          {/* Col 5: Target Industries */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4 tracking-wider uppercase font-sans">
              Industries
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs sm:text-sm text-zinc-300 font-medium">
              <li><Link href="/industries/financial-services" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">Banking & Finance</Link></li>
              <li><Link href="/industries/healthcare" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">Healthcare & Life Sciences</Link></li>
              <li><Link href="/industries/retail-ecommerce" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">Retail & E-Commerce</Link></li>
              <li><Link href="/industries/manufacturing" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">Manufacturing & Logistics</Link></li>
              <li><Link href="/industries/professional-services" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">Professional & Legal</Link></li>
              <li><Link href="/industries/technology-software" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">Software & SaaS</Link></li>
            </ul>
          </div>

          {/* Col 6: Company & Engagement */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4 tracking-wider uppercase font-sans">
              Company
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs sm:text-sm text-zinc-300 font-medium">
              <li><Link href="/service-finder" className="text-brand-red hover:text-brand-red-hover font-semibold hover:translate-x-1 inline-block transition-all">Interactive Service Finder</Link></li>
              <li><Link href="/request-it-assessment" className="text-white hover:text-brand-red font-semibold hover:translate-x-1 inline-block transition-all">Free IT Assessment</Link></li>
              <li><Link href="/service-level-agreements" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">Service Level Agreements</Link></li>
              <li><Link href="/how-we-work" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">7-Step Delivery Process</Link></li>
              <li><Link href="/case-studies" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">Client Case Studies</Link></li>
              <li><Link href="/about" className="hover:text-brand-red hover:translate-x-1 inline-block transition-all">About Devopstrio</Link></li>
            </ul>
          </div>

        </div>

        {/* Global Operations Centers Strip */}
        <div className="border-t border-zinc-900 pt-10 pb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-red block mb-1">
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
                      <MapPin className="w-3.5 h-3.5 text-brand-red" />
                      {office.city}
                    </span>
                    {office.isHeadquarters && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-brand-red/15 text-brand-red font-bold">
                        HQ
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] font-semibold text-brand-red mb-1">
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
                  <ArrowUpRight className="w-3 h-3 text-brand-red" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal, Socials, & Copyright Strip */}
        <div className="border-t border-zinc-900 pt-8 mt-2 flex flex-col md:flex-row items-center justify-between gap-6 w-full text-xs text-zinc-500">
          
          {/* Legal Links */}
          <div className="flex flex-wrap justify-center md:justify-start gap-x-4 gap-y-2 font-medium">
            <Link href="/about" className="hover:text-white transition-colors">Disclaimer</Link>
            <span className="text-zinc-800">•</span>
            <Link href="/about" className="hover:text-white transition-colors">Privacy Policy</Link>
            <span className="text-zinc-800">•</span>
            <Link href="/about" className="hover:text-white transition-colors">Terms of Service</Link>
            <span className="text-zinc-800">•</span>
            <Link href="/about" className="hover:text-white transition-colors">Cookie Policy</Link>
            <span className="text-zinc-800">•</span>
            <Link href="/about" className="hover:text-white transition-colors">GDPR Compliance</Link>
            <span className="text-zinc-800">•</span>
            <Link href="/sitemap.xml" className="hover:text-white transition-colors">Sitemap</Link>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href={companyData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-zinc-800 bg-zinc-950 flex items-center justify-center text-zinc-400 hover:text-white hover:border-brand-red/50 hover:shadow-[0_0_15px_rgba(227,38,54,0.3)] transition-all duration-300"
              title="LinkedIn"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61579126233218"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-zinc-800 bg-zinc-950 flex items-center justify-center text-zinc-400 hover:text-white hover:border-brand-red/50 hover:shadow-[0_0_15px_rgba(227,38,54,0.3)] transition-all duration-300"
              title="Facebook"
            >
              <FacebookIcon className="w-4 h-4" />
            </a>
            <a
              href="https://www.instagram.com/devopstrio_offcl/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-zinc-800 bg-zinc-950 flex items-center justify-center text-zinc-400 hover:text-white hover:border-brand-red/50 hover:shadow-[0_0_15px_rgba(227,38,54,0.3)] transition-all duration-300"
              title="Instagram"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a
              href={companyData.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-zinc-800 bg-zinc-950 flex items-center justify-center text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/50 hover:shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all duration-300"
              title="WhatsApp"
            >
              <WhatsappIcon className="w-4 h-4" />
            </a>
          </div>

        </div>

        {/* Copyright */}
        <div className="text-center pt-6 mt-4 border-t border-zinc-900/60">
          <p className="text-xs text-zinc-500 font-medium">
            Copyright © {new Date().getFullYear()} {companyData.legalName}. All rights reserved. Registered in England & Wales (No. 14782390).
          </p>
          <p className="text-[11px] text-zinc-600 mt-1">
            Official Headquarters: 128 City Road, London, EC1V 2NX, United Kingdom.
          </p>
        </div>

      </div>
    </footer>
  );
}

export { Footer };