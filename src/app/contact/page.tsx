"use client";

import React, { useState } from "react";
import { companyData } from "@/data/companyData";
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageSquare, 
  ExternalLink, 
  Send, 
  CheckCircle2 
} from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    office: "London (Head Office)",
    message: "",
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
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light text-white tracking-wide leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            Contact <span className="font-normal text-rose-500">Devopstrio</span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed font-normal">
            Reach our regional operations teams across the United Kingdom, United States, and India.
          </p>
        </div>

        {/* Global Offices Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companyData.offices.map((office, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-zinc-950/70 border border-white/[0.08] hover:border-zinc-700/80 hover:bg-zinc-900/60 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-light text-white flex items-center gap-2 tracking-wide">
                    <MapPin className="w-5 h-5 text-rose-500" />
                    {office.city}
                  </h3>
                  {office.isHeadquarters && (
                    <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-rose-500/15 text-rose-400 border border-rose-500/30">
                      Head Office
                    </span>
                  )}
                </div>

                <p className="text-xs font-semibold text-rose-500 uppercase tracking-wider mb-2">{office.role}</p>

                <p className="text-sm text-zinc-400 font-normal leading-relaxed mb-4 whitespace-pre-line">
                  {office.address}
                </p>

                {office.phone && (
                  <p className="text-sm text-zinc-400 font-normal mb-1 flex items-center gap-2">
                    <Phone className="w-4 h-4 text-rose-500" />
                    <span>{office.phone}</span>
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-white/[0.06] mt-4">
                <a
                  href={office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-zinc-400 hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  Open in Google Maps <ExternalLink className="w-3.5 h-3.5 text-rose-500" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Contact & Direct Inquiry */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Direct channels (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-light text-white tracking-wide">
              Immediate Assistance <span className="font-normal text-rose-500">Channels</span>
            </h2>

            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-zinc-950/70 border border-white/[0.08] flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500 shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-light text-white tracking-wide mb-0.5">Telephone</h4>
                  <p className="text-xs text-zinc-400 mb-1 font-normal">Direct inquiries & support line</p>
                  <a href={`tel:${companyData.phone}`} className="text-rose-500 font-semibold text-sm hover:underline">
                    {companyData.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-zinc-950/70 border border-white/[0.08] flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500 shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-light text-white tracking-wide mb-0.5">Email</h4>
                  <p className="text-xs text-zinc-400 mb-1 font-normal">Managed services & partnerships</p>
                  <a href={`mailto:${companyData.email}`} className="text-rose-500 font-semibold text-sm hover:underline">
                    {companyData.email}
                  </a>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-zinc-950/70 border border-white/[0.08] flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-light text-white tracking-wide mb-0.5">WhatsApp Business</h4>
                  <p className="text-xs text-zinc-400 mb-1 font-normal">Rapid message dispatch</p>
                  <a href={companyData.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-400 font-semibold text-sm hover:underline">
                    {companyData.whatsapp}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Contact Form (7 cols) */}
          <div className="lg:col-span-7 p-8 rounded-2xl bg-zinc-950/70 border border-white/[0.08]">
            {submitted ? (
              <div className="text-center py-10 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-rose-500 mx-auto" />
                <h3 className="text-xl font-light text-white tracking-wide">Message Dispatched</h3>
                <p className="text-sm text-zinc-400 max-w-sm mx-auto font-normal">
                  Thank you, <strong className="text-white font-medium">{formData.name}</strong>. An engineer will follow up shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-light text-white tracking-wide pb-3 border-b border-white/[0.06]">
                  Send a Direct Message
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-zinc-400 block mb-1.5">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/[0.08] text-white text-sm placeholder:text-zinc-500 focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-zinc-400 block mb-1.5">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/[0.08] text-white text-sm placeholder:text-zinc-500 focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-zinc-400 block mb-1.5">Message</label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can Devopstrio assist your technology operations?"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/[0.08] text-white text-sm placeholder:text-zinc-500 focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-semibold shadow-[0_0_20px_rgba(225,29,72,0.35)] transition-all flex items-center justify-center gap-2 active:scale-98"
                >
                  <Send className="w-4 h-4" /> Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
