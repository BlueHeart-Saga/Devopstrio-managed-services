import React from "react";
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
  Clock
} from "lucide-react";
import { companyData } from "@/data/companyData";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-zinc-400 text-sm">
      {/* Top Global Delivery Centers Grid */}
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                24/7 Follow-the-Sun Operations Centers
              </h3>
            </div>
            <p className="text-sm text-zinc-400 max-w-md">
              Engineers stationed across the UK, USA, and India to guarantee under 15-minute response times to any incident.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {companyData.offices.map((office, idx) => (
              <div 
                key={idx}
                className="p-5 rounded-2xl bg-zinc-900/40 hover:bg-zinc-900/70 transition-colors group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-white text-base group-hover:text-brand-red transition-colors flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-brand-red" />
                      {office.city}
                    </span>
                    {office.isHeadquarters && (
                      <span className="text-xs px-2 py-0.5 rounded bg-brand-red/15 text-brand-red font-semibold">
                        HQ
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-semibold text-brand-red mb-1">
                    {office.role}
                  </p>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-3 whitespace-pre-line">
                    {office.address}
                  </p>
                </div>
                <a
                  href={office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-white transition-colors"
                >
                  View on Map <ArrowUpRight className="w-3.5 h-3.5 text-brand-red" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Links & Company Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Brand Column (4 Cols) */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="relative h-8 w-36">
                <Image
                  src="/logo/logo.webp"
                  alt="Devopstrio"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="relative h-3 w-3">
                <Image
                  src="/logo/registered-trademark-white.png"
                  alt="Registered Trademark"
                  fill
                  className="object-contain opacity-70"
                />
              </div>
            </Link>

            <p className="text-sm text-zinc-400 leading-relaxed">
              Devopstrio is a global Managed Services Provider (MSP) and technology operations partner. We protect, optimize, and modernize mission-critical IT, multi-cloud platforms, DevOps automation, and enterprise security.
            </p>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-white">
                <Phone className="w-4 h-4 text-brand-red shrink-0" />
                <span>UK Operations: <strong>{companyData.phoneDisplay}</strong></span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <Mail className="w-4 h-4 text-brand-red shrink-0" />
                <span>Direct Enquiries: <strong>{companyData.email}</strong></span>
              </div>
              <div className="flex items-center gap-2 text-zinc-400">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Service Desk: <strong>24/7/365 Continuous Coverage</strong></span>
              </div>
            </div>

            {/* Certifications preview */}
            <div className="pt-2">
              <p className="text-xs uppercase tracking-wider font-semibold text-white mb-2">
                Accreditations & Standards
              </p>
              <div className="flex flex-wrap gap-2">
                {companyData.certifications.map((cert) => (
                  <span 
                    key={cert.name}
                    className="px-2.5 py-1 rounded-lg bg-zinc-900 text-xs text-zinc-300 flex items-center gap-1 font-medium"
                  >
                    <CheckCircle2 className="w-3 h-3 text-brand-red" />
                    {cert.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation Links Columns (8 Cols) */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {/* Col 1: Managed Services */}
            <div>
              <p className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
                Managed Services
              </p>
              <ul className="space-y-2.5 text-sm">
                <li><Link href="/managed-services/managed-it-services" className="hover:text-brand-red transition-colors">Managed IT Services</Link></li>
                <li><Link href="/managed-services/it-support-services" className="hover:text-brand-red transition-colors">IT Support Services</Link></li>
                <li><Link href="/managed-services/outsourced-it-support" className="hover:text-brand-red transition-colors">Outsourced IT</Link></li>
                <li><Link href="/managed-services/device-lifecycle-management" className="hover:text-brand-red transition-colors">Device Lifecycle</Link></li>
                <li><Link href="/managed-services/it-helpdesk-support" className="hover:text-brand-red transition-colors">24/7 Helpdesk</Link></li>
                <li><Link href="/managed-services/server-management" className="hover:text-brand-red transition-colors">Server Management</Link></li>
                <li><Link href="/managed-services/network-management" className="hover:text-brand-red transition-colors">Network & SD-WAN</Link></li>
                <li><Link href="/managed-services/database-management" className="hover:text-brand-red transition-colors">Database Ops (DBA)</Link></li>
              </ul>
            </div>

            {/* Col 2: Cloud & DevOps */}
            <div>
              <p className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
                Cloud & DevOps
              </p>
              <ul className="space-y-2.5 text-sm">
                <li><Link href="/managed-services/managed-cloud" className="hover:text-brand-red transition-colors">Managed Cloud</Link></li>
                <li><Link href="/managed-services/azure-managed-services" className="hover:text-brand-red transition-colors">Microsoft Azure</Link></li>
                <li><Link href="/managed-services/aws-managed-services" className="hover:text-brand-red transition-colors">Amazon Web Services</Link></li>
                <li><Link href="/managed-services/google-cloud-managed-services" className="hover:text-brand-red transition-colors">Google Cloud</Link></li>
                <li><Link href="/managed-services/managed-finops" className="hover:text-brand-red transition-colors">Managed FinOps</Link></li>
                <li><Link href="/managed-services/managed-devops" className="hover:text-brand-red transition-colors">Managed DevOps</Link></li>
                <li><Link href="/managed-services/kubernetes-management" className="hover:text-brand-red transition-colors">Kubernetes (AKS/EKS)</Link></li>
                <li><Link href="/managed-services/sre-observability" className="hover:text-brand-red transition-colors">SRE & Observability</Link></li>
              </ul>
            </div>

            {/* Col 3: Cybersecurity & DR */}
            <div>
              <p className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
                Security & Continuity
              </p>
              <ul className="space-y-2.5 text-sm">
                <li><Link href="/managed-services/managed-cybersecurity" className="hover:text-brand-red transition-colors">Managed Security</Link></li>
                <li><Link href="/managed-services/managed-detection-response" className="hover:text-brand-red transition-colors">24/7 SOC & MDR</Link></li>
                <li><Link href="/managed-services/cyber-essentials-certification" className="hover:text-brand-red transition-colors">Cyber Essentials UK</Link></li>
                <li><Link href="/managed-services/vulnerability-management" className="hover:text-brand-red transition-colors">Vulnerability Mgmt</Link></li>
                <li><Link href="/managed-services/backup-disaster-recovery" className="hover:text-brand-red transition-colors">Disaster Recovery (DR)</Link></li>
                <li><Link href="/managed-services/microsoft-365-management" className="hover:text-brand-red transition-colors">Microsoft 365 Security</Link></li>
                <li><Link href="/managed-services/managed-ai-operations" className="hover:text-brand-red transition-colors">Managed AI Ops</Link></li>
                <li><Link href="/service-level-agreements" className="hover:text-brand-red transition-colors">SLA Commitments</Link></li>
              </ul>
            </div>

            {/* Col 4: Consulting & Portals */}
            <div>
              <p className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
                Engagement & Tools
              </p>
              <ul className="space-y-2.5 text-sm">
                <li><Link href="/service-finder" className="text-white hover:text-brand-red font-medium transition-colors">Interactive Service Finder</Link></li>
                <li><Link href="/request-it-assessment" className="text-brand-red hover:text-brand-red-hover font-semibold transition-colors">Request IT Assessment</Link></li>
                <li><Link href="/request-consultation" className="hover:text-brand-red transition-colors">Book Consultation</Link></li>
                <li><Link href="/how-we-work" className="hover:text-brand-red transition-colors">7-Step Delivery Process</Link></li>
                <li><Link href="/case-studies" className="hover:text-brand-red transition-colors">Client Case Studies</Link></li>
                <li><Link href="/about" className="hover:text-brand-red transition-colors">About Devopstrio</Link></li>
                <li><Link href="/contact" className="hover:text-brand-red transition-colors">Contact Global Offices</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal, Copyright & Corporate Links */}
        <div className="mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div>
            <p>
              © {new Date().getFullYear()} {companyData.legalName}. All rights reserved. Registered in England & Wales.
            </p>
            <p className="mt-0.5">
              Headquarters: 128 City Road, London, EC1V 2NX, United Kingdom.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a 
              href={companyData.corporateWebsite}
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              Corporate Site <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a 
              href={companyData.socials.linkedin}
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a 
              href={companyData.socials.github}
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a 
              href={companyData.socials.twitter}
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Twitter/X
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
