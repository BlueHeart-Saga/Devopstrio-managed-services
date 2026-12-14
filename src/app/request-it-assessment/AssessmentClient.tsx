"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  CheckCircle2, 
  Send, 
  ArrowRight,
  TrendingDown,
  Lock,
  Server
} from "lucide-react";

export default function AssessmentClient() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [formData, setFormData] = useState({
    fullName: "",
    workEmail: "",
    companyName: "",
    phone: "",
    numUsers: "25-100",
    numDevices: "25-100",
    cloudPlatforms: "Azure",
    currentProvider: "",
    securityCompliance: "Cyber Essentials",
    assessmentObjective: "cost-and-security",
    details: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "assessment", website_url: honeypot, ...formData }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.error || "We could not send your request. Please try again.");
      }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "We could not send your request. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-black min-h-screen py-16 md:py-24 text-white font-sans">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-3xl sm:text-5xl font-light text-white tracking-wide leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            Request a Free Comprehensive <span className="font-normal text-rose-500">IT & Cloud Assessment</span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed font-normal">
            Gain complete visibility into your technology estate. Our senior architects inspect your cloud architecture, network security, endpoint patch levels, and monthly cloud spend to identify vulnerabilities and waste.
          </p>
        </div>

        {/* 3 Value Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-zinc-950/70 border border-white/[0.08] space-y-2">
            <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500 mb-3">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-base font-light text-white tracking-wide">Vulnerability & Risk Audit</h3>
            <p className="text-sm text-zinc-400 font-normal leading-relaxed">
              External perimeter scan checking for exposed open ports, unpatched software CVEs, and compliance gaps.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-950/70 border border-white/[0.08] space-y-2">
            <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500 mb-3">
              <TrendingDown className="w-6 h-6" />
            </div>
            <h3 className="text-base font-light text-white tracking-wide">FinOps Cloud Cost Review</h3>
            <p className="text-sm text-zinc-400 font-normal leading-relaxed">
              Identify oversized virtual machines, forgotten snapshots, and idle cloud compute to pinpoint 20-40% savings.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-950/70 border border-white/[0.08] space-y-2">
            <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500 mb-3">
              <Server className="w-6 h-6" />
            </div>
            <h3 className="text-base font-light text-white tracking-wide">Disaster Recovery Readiness</h3>
            <p className="text-sm text-zinc-400 font-normal leading-relaxed">
              Validate your backup immutability, RTO/RPO metrics, and recovery viability against modern ransomware tactics.
            </p>
          </div>
        </div>

        {/* The Form */}
        <div className="p-8 sm:p-12 rounded-2xl bg-zinc-950/70 border border-white/[0.08] relative">
          {submitted ? (
            <div className="text-center py-12 space-y-4 animate-in fade-in">
              <div className="w-16 h-16 rounded-full bg-rose-500/10 flex items-center justify-center mx-auto text-rose-500">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-light text-white tracking-wide">
                Assessment Request Submitted
              </h3>
              <p className="text-sm text-zinc-400 max-w-md mx-auto leading-relaxed font-normal">
                Thank you, <strong className="text-white font-medium">{formData.fullName}</strong>. Our senior solutions architect has received your assessment specifications and will connect with you to arrange the non-intrusive discovery phase.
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
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="border-b border-white/[0.06] pb-4">
                <h3 className="text-xl sm:text-2xl font-light text-white tracking-wide">
                  Assessment Intake Questionnaire
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1 font-normal">
                  Provide high-level details about your current technology estate to help us prepare your assessment scope.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-medium text-zinc-400 block mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/[0.08] text-white text-sm placeholder:text-zinc-500 focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-zinc-400 block mb-1.5">
                    Corporate Email *
                  </label>
                  <input
                    type="email"
                    name="workEmail"
                    required
                    value={formData.workEmail}
                    onChange={handleChange}
                    placeholder="sarah@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/[0.08] text-white text-sm placeholder:text-zinc-500 focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
                    placeholder="Company Name"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/[0.08] text-white text-sm placeholder:text-zinc-500 focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-zinc-400 block mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+44 1784 640216"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/[0.08] text-white text-sm placeholder:text-zinc-500 focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label className="text-xs font-medium text-zinc-400 block mb-1.5">
                    Number of Users
                  </label>
                  <select
                    name="numUsers"
                    value={formData.numUsers}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/[0.08] text-white text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  >
                    <option value="1-24">1 - 24 Users</option>
                    <option value="25-100">25 - 100 Users</option>
                    <option value="101-300">101 - 300 Users</option>
                    <option value="300+">300+ Users</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium text-zinc-400 block mb-1.5">
                    Cloud Platforms
                  </label>
                  <select
                    name="cloudPlatforms"
                    value={formData.cloudPlatforms}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/[0.08] text-white text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  >
                    <option value="Azure">Microsoft Azure & M365</option>
                    <option value="AWS">Amazon Web Services (AWS)</option>
                    <option value="GCP">Google Cloud Platform</option>
                    <option value="Multi-Cloud">Multi-Cloud (AWS + Azure)</option>
                    <option value="On-Premise">Primarily On-Premise / Hybrid</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium text-zinc-400 block mb-1.5">
                    Primary Assessment Goal
                  </label>
                  <select
                    name="assessmentObjective"
                    value={formData.assessmentObjective}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/[0.08] text-white text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  >
                    <option value="cost-and-security">Cost Reduction & Security</option>
                    <option value="cyber-essentials">Cyber Essentials Readiness</option>
                    <option value="cloud-modernization">Cloud Modernization & SRE</option>
                    <option value="it-helpdesk">Workplace IT & Device Management</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-zinc-400 block mb-1.5">
                  Current IT Setup, Pain Points or Special Focus
                </label>
                <textarea
                  name="details"
                  rows={4}
                  value={formData.details}
                  onChange={handleChange}
                  placeholder="Describe your current IT provider arrangement, current pain points, and what you hope to achieve from this assessment."
                  className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/[0.08] text-white text-sm placeholder:text-zinc-500 focus:ring-2 focus:ring-rose-500 focus:outline-none"
                />
              </div>

              {/* Honeypot: hidden from people, filled in only by bots */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>
                  Website
                  <input
                    type="text"
                    name="website_url"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </label>
              </div>

              {error && (
                <p role="alert" className="text-sm text-rose-400 text-center">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={sending}
                className="w-full py-3.5 px-6 rounded-full bg-rose-600 hover:bg-rose-500 disabled:opacity-60 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-semibold shadow-[0_0_20px_rgba(225,29,72,0.35)] transition-all flex items-center justify-center gap-2 active:scale-98"
              >
                <Send className="w-4 h-4" />
                {sending ? "Sending…" : "Request Free Assessment"}
              </button>

              <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-400 pt-2 font-normal">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-rose-500" />
                  100% Free & Zero Obligation
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-rose-500" />
                  NDA Covered
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-rose-500" />
                  Comprehensive Executive Report
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
