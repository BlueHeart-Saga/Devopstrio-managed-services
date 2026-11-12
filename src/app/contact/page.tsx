"use client";

import React, { useState } from "react";
import Link from "next/link";
import { companyData } from "@/data/companyData";
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageSquare, 
  Clock, 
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
    <div className="bg-black min-h-screen py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Contact Devopstrio
          </h1>
          <p className="text-base text-zinc-300 leading-relaxed">
            Reach our regional operations teams across the United Kingdom, United States, and India.
          </p>
        </div>

        {/* Global Offices Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companyData.offices.map((office, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-zinc-900/40 hover:bg-zinc-900/70 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-brand-red" />
                    {office.city}
                  </h3>
                  {office.isHeadquarters && (
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-brand-red/15 text-brand-red">
                      Head Office
                    </span>
                  )}
                </div>

                <p className="text-sm font-semibold text-brand-red mb-2">{office.role}</p>

                <p className="text-sm text-zinc-300 font-semibold leading-relaxed mb-4 whitespace-pre-line">
                  {office.address}
                </p>

                {office.phone && (
                  <p className="text-sm text-zinc-300 font-semibold mb-1 flex items-center gap-2">
                    <Phone className="w-4 h-4 text-brand-red" />
                    <span>{office.phone}</span>
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-zinc-800/50 mt-4">
                <a
                  href={office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-zinc-300 hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  Open in Google Maps <ExternalLink className="w-4 h-4 text-brand-red" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Contact & Direct Inquiry */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Direct channels (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Immediate Assistance Channels
            </h2>

            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-zinc-900/40 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-red/10 flex items-center justify-center text-brand-red shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-white mb-0.5">Telephone</h4>
                  <p className="text-sm text-zinc-300 mb-1 font-semibold">Direct inquiries & support line</p>
                  <a href={`tel:${companyData.phone}`} className="text-brand-red font-semibold text-base hover:underline">
                    {companyData.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-zinc-900/40 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-red/10 flex items-center justify-center text-brand-red shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-white mb-0.5">Email</h4>
                  <p className="text-sm text-zinc-300 mb-1 font-semibold">Managed services & partnerships</p>
                  <a href={`mailto:${companyData.email}`} className="text-brand-red font-semibold text-base hover:underline">
                    {companyData.email}
                  </a>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-zinc-900/40 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-red/10 flex items-center justify-center text-brand-red shrink-0">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-white mb-0.5">WhatsApp Business</h4>
                  <p className="text-sm text-zinc-300 mb-1 font-semibold">Rapid message dispatch</p>
                  <a href={companyData.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-400 font-semibold text-base hover:underline">
                    {companyData.whatsapp}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Contact Form (7 cols) */}
          <div className="lg:col-span-7 p-8 rounded-2xl bg-zinc-900/40">
            {submitted ? (
              <div className="text-center py-10 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-brand-red mx-auto" />
                <h3 className="text-xl font-bold text-white">Message Dispatched</h3>
                <p className="text-sm text-zinc-300 max-w-sm mx-auto font-semibold">
                  Thank you, <strong className="text-white">{formData.name}</strong>. An engineer will follow up shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-bold text-white pb-3 border-b border-zinc-800/50">
                  Send a Direct Message
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-semibold text-zinc-300 block mb-1.5">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      className="w-full px-4 py-3 rounded-xl bg-zinc-900/80 text-white text-sm placeholder:text-zinc-400 focus:ring-2 focus:ring-brand-red focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-zinc-300 block mb-1.5">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-zinc-900/80 text-white text-sm placeholder:text-zinc-400 focus:ring-2 focus:ring-brand-red focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold text-zinc-300 block mb-1.5">Message</label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can Devopstrio assist your technology operations?"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-900/80 text-white text-sm placeholder:text-zinc-400 focus:ring-2 focus:ring-brand-red focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-base font-semibold transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" /> Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
