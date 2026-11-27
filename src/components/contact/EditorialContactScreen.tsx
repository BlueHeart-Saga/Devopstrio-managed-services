"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  MapPin, 
  Phone, 
  Mail, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles,
  ExternalLink,
  Linkedin,
  Twitter,
  Github,
  Instagram
} from "lucide-react";
import { companyData } from "@/data/companyData";

interface OfficePin {
  id: string;
  name: string;
  city: string;
  role: string;
  address: string;
  phone: string;
  email: string;
  country: string;
  mapUrl: string;
  x: number; // percentage coordinate on dark map SVG
  y: number;
}

const officeLocations: OfficePin[] = [
  {
    id: "london-hq",
    name: "London (Head Office)",
    city: "London",
    role: "Head Office",
    address: "128 City Road, London, EC1V 2NX",
    phone: "+44 1784 640216",
    email: "info@devopstrioglobal.com",
    country: "United Kingdom",
    mapUrl: "https://www.google.com/maps/place/Devopstrio+ltd/@51.5245288,-0.1367657,14z/data=!3m1!5s0x4875cee4157f1139:0xd249cf37df391616!4m10!1m2!2m1!1sdevopstrio+ltd+uk!3m6!1s0x48760b08b17623d1:0x6617df320c1480ed!8m2!3d51.5272553!4d-0.0887416!15sChFkZXZvcHN0cmlvIGx0ZCB1a5IBEHNvZnR3YXJlX2NvbXBhbnngAQA!16s%2Fg%2F11s90s3cf8",
    x: 46,
    y: 38,
  },
  {
    id: "tennessee",
    name: "Tennessee (Sub-Regional)",
    city: "Mt Juliet",
    role: "Sub-Regional Office",
    address: "522 Aventura Dr, Mt Juliet, Tennessee 37122",
    phone: "+44 1784 640216",
    email: "info@devopstrioglobal.com",
    country: "United States",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=522+Aventura+Dr,+Mt+Juliet,+Tennessee+37122+United+States",
    x: 24,
    y: 44,
  },
  {
    id: "bengaluru",
    name: "Bengaluru (Corporate)",
    city: "Bengaluru",
    role: "Corporate Office",
    address: "Embassy Golf Links Business Park, Bengaluru 560071",
    phone: "0461 2940062",
    email: "info@devopstrioglobal.com",
    country: "India",
    mapUrl: "https://maps.app.goo.gl/vdAe8XAb242GweER9",
    x: 70,
    y: 56,
  },
  {
    id: "chennai",
    name: "Chennai (Tech & Ops)",
    city: "Chennai",
    role: "Technology & Operations Center",
    address: "Primus Building, SP-7A, Guindy Industrial Estate, Chennai 600032",
    phone: "0461 2940062",
    email: "info@devopstrioglobal.com",
    country: "India",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Primus+Building+Guindy+Industrial+Estate+Chennai+600032",
    x: 73,
    y: 59,
  },
  {
    id: "thoothukudi",
    name: "India Delivery Center",
    city: "Thoothukudi",
    role: "India Delivery Center",
    address: "Harbor View Tech Park, Express Highway, Thoothukudi 628001",
    phone: "0461 2940062",
    email: "info@devopstrioglobal.com",
    country: "India",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Thoothukudi+Tamil+Nadu",
    x: 71,
    y: 65,
  },
];

const steps = [
  { id: "name", label: "Name", placeholder: "Enter your name", type: "text" },
  { id: "email", label: "Email", placeholder: "Enter your corporate email", type: "email" },
  { id: "phone", label: "Phone", placeholder: "Enter your phone (optional)", type: "tel" },
  { id: "message", label: "Inquiry", placeholder: "Tell us about your requirements", type: "text" },
];

