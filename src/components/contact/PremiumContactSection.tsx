"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { companyData } from "@/data/companyData";

export default function PremiumContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errorMsg) setErrorMsg("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      setErrorMsg("Please enter a valid corporate email.");
      return;
    }
    if (!formData.message.trim()) {
      setErrorMsg("Please share your message or operational requirement.");
      return;
    }

    setSubmitted(true);
    setErrorMsg("");
  };

  const resetForm = () => {
    setFormData({ name: "", email: "", phone: "", message: "" });
    setSubmitted(false);
    setErrorMsg("");
  };

  return (
    <div className="w-full relative rounded-3xl bg-[#090a0c] border border-white/[0.08] text-white p-8 sm:p-12 md:p-16 lg:p-20 shadow-2xl overflow-hidden">
      {/* Subtle ambient lighting */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-rose-500/[0.02] rounded-full blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* LEFT COLUMN: Editorial Typography & Modernist Geometry */}
        <div className="lg:col-span-6 relative pr-0 lg:pr-6 select-none">
          <div className="relative inline-block">
            <h2 className="font-editorial text-6xl sm:text-7xl md:text-8xl lg:text-[7.5rem] text-white font-normal leading-[0.88] tracking-tight uppercase">
              <span className="block">LET&apos;S</span>
              <span className="block">GET IN</span>
              <span className="block text-zinc-100">TOUCH</span>
            </h2>

            {/* Modernist Geometric Graphic (matches reference design) */}
            <div className="absolute top-2 -right-4 sm:right-6 md:right-10 lg:-right-6 w-20 h-24 pointer-events-none">
              <svg
                viewBox="0 0 100 120"
                className="w-16 h-20 sm:w-20 sm:h-24 overflow-visible"
              >
                {/* Solid Ivory Circle */}
                <circle cx="50" cy="22" r="14" fill="#f4f4f5" />
                {/* Tilted Wireframe Semicircle with Chord Line */}
                <path
                  d="M 20 40 L 92 84 A 42 42 0 0 1 20 40 Z"
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.4)"
                  strokeWidth="1.25"
                />
              </svg>
            </div>
          </div>

          <p className="mt-8 text-xs sm:text-sm font-mono uppercase tracking-widest text-zinc-500 max-w-sm">
            Continuous Senior-Level Technology Stewardship &bull; 24/7/365 Global SLA
          </p>
        </div>

        {/* RIGHT COLUMN: Minimalist Form & Location Footers */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-12">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Field 1: FULL NAME */}
              <div className="space-y-1 border-b border-white/20 focus-within:border-white transition-colors pb-2">
                <div className="flex items-center justify-between text-[11px] font-mono tracking-widest uppercase text-zinc-400">
                  <label htmlFor="name" className="cursor-pointer">
                    FULL NAME
                  </label>
                  <span className="text-zinc-500">*</span>
                </div>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder=""
                  autoComplete="name"
                  className="w-full bg-transparent text-white text-base sm:text-lg focus:outline-none font-light tracking-wide pt-1"
                />
              </div>

              {/* Row 2: EMAIL & PHONE */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {/* EMAIL */}
                <div className="space-y-1 border-b border-white/20 focus-within:border-white transition-colors pb-2">
                  <div className="flex items-center justify-between text-[11px] font-mono tracking-widest uppercase text-zinc-400">
                    <label htmlFor="email" className="cursor-pointer">
                      EMAIL
                    </label>
                    <span className="text-zinc-500">*</span>
                  </div>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder=""
                    autoComplete="email"
                    className="w-full bg-transparent text-white text-base sm:text-lg focus:outline-none font-light tracking-wide pt-1"
                  />
                </div>

                {/* PHONE */}
                <div className="space-y-1 border-b border-white/20 focus-within:border-white transition-colors pb-2">
                  <div className="flex items-center justify-between text-[11px] font-mono tracking-widest uppercase text-zinc-400">
                    <label htmlFor="phone" className="cursor-pointer">
                      PHONE
                    </label>
                    <span className="text-zinc-500">*</span>
                  </div>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder=""
                    autoComplete="tel"
                    className="w-full bg-transparent text-white text-base sm:text-lg focus:outline-none font-light tracking-wide pt-1"
                  />
                </div>
              </div>

              {/* Field 3: MESSAGE */}
              <div className="space-y-1 border-b border-white/20 focus-within:border-white transition-colors pb-2">
                <div className="flex items-center justify-between text-[11px] font-mono tracking-widest uppercase text-zinc-400">
                  <label htmlFor="message" className="cursor-pointer">
                    MESSAGE
                  </label>
                  <span className="text-zinc-500">*</span>
                </div>
                <textarea
                  id="message"
                  name="message"
                  rows={2}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder=""
                  className="w-full bg-transparent text-white text-base sm:text-lg focus:outline-none font-light tracking-wide pt-1 resize-none"
                />
              </div>

              {/* Error message if any */}
              {errorMsg && (
                <p className="text-xs font-mono text-rose-400 tracking-wide">
                  {errorMsg}
                </p>
              )}

              {/* Submit Button (Clean Arrow on Far Right) */}
              <div className="flex items-center justify-end pt-2">
                <button
                  type="submit"
                  aria-label="Send message"
                  className="group flex items-center gap-3 text-white focus:outline-none cursor-pointer"
                >
                  <span className="text-xs font-mono tracking-widest uppercase text-zinc-400 group-hover:text-white transition-colors">
                    Submit
                  </span>
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:border-rose-500 group-hover:bg-rose-500 transition-all shadow-md">
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              </div>
            </form>
          ) : (
            <div className="p-8 rounded-2xl bg-zinc-950/80 border border-rose-500/30 space-y-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-8 h-8 text-rose-500 shrink-0" />
                <div>
                  <h4 className="text-lg font-light text-white tracking-wide">
                    Inquiry Dispatched
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-400 font-normal">
                    Thank you, <strong className="text-white font-medium">{formData.name}</strong>. Our senior engineers will follow up within 15 minutes.
                  </p>
                </div>
              </div>
              <div className="pt-2 flex justify-end">
                <button
                  onClick={resetForm}
                  className="text-xs font-mono text-rose-400 hover:text-rose-300 underline cursor-pointer"
                >
                  Send another inquiry &rarr;
                </button>
              </div>
            </div>
          )}

          {/* Regional Location Footers (Matching LEDUC & SPRUCE GROVE in reference) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-white/[0.08]">
            {/* Location 1: London HQ */}
            <div className="space-y-2">
              <h4 className="text-[11px] font-mono tracking-widest uppercase text-white font-semibold">
                LONDON
              </h4>
              <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider leading-relaxed space-y-0.5">
                <p>128 CITY ROAD | EC1V 2NX</p>
                <p>UNITED KINGDOM</p>
                <a
                  href={`tel:${companyData.phone}`}
                  className="text-zinc-400 hover:text-rose-400 transition-colors block pt-1"
                >
                  {companyData.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Location 2: Americas & Global Operations */}
            <div className="space-y-2">
              <h4 className="text-[11px] font-mono tracking-widest uppercase text-white font-semibold">
                AMERICAS &amp; INDIA
              </h4>
              <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider leading-relaxed space-y-0.5">
                <p>522 AVENTURA DR | TN 37122</p>
                <p>EMBASSY GOLF LINKS | BLR 560071</p>
                <a
                  href={`mailto:${companyData.email}`}
                  className="text-zinc-400 hover:text-rose-400 transition-colors block pt-1"
                >
                  {companyData.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
