import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Award, CheckCircle2 } from "lucide-react";
import { companyData } from "@/data/companyData";
import { RepresentativeCTA } from "@/components/ui/RepresentativeCTA";

// 10 Certification Badges (Real brand images from main corporate repository)
const ourCerts = Array.from({ length: 10 }, (_, i) => ({
  name: `Certification Badge ${i + 1}`,
  src: `/webp/assets/About-page/our-Certification/Group_${i + 1}.webp`,
}));

// Compliance Framework Logos & Standards (FDA, GDPR, NHS DSPT, ISO, NIST)
type ComplianceItem = {
  name: string;
  src?: string;
  isTextBadge?: boolean;
};

const complianceLogos: ComplianceItem[] = [
  { name: "FDA", src: "/webp/assets/About-page/complience-Logos/FDA.webp" },
  { name: "GDPR", src: "/webp/assets/About-page/complience-Logos/GDPR.webp" },
  { name: "NHS DSPT", isTextBadge: true },
  { name: "ISO", src: "/webp/assets/About-page/complience-Logos/ISO.webp" },
  { name: "NIST", src: "/webp/assets/About-page/complience-Logos/NIST.webp" },
];

export function AboutAchievements() {
  return (
    <div id="accreditations" className="space-y-24">
      {/* ─────────────────────────────────────────────────────────────
          1st Segment: Certifications Scrolling Marquee
      ───────────────────────────────────────────────────────────── */}
      <div className="space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-2 text-rose-500 text-sm sm:text-base font-semibold uppercase tracking-wider">
            <Award className="w-5 h-5" />
            <span>Verified Credentials</span>
          </div>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">
            Our <span className="font-normal text-rose-500">Certifications</span>
          </h3>
          <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
            Continuous engineering credentials across major cloud, DevOps, and enterprise software ecosystems.
          </p>
        </div>

        {/* Marquee with left & right gradient fade masks */}
        <div className="relative w-full overflow-hidden py-4 border-y border-white/[0.06] bg-zinc-950/40">
          <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-36 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-36 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

          <div className="animate-marquee-scroll flex items-center gap-8 sm:gap-12">
            {[...ourCerts, ...ourCerts, ...ourCerts].map((item, idx) => (
              <div
                key={idx}
                className="w-36 sm:w-44 h-20 sm:h-24 flex items-center justify-center shrink-0 p-2 rounded-xl bg-zinc-900/40 border border-white/[0.05] hover:border-rose-500/30 transition-all"
              >
                <Image
                  src={item.src}
                  alt={item.name}
                  width={160}
                  height={64}
                  loading="lazy"
                  className="max-h-16 max-w-full object-contain select-none pointer-events-none transition-transform hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          2nd Segment: Compliance Frameworks Reverse Marquee
      ───────────────────────────────────────────────────────────── */}
      <div className="space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-2 text-rose-500 text-sm sm:text-base font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-5 h-5" />
            <span>Governance &amp; Trust</span>
          </div>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">
            Compliance <span className="font-normal text-rose-500">Frameworks</span>
          </h3>
          <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
            Strict adherence to international data privacy, information security, and regulatory mandates.
          </p>
        </div>

        {/* Reverse Marquee */}
        <div className="relative w-full overflow-hidden py-4 border-y border-white/[0.06] bg-zinc-950/40">
          <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-36 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-36 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

          <div className="animate-marquee-scroll-reverse flex items-center gap-8 sm:gap-12">
            {[...complianceLogos, ...complianceLogos, ...complianceLogos, ...complianceLogos].map((item, idx) => (
              <div
                key={idx}
                className="w-36 sm:w-44 h-20 sm:h-24 flex items-center justify-center shrink-0 p-3 rounded-xl bg-zinc-900/40 border border-white/[0.05] hover:border-rose-500/30 transition-all"
              >
                {item.isTextBadge ? (
                  <div className="flex flex-col items-center justify-center text-center px-2">
                    <span className="text-xs sm:text-sm font-semibold text-rose-400 tracking-wider uppercase">
                      NHS DSPT
                    </span>
                    <span className="text-[10px] sm:text-xs text-zinc-400 font-medium tracking-wide">
                      Standards Met
                    </span>
                  </div>
                ) : (
                  <Image
                    src={item.src!}
                    alt={item.name}
                    width={140}
                    height={56}
                    loading="lazy"
                    className="max-h-14 max-w-full object-contain select-none pointer-events-none filter brightness-95 hover:brightness-110 transition-all"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          Verified Standards & Cloud Partnerships
      ───────────────────────────────────────────────────────────── */}
      <div className="space-y-8 pt-6 border-t border-white/[0.06]">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-light text-white tracking-wide">
            Accreditations &amp; <span className="font-normal text-rose-500">Cloud Partnerships</span>
          </h3>
          <p className="text-sm sm:text-base text-zinc-300 mt-2 font-normal leading-relaxed">
            Formally certified competencies and international information security standards.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {companyData.certifications.map((cert, idx) => (
            <div
              key={idx}
              className="p-7 rounded-2xl bg-zinc-950/70 border border-white/[0.08] hover:border-rose-500/30 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-rose-500 uppercase tracking-wider">
                    {cert.badge}
                  </span>
                  <ShieldCheck className="w-5 h-5 text-rose-500" />
                </div>
                <h4 className="text-lg sm:text-xl font-normal text-white tracking-wide">{cert.name}</h4>
                <p className="text-sm sm:text-base text-zinc-300 mt-2 font-normal leading-relaxed">
                  {cert.description}
                </p>
              </div>
            </div>
          ))}

          {/* 6th Card: Borderless Simple Text with Premium UI */}
          <div className="p-7 rounded-2xl border-0 bg-transparent flex flex-col justify-center items-start relative overflow-hidden select-none group">
            {/* Ambient subtle rose glow */}
            <div className="absolute -top-10 -right-10 w-44 h-44 bg-rose-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-rose-500/15 transition-all" />

            <div className="relative z-10 space-y-2">
              <p className="text-4xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight drop-shadow-sm">
                300<span className="font-normal text-rose-500">+</span>
              </p>
              <h4 className="text-xl sm:text-2xl font-light text-white tracking-wide">
                Trusted Partnerships
              </h4>
              <p className="text-sm sm:text-base text-zinc-400 font-light leading-relaxed max-w-sm">
                Global technology alliances and ecosystem integrations powering modern enterprise infrastructure.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          5th Segment: Final Partnership Conversion CTA
      ───────────────────────────────────────────────────────────── */}
      <div className="pt-4">
        <RepresentativeCTA
          title="Let's Build A More Resilient"
          highlightText="Enterprise Future."
          description="Talk to our senior technology architects about how Devopstrio can transform your IT operations, multi-cloud platforms, and cybersecurity posture under strict enterprise SLAs."
          primaryBtnText="SCHEDULE A CONSULTATION"
          primaryBtnHref="/request-consultation"
          secondaryBtnText="CONTACT GLOBAL OFFICES"
          secondaryBtnHref="/contact"
        />
      </div>
    </div>
  );
}

export default AboutAchievements;
