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
    // Simulate submission
    setSubmitted(true);
  };

  return (
    <div className="bg-black min-h-screen py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Info Column (5 Cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
                Schedule a Strategic Technology Consultation
              </h1>
              <p className="text-base text-zinc-300 mt-4 leading-relaxed">
                Meet with our senior enterprise cloud architects, DevOps leads, or cybersecurity practitioners. We will analyze your infrastructure bottlenecks, review your SLAs, and tailor an operational roadmap.
              </p>
            </div>

            <div className="space-y-4 text-sm text-zinc-300">
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-zinc-900/40">
                <Clock className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block text-sm font-semibold mb-1">Rapid 2-Hour Discovery Response</strong>
                  <span className="text-sm text-zinc-300 font-semibold leading-relaxed">Your consultation request is routed directly to a senior lead engineer, not an outsourced telemarketing pool.</span>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-2xl bg-zinc-900/40">
                <ShieldCheck className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block text-sm font-semibold mb-1">Strict Confidentiality & Mutual NDA</strong>
                  <span className="text-sm text-zinc-300 font-semibold leading-relaxed">All architecture diagrams, configurations, and internal discussions are held in strict commercial confidence.</span>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-2xl bg-zinc-900/40">
                <CheckCircle2 className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block text-sm font-semibold mb-1">Zero Sales Pressure</strong>
                  <span className="text-sm text-zinc-300 font-semibold leading-relaxed">We focus on technical problem-solving, architectural clarity, and transparent pricing.</span>
                </div>
              </div>
            </div>

            {/* Direct Contact Details */}
            <div className="p-6 rounded-2xl bg-zinc-900/40 space-y-3 text-sm">
              <p className="font-semibold text-white uppercase tracking-wider text-xs">
                Direct Contact Channels
              </p>
              <div className="flex items-center gap-3 text-zinc-200">
                <PhoneCall className="w-4 h-4 text-brand-red shrink-0" />
                <span>UK Operations: <strong>{companyData.phoneDisplay}</strong></span>
              </div>
              <div className="flex items-center gap-3 text-zinc-200">
                <Mail className="w-4 h-4 text-brand-red shrink-0" />
                <span>Email: <strong>{companyData.email}</strong></span>
              </div>
              <div className="flex items-center gap-3 text-zinc-300">
                <MapPin className="w-4 h-4 text-brand-red shrink-0" />
                <span>Head Office: 128 City Road, London, EC1V 2NX</span>
              </div>
            </div>
          </div>

          {/* Right Form Column (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-2xl bg-zinc-900/40 relative">
              {submitted ? (
                <div className="text-center py-12 space-y-4 animate-in fade-in">
                  <div className="w-16 h-16 rounded-full bg-brand-red/10 flex items-center justify-center mx-auto text-brand-red">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    Consultation Request Received
                  </h3>
                  <p className="text-sm text-zinc-300 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-white">{formData.fullName}</strong>. A Devopstrio principal architect has received your details and will contact you at <strong className="text-white">{formData.workEmail}</strong> within 2 business hours.
                  </p>
                  <div className="pt-4">
                    <Link
                      href="/"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-brand-red hover:text-brand-red-hover"
                    >
                      Return to Homepage <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-2xl font-bold text-white pb-3 border-b border-zinc-800/50">
                    Request Consultation
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-semibold text-zinc-300 block mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. David Harrison"
                        className="w-full px-4 py-3 rounded-xl bg-zinc-900/80 text-white text-sm placeholder:text-zinc-400 focus:ring-2 focus:ring-brand-red focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-zinc-300 block mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        name="workEmail"
                        required
                        value={formData.workEmail}
                        onChange={handleChange}
                        placeholder="david@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-zinc-900/80 text-white text-sm placeholder:text-zinc-400 focus:ring-2 focus:ring-brand-red focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-semibold text-zinc-300 block mb-1.5">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        name="companyName"
                        required
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder="Company Ltd"
                        className="w-full px-4 py-3 rounded-xl bg-zinc-900/80 text-white text-sm placeholder:text-zinc-400 focus:ring-2 focus:ring-brand-red focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-zinc-300 block mb-1.5">
                        Country / Location *
                      </label>
                      <select
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-zinc-900/80 text-white text-sm focus:ring-2 focus:ring-brand-red focus:outline-none"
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
                      <label className="text-sm font-semibold text-zinc-300 block mb-1.5">
                        Business Size (Employees)
                      </label>
                      <select
                        name="businessSize"
                        value={formData.businessSize}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-zinc-900/80 text-white text-sm focus:ring-2 focus:ring-brand-red focus:outline-none"
                      >
                        <option value="1-19">1 - 19 Employees (Startup)</option>
                        <option value="20-99">20 - 99 Employees (SME)</option>
                        <option value="100-499">100 - 499 Employees (Mid-Market)</option>
                        <option value="500+">500+ Employees (Enterprise)</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-zinc-300 block mb-1.5">
                        Required Primary Service
                      </label>
                      <select
                        name="requiredService"
                        value={formData.requiredService}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-zinc-900/80 text-white text-sm focus:ring-2 focus:ring-brand-red focus:outline-none"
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
                    <label className="text-sm font-semibold text-zinc-300 block mb-1.5">
                      Tell us about your requirements or current challenges
                    </label>
                    <textarea
                      name="requirements"
                      rows={4}
                      value={formData.requirements}
                      onChange={handleChange}
                      placeholder="e.g. We are experiencing high AWS monthly spend, need 24/7 incident response, and want to achieve Cyber Essentials certification."
                      className="w-full px-4 py-3 rounded-xl bg-zinc-900/80 text-white text-sm placeholder:text-zinc-400 focus:ring-2 focus:ring-brand-red focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-base font-semibold transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    Submit Consultation Request
                  </button>

                  <p className="text-xs text-zinc-300 text-center pt-2">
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
