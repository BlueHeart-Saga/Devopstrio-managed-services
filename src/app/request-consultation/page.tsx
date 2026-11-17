"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  CheckCircle2, 
  Send, 
  PhoneCall, 
  ShieldCheck, 
  Clock, 
  Mail,
  MapPin,
  ArrowRight
} from "lucide-react";
import { companyData } from "@/data/companyData";

export default function RequestConsultationPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    workEmail: "",
    companyName: "",
    country: "United Kingdom",
    businessSize: "20-99",
    requiredService: "managed-it",
    currentTech: "azure",
    engagementType: "fully-managed",
    requirements: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-black min-h-screen py-16 md:py-24 text-white font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Info Column (5 Cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h1 className="text-3xl sm:text-5xl font-light text-white tracking-wide leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
                Schedule a Strategic <span className="font-normal text-rose-500">Technology Consultation</span>
              </h1>
              <p className="text-base text-zinc-400 mt-4 leading-relaxed font-normal">
                Meet with our senior enterprise cloud architects, DevOps leads, or cybersecurity practitioners. We will analyze your infrastructure bottlenecks, review your SLAs, and tailor an operational roadmap.
              </p>
            </div>

            <div className="space-y-4 text-sm text-zinc-400">
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-zinc-950/70 border border-white/[0.08]">
                <Clock className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block text-sm font-light tracking-wide mb-1">Rapid 2-Hour Discovery Response</strong>
                  <span className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">Your consultation request is routed directly to a senior lead engineer, not an outsourced telemarketing pool.</span>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-2xl bg-zinc-950/70 border border-white/[0.08]">
                <ShieldCheck className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block text-sm font-light tracking-wide mb-1">Strict Confidentiality & Mutual NDA</strong>
                  <span className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">All architecture diagrams, configurations, and internal discussions are held in strict commercial confidence.</span>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-2xl bg-zinc-950/70 border border-white/[0.08]">
                <CheckCircle2 className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block text-sm font-light tracking-wide mb-1">Zero Sales Pressure</strong>
                  <span className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">We focus on technical problem-solving, architectural clarity, and transparent pricing.</span>
                </div>
              </div>
            </div>

            {/* Direct Contact Details */}
            <div className="p-6 rounded-2xl bg-zinc-950/70 border border-white/[0.08] space-y-3 text-sm">
              <p className="font-semibold text-rose-500 uppercase tracking-wider text-xs">
                Direct Contact Channels
              </p>
              <div className="flex items-center gap-3 text-zinc-300">
                <PhoneCall className="w-4 h-4 text-rose-500 shrink-0" />
                <span>UK Operations: <strong className="text-white font-medium">{companyData.phoneDisplay}</strong></span>
              </div>
              <div className="flex items-center gap-3 text-zinc-300">
                <Mail className="w-4 h-4 text-rose-500 shrink-0" />
                <span>Email: <strong className="text-white font-medium">{companyData.email}</strong></span>
              </div>
              <div className="flex items-center gap-3 text-zinc-400">
                <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
                <span>Head Office: 128 City Road, London, EC1V 2NX</span>
              </div>
            </div>
          </div>

          {/* Right Form Column (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-2xl bg-zinc-950/70 border border-white/[0.08] relative">
              {submitted ? (
                <div className="text-center py-12 space-y-4 animate-in fade-in">
                  <div className="w-16 h-16 rounded-full bg-rose-500/10 flex items-center justify-center mx-auto text-rose-500">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-light text-white tracking-wide">
                    Consultation Request Received
                  </h3>
                  <p className="text-sm text-zinc-400 max-w-md mx-auto leading-relaxed font-normal">
                    Thank you, <strong className="text-white font-medium">{formData.fullName}</strong>. A Devopstrio principal architect has received your details and will contact you at <strong className="text-white font-medium">{formData.workEmail}</strong> within 2 business hours.
                  </p>
                  <div className="pt-4">
                    <Link
                      href="/"
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-rose-500 hover:text-rose-400"
                    >
                      Return to Homepage <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-xl sm:text-2xl font-light text-white tracking-wide pb-3 border-b border-white/[0.06]">
                    Request Consultation
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium text-zinc-400 block mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. David Harrison"
                        className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/[0.08] text-white text-sm placeholder:text-zinc-500 focus:ring-2 focus:ring-rose-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-medium text-zinc-400 block mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        name="workEmail"
                        required
                        value={formData.workEmail}
                        onChange={handleChange}
                        placeholder="david@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/[0.08] text-white text-sm placeholder:text-zinc-500 focus:ring-2 focus:ring-rose-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium text-zinc-400 block mb-1.5">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        name="companyName"
                        required
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder="Company Ltd"
                        className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/[0.08] text-white text-sm placeholder:text-zinc-500 focus:ring-2 focus:ring-rose-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-medium text-zinc-400 block mb-1.5">
                        Country / Location *
                      </label>
                      <select
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/[0.08] text-white text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                      >
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="United States">United States</option>
                        <option value="Europe">Europe (EU)</option>
                        <option value="Australia">Australia</option>
                        <option value="India">India</option>
                        <option value="Other">Other International</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium text-zinc-400 block mb-1.5">
                        Business Size (Employees)
                      </label>
                      <select
                        name="businessSize"
                        value={formData.businessSize}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/[0.08] text-white text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                      >
                        <option value="1-19">1 - 19 Employees (Startup)</option>
                        <option value="20-99">20 - 99 Employees (SME)</option>
                        <option value="100-499">100 - 499 Employees (Mid-Market)</option>
                        <option value="500+">500+ Employees (Enterprise)</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-medium text-zinc-400 block mb-1.5">
                        Required Primary Service
                      </label>
                      <select
                        name="requiredService"
                        value={formData.requiredService}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/[0.08] text-white text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                      >
                        <option value="managed-it">Managed IT Services & Helpdesk</option>
                        <option value="azure">Microsoft Azure Managed Services</option>
                        <option value="aws">AWS Managed Services</option>
                        <option value="devops">Managed DevOps & Kubernetes</option>
                        <option value="cybersecurity">Managed Cybersecurity & SOC</option>
                        <option value="finops">Cloud Cost Optimization (FinOps)</option>
                        <option value="disaster-recovery">Backup & Disaster Recovery</option>
                        <option value="consulting">Technology Consulting / vCIO</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-zinc-400 block mb-1.5">
                      Tell us about your requirements or current challenges
                    </label>
                    <textarea
                      name="requirements"
                      rows={4}
                      value={formData.requirements}
                      onChange={handleChange}
                      placeholder="e.g. We are experiencing high AWS monthly spend, need 24/7 incident response, and want to achieve Cyber Essentials certification."
                      className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/[0.08] text-white text-sm placeholder:text-zinc-500 focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-semibold shadow-[0_0_20px_rgba(225,29,72,0.35)] transition-all flex items-center justify-center gap-2 active:scale-98"
                  >
                    <Send className="w-4 h-4" />
                    Submit Consultation Request
                  </button>

                  <p className="text-xs text-zinc-500 text-center pt-2 font-normal">
                    Protected by Devopstrio Privacy Policy. Your information is never sold or shared with third parties.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
