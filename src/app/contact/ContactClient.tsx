"use client";

import React, { useState, useEffect } from "react";
import { companyData } from "@/data/companyData";
import { ContactHero } from "@/components/contact/ContactHero";
import PremiumContactSection from "@/components/contact/PremiumContactSection";
import PlushTile from "@/components/originkit/ui/plush-tile";
import BookshelfCoverFlip from "@/components/originkit/ui/bookshelf-cover-flip";
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageSquare, 
  ExternalLink, 
  Copy,
  Check,
  Sparkles
} from "lucide-react";

const LOCATION_BOOKS = [
  {
    title: "London, United Kingdom",
    spineTitle: "London — Head Office",
    monogram: "UK",
    address: "128 City Road, London, United Kingdom, EC1V 2NX",
    phone: "+44 1784 640216",
    mapUrl: "https://www.google.com/maps/place/Devopstrio+ltd/@51.5245288,-0.1367657,14z/data=!3m1!5s0x4875cee4157f1139:0xd249cf37df391616!4m10!1m2!2m1!1sdevopstrio+ltd+uk!3m6!1s0x48760b08b17623d1:0x6617df320c1480ed!8m2!3d51.5272553!4d-0.0887416!15sChFkZXZvcHN0cmlvIGx0ZCB1a5IBEHNvZnR3YXJlX2NvbXBhbnngAQA!16s%2Fg%2F11s90s3cf8",
    spineColor: "#1e0b12",
    coverColor: "#14080e",
    textColor: "#FFFFFF",
  },
  {
    title: "London, United Kingdom",
    spineTitle: "London — Support Office",
    monogram: "UK",
    address: "167-169 Great Portland Street, 5th Floor, London, W1W 5PF",
    phone: "+44 1784 640216",
    mapUrl: "https://www.google.com/maps/place/Devopstrio+Ltd/@51.5217329,-0.1816995,14z/data=!3m1!5s0x48761b2a2ad5bccd:0x14f0e4cbfee2283a!4m10!1m2!2m1!1sdevopstrio+ltd+uk!3m6!1s0x48761bf02b1933c7:0x47453e7d1b549278!8m2!3d51.5217329!4d-0.1435907!15sChFkZXZvcHN0cmlvIGx0ZCB1a5IBHWNvbXB1dGVyX3N1cHBvcnRfYW5kX3NlcnZpY2Vz4AEA!16s%2Fg%2F11zcnb2t_d",
    spineColor: "#18101f",
    coverColor: "#120a1a",
    textColor: "#FFFFFF",
  },
  {
    title: "Tennessee, United States",
    spineTitle: "Tennessee — Sub-Regional Office",
    monogram: "US",
    address: "522 Aventura Dr, Mt Juliet, Tennessee, 37122 United States",
    phone: "+44 1784 640216",
    mapUrl: "https://maps.google.com/?q=522+Aventura+Dr,+Mt+Juliet,+TN+37122",
    spineColor: "#0f172a",
    coverColor: "#080e18",
    textColor: "#FFFFFF",
  },
  {
    title: "Bengaluru, India",
    spineTitle: "Bengaluru — Corporate Office",
    monogram: "IN",
    address: "Embassy Golf Links Business Park, Bengaluru, Karnataka-560071, India",
    phone: "0461 2940062",
    mapUrl: "https://maps.app.goo.gl/vdAe8XAb242GweER9",
    spineColor: "#1c1408",
    coverColor: "#130d05",
    textColor: "#FFFFFF",
  },
  {
    title: "Chennai, India",
    spineTitle: "Chennai — Technology & Operations",
    monogram: "IN",
    address: "Ground Floor, Primus Building, Door No. SP – 7A, Guindy Industrial Estate, SIDCO Industrial Estate, Chennai 600032",
    phone: "0461 2940062",
    mapUrl: "https://maps.app.goo.gl/8pytBuRQstcSHqtR7",
    spineColor: "#1e0b16",
    coverColor: "#14080e",
    textColor: "#FFFFFF",
  },
  {
    title: "Thoothukudi, India",
    spineTitle: "Thoothukudi — Innovation Hub",
    monogram: "IN",
    address: "4/ 367, Rajeev Colony, Pasuvanthanai, 628718 Thoothukudi, Tamilnadu, IN",
    phone: "0461 2940062",
    mapUrl: "https://maps.app.goo.gl/gsrJPp7h2zbzQTPP9",
    spineColor: "#091917",
    coverColor: "#051211",
    textColor: "#FFFFFF",
  },
];