export default function EditorialContactScreen() {
  const [selectedOffice, setSelectedOffice] = useState<OfficePin>(officeLocations[0]);
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleNext = () => {
    setErrorMsg("");
    const currentField = steps[currentStep].id as keyof typeof formData;
    const value = formData[currentField].trim();

    if (currentStep === 0 && !value) {
      setErrorMsg("Please enter your name");
      return;
    }
    if (currentStep === 1) {
      if (!value) {
        setErrorMsg("Please enter your email");
        return;
      }
      if (!/\S+@\S+\.\S+/.test(value)) {
        setErrorMsg("Please enter a valid email address");
        return;
      }
    }

    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setSubmitted(true);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleNext();
    }
  };

  const resetForm = () => {
    setFormData({ name: "", email: "", phone: "", message: "" });
    setCurrentStep(0);
    setSubmitted(false);
    setErrorMsg("");
  };

  return (
    <div className="w-full relative rounded-3xl bg-[#08090b] border border-white/[0.08] text-white shadow-2xl overflow-hidden">
      {/* Subtle Radial Glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-rose-500/[0.03] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-rose-500/[0.02] rounded-full blur-3xl pointer-events-none" />

      {/* TOP HEADER BAR */}
      <div className="px-6 sm:px-10 pt-8 pb-6 border-b border-white/[0.06] flex items-center justify-between text-xs tracking-wider text-zinc-400">
        <div className="flex items-center gap-6">
          <span className="text-zinc-500 font-mono">Contacts</span>
          <div className="flex items-center gap-2 text-white font-medium tracking-normal text-sm sm:text-base">
            <span>Devopstrio</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-400 border border-rose-500/30">
              MSP 24/7
            </span>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <a
            href={`tel:${companyData.phone}`}
            className="hidden md:inline-block font-mono text-zinc-300 hover:text-white transition-colors tracking-tight"
          >
            {companyData.phoneDisplay}
          </a>
          <span className="font-mono text-white text-sm sm:text-base tracking-widest font-light">
            07 <span className="text-zinc-600">/ 07</span>
          </span>
        </div>
      </div>

      {/* MAIN SCREEN BODY */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px] relative">
        {/* LEFT COLUMN: Contact Header, Info, & Multi-step Input */}
        <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between space-y-10 z-10">
          {/* Main Title with Vertical Crimson Accent */}
          <div className="space-y-4">
            <div className="flex items-center gap-3.5">
              <span className="w-1.5 h-12 rounded-full bg-rose-500 shrink-0 shadow-[0_0_12px_rgba(244,63,94,0.6)]" />
              <div>
                <p className="text-[11px] font-medium tracking-widest uppercase text-zinc-400">
                  How to contact us
                </p>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-light text-white tracking-tight leading-none mt-1">
                  Contacts
                </h1>
              </div>
            </div>
          </div>

          {/* 3-Column Info Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
            {/* Address Column */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-zinc-400">
                <MapPin className="w-3.5 h-3.5 text-rose-500" />
                <span className="font-semibold text-zinc-300">Address</span>
              </div>
              <div className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
                <p className="text-white font-medium">{selectedOffice.city}</p>
                <p className="line-clamp-2 mt-0.5">{selectedOffice.address}</p>
                <a
                  href={selectedOffice.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-rose-400 hover:text-rose-300 mt-1 font-mono transition-colors"
                >
                  Map view <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </div>
            </div>

            {/* Phone Column */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-zinc-400">
                <Phone className="w-3.5 h-3.5 text-rose-500" />
                <span className="font-semibold text-zinc-300">Phone</span>
              </div>
              <div className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
                <a
                  href={`tel:${selectedOffice.phone}`}
                  className="text-white font-mono hover:text-rose-400 transition-colors block"
                >
                  {selectedOffice.phone}
                </a>
                <p className="text-[11px] text-zinc-500 mt-0.5">24/7 Operations Desk</p>
              </div>
            </div>

            {/* E-mail Column */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-zinc-400">
                <Mail className="w-3.5 h-3.5 text-rose-500" />
                <span className="font-semibold text-zinc-300">E-mail</span>
              </div>
              <div className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
                <a
                  href={`mailto:${selectedOffice.email}`}
                  className="text-white hover:text-rose-400 transition-colors block truncate"
                >
                  {selectedOffice.email}
                </a>
                <p className="text-[11px] text-zinc-500 mt-0.5">Rapid dispatch &amp; SLAs</p>
              </div>
            </div>
          </div>

          {/* Interactive Get in touch Input Section */}
          <div className="pt-6 border-t border-white/[0.06] space-y-6">
            <div className="flex items-center gap-2.5">
              <span className="w-1 h-4 rounded-full bg-rose-500" />
              <span className="text-xs uppercase tracking-widest text-zinc-300 font-semibold">
                Get in touch
              </span>
            </div>

            {!submitted ? (
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="relative flex-1">
                    <input
                      type={steps[currentStep].type}
                      value={formData[steps[currentStep].id as keyof typeof formData]}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          [steps[currentStep].id]: e.target.value,
                        })
                      }
                      onKeyDown={handleKeyDown}
                      placeholder={steps[currentStep].placeholder}
                      autoFocus
                      className="w-full bg-transparent text-xl sm:text-2xl md:text-3xl font-light text-white placeholder-zinc-600 focus:outline-none tracking-tight pb-3 border-b border-zinc-700/80 focus:border-rose-500 transition-colors"
                    />
                    {errorMsg && (
                      <p className="text-xs text-rose-400 mt-1 font-mono absolute -bottom-5 left-0">
                        {errorMsg}
                      </p>
                    )}
                  </div>

                  <button
                    onClick={handleNext}
                    className="flex items-center gap-2 group text-zinc-300 hover:text-white transition-colors shrink-0"
                  >
                    <span className="text-sm font-medium hidden sm:inline">
                      {currentStep === steps.length - 1 ? "Submit" : "Next"}
                    </span>
                    <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-rose-500 group-hover:bg-rose-500/10 transition-all">
                      <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </button>
                </div>

                {/* Step Indicators and Back button */}
                <div className="flex items-center justify-between text-xs text-zinc-500 pt-2 font-mono">
                  <div className="flex items-center gap-3">
                    {steps.map((s, idx) => (
                      <button
                        key={s.id}
                        onClick={() => {
                          setErrorMsg("");
                          setCurrentStep(idx);
                        }}
                        className={`transition-all ${
                          idx === currentStep
                            ? "text-rose-400 font-bold"
                            : idx < currentStep
                            ? "text-zinc-300"
                            : "text-zinc-600"
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>

                  {currentStep > 0 && (
                    <button
                      onClick={() => setCurrentStep((prev) => prev - 1)}
                      className="flex items-center gap-1 text-zinc-400 hover:text-white transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Back
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="p-6 rounded-2xl bg-zinc-900/60 border border-rose-500/20 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <CheckCircle2 className="w-7 h-7 text-rose-500 shrink-0" />
                  <div>
                    <h4 className="text-white font-medium text-base">Inquiry Dispatched</h4>
                    <p className="text-xs text-zinc-400">
                      Thank you, {formData.name || "valued partner"}. Our regional lead will respond within 15 minutes.
                    </p>
                  </div>
                </div>
                <button
                  onClick={resetForm}
                  className="text-xs font-mono text-rose-400 hover:text-rose-300 underline shrink-0"
                >
                  Send another
                </button>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Dark Blueprint Map & Vertical Navigation */}
        <div className="lg:col-span-5 relative bg-[#060709] border-t lg:border-t-0 lg:border-l border-white/[0.06] overflow-hidden min-h-[380px] flex flex-col justify-between p-6 sm:p-10">
          {/* STYLIZED VECTOR ROADMAP BACKGROUND */}
          <div className="absolute inset-0 pointer-events-none opacity-40">
            <svg
              className="w-full h-full object-cover"
              viewBox="0 0 600 600"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255, 255, 255, 0.03)" strokeWidth="1" />
                </pattern>
                <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#e11d48" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#e11d48" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Grid Background */}
              <rect width="600" height="600" fill="url(#gridPattern)" />

              {/* Glowing Ambient Core */}
              <circle cx="300" cy="300" r="280" fill="url(#mapGlow)" />

              {/* Angled Road / Highway Lines */}
              <path
                d="M -50 120 L 650 480"
                stroke="rgba(255, 255, 255, 0.12)"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <path
                d="M -50 120 L 650 480"
                stroke="rgba(255, 255, 255, 0.06)"
                strokeWidth="2"
                strokeDasharray="8 8"
              />
              <path
                d="M 120 -50 L 480 650"
                stroke="rgba(255, 255, 255, 0.08)"
                strokeWidth="6"
              />
              <path
                d="M 50 450 L 550 150"
                stroke="rgba(255, 255, 255, 0.10)"
                strokeWidth="4"
              />
              <path
                d="M 0 320 Q 250 200 600 280"
                stroke="rgba(255, 255, 255, 0.07)"
                strokeWidth="3"
                fill="none"
              />

              {/* Secondary avenues */}
              <line x1="80" y1="180" x2="520" y2="180" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="2" />
              <line x1="120" y1="380" x2="580" y2="380" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="2" />
              <line x1="280" y1="50" x2="280" y2="550" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="2" />

              {/* Geometric Polygon Overlay (matches screenshot angled polygon) */}
              <polygon
                points="240,140 480,220 420,500 160,420"
                fill="rgba(255, 255, 255, 0.015)"
                stroke="rgba(255, 255, 255, 0.05)"
                strokeWidth="1"
              />
            </svg>
          </div>

          {/* INTERACTIVE OFFICE PINS ON MAP */}
          <div className="absolute inset-0 z-10 pointer-events-auto">
            {officeLocations.map((office) => {
              const isSelected = selectedOffice.id === office.id;
              return (
                <button
                  key={office.id}
                  onClick={() => setSelectedOffice(office)}
                  style={{ left: `${office.x}%`, top: `${office.y}%` }}
                  title={`${office.name} — Click to view`}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer p-2 focus:outline-none"
                >
                  <div className="relative flex items-center justify-center">
                    {/* Pulsing ring if selected */}
                    {isSelected && (
                      <span className="absolute w-8 h-8 rounded-full bg-rose-500/30 animate-ping" />
                    )}
                    <span
                      className={`w-3.5 h-3.5 rounded-full border-2 transition-all shadow-lg flex items-center justify-center ${
                        isSelected
                          ? "bg-rose-500 border-white scale-125 shadow-[0_0_12px_rgba(244,63,94,0.8)]"
                          : "bg-white/90 border-black/80 hover:scale-110"
                      }`}
                    >
                      <span
                        className={`w-1 h-1 rounded-full ${
                          isSelected ? "bg-white" : "bg-black"
                        }`}
                      />
                    </span>
                  </div>

                  {/* Micro Tooltip */}
                  <span
                    className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 whitespace-nowrap text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-white/10 text-white transition-opacity ${
                      isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    {office.city}
                  </span>
                </button>
              );
            })}
          </div>

          {/* TOP RIGHT SUBTLE LABEL */}
          <div className="relative z-20 flex justify-end">
            <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 bg-black/40 px-2.5 py-1 rounded-full border border-white/[0.04]">
              {selectedOffice.role}
            </span>
          </div>

          {/* VERTICAL RIGHT NAVIGATION (as in the screenshot) */}
          <div className="relative z-20 flex justify-end my-auto py-8">
            <ul className="space-y-3.5 text-right text-xs">
              <li>
                <Link
                  href="/about"
                  className="text-zinc-500 hover:text-white transition-colors"
                >
                  About company
                </Link>
              </li>
              <li>
                <Link
                  href="/managed-services"
                  className="text-zinc-500 hover:text-white transition-colors"
                >
                  Our services
                </Link>
              </li>
              <li>
                <Link
                  href="/industries"
                  className="text-zinc-500 hover:text-white transition-colors"
                >
                  Industries
                </Link>
              </li>
              <li>
                <Link
                  href="/how-we-work"
                  className="text-zinc-500 hover:text-white transition-colors"
                >
                  Delivery Model
                </Link>
              </li>
              <li>
                <Link
                  href="/about#accreditations"
                  className="text-zinc-500 hover:text-white transition-colors"
                >
                  Accreditations
                </Link>
              </li>
              <li className="flex items-center justify-end gap-2 text-white font-medium">
                <span>Contacts</span>
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.9)]" />
              </li>
            </ul>
          </div>

          {/* OFFICE SWITCHER PILLS (Mobile & Quick Selection) */}
          <div className="relative z-20 flex flex-wrap gap-1.5 justify-end">
            {officeLocations.map((office) => (
              <button
                key={office.id}
                onClick={() => setSelectedOffice(office)}
                className={`text-[10px] font-mono px-2.5 py-1 rounded-md border transition-all ${
                  selectedOffice.id === office.id
                    ? "bg-rose-500/15 text-rose-400 border-rose-500/40"
                    : "bg-black/50 text-zinc-400 border-white/[0.08] hover:text-white hover:border-zinc-600"
                }`}
              >
                {office.city}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM FOOTER BAR */}
      <div className="px-6 sm:px-10 py-5 border-t border-white/[0.06] flex items-center justify-between text-xs text-zinc-500">
        <span className="font-mono text-zinc-400">
          07 <span className="text-zinc-600">/ 07</span>
        </span>

        {/* Social Links matching screenshot */}
        <div className="flex items-center gap-6 text-zinc-400">
          <a
            href={companyData.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-white transition-colors text-[11px]"
          >
            <Linkedin className="w-3.5 h-3.5 text-zinc-400" />
            <span className="hidden sm:inline">LinkedIn</span>
          </a>
          <a
            href={companyData.socials.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-white transition-colors text-[11px]"
          >
            <Twitter className="w-3.5 h-3.5 text-zinc-400" />
            <span className="hidden sm:inline">Twitter</span>
          </a>
          <a
            href={companyData.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-white transition-colors text-[11px]"
          >
            <Github className="w-3.5 h-3.5 text-zinc-400" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </div>
      </div>
    </div>
  );
}