export default function ContactClient() {
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  useEffect(() => {
    // Automatically smooth scroll down to the contact form section when landing on /contact
    if (typeof window !== "undefined") {
      const hash = window.location.hash;
      if (!hash || hash === "#contact-form") {
        const timer = setTimeout(() => {
          if (window.scrollY < 200) {
            const formElement = document.getElementById("contact-form");
            if (formElement) {
              formElement.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }
        }, 500);
        return () => clearTimeout(timer);
      }
    }
  }, []);

  const handleCopy = (text: string, key: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedItem(key);
      setTimeout(() => setCopiedItem(null), 2000);
    }
  };

  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-rose-500 selection:text-white">
      {/* HERO SECTION: Interactive MagicRings Background with Clean Heading (Ref: About Us Hero) */}
      <ContactHero />

      {/* SECTION 01: PREMIUM ARCHITECTURAL CONTACT SECTION (LET'S GET IN TOUCH) */}
      <section 
        id="contact-form"
        className="pt-8 sm:pt-12 pb-0 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08] scroll-mt-16 sm:scroll-mt-20"
      >
        <PremiumContactSection />
      </section>

      {/* SECTION 02: ALL REGIONAL OPERATIONS CENTERS (3D Bookshelf Location Cards Showcase) */}
      <section className="pt-6 sm:pt-10 pb-0 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="relative z-10 flex flex-col items-center text-center mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal text-white tracking-tight">
            Worldwide Operations & Hubs
          </h2>
        </div>

        {/* 3D Interactive Bookshelf Cover Flip Showcase (Borderline removed, black bg, no tip text) */}
        <div className="w-full flex flex-col items-center justify-center bg-black">
          <div className="w-full h-[600px] sm:h-[680px] flex items-center justify-center overflow-hidden">
            <BookshelfCoverFlip
              books={LOCATION_BOOKS}
              background="#000000"
              size={680}
              placement={{ y: -6 }}
              label="Devopstrio MSP"
              style={{ width: "100%", height: "100%" }}
            />
          </div>
        </div>
      </section>

      {/* SECTION 03: SLA GUARANTEE STRIP (Premium Glassmorphic Card, No Icons) */}
      <section className="pt-4 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="relative rounded-3xl p-8 sm:p-10 backdrop-blur-2xl bg-white/[0.03] border border-white/[0.12] shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] overflow-hidden transition-all duration-300 hover:border-white/[0.2] hover:bg-white/[0.04]">
          {/* Subtle Top Specular Glass Reflection */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />
          
          {/* Ambient Glass Glow Highlights */}
          <div className="absolute -top-24 -left-24 w-72 h-72 bg-rose-500/[0.08] rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-white/[0.03] rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-3xl">
              <h4 className="text-xl sm:text-2xl font-light text-white tracking-tight">
                Contractual 15-Minute Critical Incident Response
              </h4>
              <p className="text-sm sm:text-base text-zinc-400 font-light leading-relaxed">
                Every enterprise contract backed by strict financial-grade SLAs and ISO 27001 aligned processes.
              </p>
            </div>

            <div className="shrink-0 flex items-center">
              <div className="px-5 py-2.5 rounded-full bg-white/[0.04] backdrop-blur-xl border border-white/[0.1] shadow-inner text-xs sm:text-sm text-zinc-200 font-mono tracking-wider">
                <span className="text-white font-medium">99.99% SLA on Cloud Pro (multi-zone)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: DIRECT ACCESS & PLUSH TILE EXPERIENCE (Borderless, Cardless, Pure Black Minimal Design) */}
      <section className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* LEFT COLUMN: Pure PlushTile (Card and border lines removed) */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative w-full aspect-square max-w-[440px] h-[340px] sm:h-[400px] md:h-[440px] flex items-center justify-center">
              <PlushTile background="#000000" image="/logo/logo.webp" />
            </div>
          </div>

          {/* RIGHT COLUMN: Simple Short Quote + Borderless Contact Details */}
          <div className="lg:col-span-7 space-y-6">
            {/* Simple Short Quote (Tag removed) */}
            <div>
              <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-light text-white tracking-tight leading-snug">
                &ldquo;Behind every reliable architecture is a team that truly cares.&rdquo;
              </blockquote>
            </div>

            {/* Direct Contact Lines (Borderless, Cardless, Clean Minimal Typography) */}
            <div className="space-y-4 pt-2">
              {/* Item 1: UK Phone */}
              <div className="flex items-center justify-between py-1 group">
                <div className="space-y-0.5">
                  <span className="text-xs uppercase tracking-wider text-zinc-400 font-mono flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-rose-500" />
                    United Kingdom Office
                  </span>
                  <a
                    href="tel:+441784640216"
                    className="text-lg sm:text-xl font-mono text-white group-hover:text-rose-400 transition-colors block font-medium"
                  >
                    +44 1784 640216
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("+44 1784 640216", "uk-tel")}
                  className="p-2 rounded-lg text-zinc-400 hover:text-white transition-colors flex items-center gap-1.5 text-xs font-mono"
                  title="Copy UK Phone"
                  aria-label="Copy UK Phone"
                >
                  {copiedItem === "uk-tel" ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-400 hidden sm:inline">Copied</span>
                    </>
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Item 2: India Delivery Center */}
              <div className="flex items-center justify-between py-1 group">
                <div className="space-y-0.5">
                  <span className="text-xs uppercase tracking-wider text-zinc-400 font-mono flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-rose-500" />
                    India Delivery Center
                  </span>
                  <a
                    href="tel:+914612940062"
                    className="text-lg sm:text-xl font-mono text-white group-hover:text-rose-400 transition-colors block font-medium"
                  >
                    0461 2940062
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("0461 2940062", "in-tel")}
                  className="p-2 rounded-lg text-zinc-400 hover:text-white transition-colors flex items-center gap-1.5 text-xs font-mono"
                  title="Copy India Phone"
                  aria-label="Copy India Phone"
                >
                  {copiedItem === "in-tel" ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-400 hidden sm:inline">Copied</span>
                    </>
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Item 3: WhatsApp Direct */}
              <div className="flex items-center justify-between py-1 group">
                <div className="space-y-0.5">
                  <span className="text-xs uppercase tracking-wider text-emerald-400 font-mono flex items-center gap-2">
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                    WhatsApp Direct
                  </span>
                  <a
                    href="https://wa.me/447471482903"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg sm:text-xl font-mono text-white group-hover:text-emerald-400 transition-colors block font-medium"
                  >
                    +44 7471 482903
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href="https://wa.me/447471482903"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-emerald-400 hover:text-emerald-300 underline"
                  >
                    Chat &rarr;
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy("+44 7471 482903", "whatsapp")}
                    className="p-2 rounded-lg text-zinc-400 hover:text-white transition-colors flex items-center gap-1.5 text-xs font-mono"
                    title="Copy WhatsApp Number"
                    aria-label="Copy WhatsApp Number"
                  >
                    {copiedItem === "whatsapp" ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span className="text-emerald-400 hidden sm:inline">Copied</span>
                      </>
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Item 4: General Inquiries Email */}
              <div className="flex items-center justify-between py-1 group">
                <div className="space-y-0.5">
                  <span className="text-xs uppercase tracking-wider text-zinc-400 font-mono flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-rose-500" />
                    General Inquiries
                  </span>
                  <a
                    href="mailto:info@devopstrioglobal.com"
                    className="text-lg sm:text-xl font-mono text-white group-hover:text-rose-400 transition-colors block font-medium"
                  >
                    info@devopstrioglobal.com
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("info@devopstrioglobal.com", "info-mail")}
                  className="p-2 rounded-lg text-zinc-400 hover:text-white transition-colors flex items-center gap-1.5 text-xs font-mono"
                  title="Copy Info Email"
                  aria-label="Copy Info Email"
                >
                  {copiedItem === "info-mail" ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-400 hidden sm:inline">Copied</span>
                    </>
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
