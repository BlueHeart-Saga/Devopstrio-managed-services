"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ConsultationHero } from "@/components/consultation/ConsultationHero";
import { 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft,
  ShieldCheck, 
  Clock, 
  Lock,
  Phone, 
  Mail, 
  MapPin, 
  Server, 
  Cloud, 
  Terminal, 
  Cpu, 
  FileText, 
  Users, 
  Sparkles,
  MessageSquare,
  Building2,
  Calendar,
  Layers,
  Award,
  Loader2
} from "lucide-react";
import { companyData } from "@/data/companyData";

const availableServices = [
  "Managed IT Support",
  "Cloud Architecture & Ops",
  "DevOps Automation & CI/CD",
  "Cybersecurity & SOC",
  "Kubernetes & SRE",
  "Cloud Cost (FinOps) Optimization",
];

const cloudPlatforms = [
  "Amazon Web Services (AWS)",
  "Microsoft Azure",
  "Google Cloud Platform (GCP)",
  "Hybrid / On-Premise",
  "Microsoft 365 / Workspace",
];

export default function RequestConsultationPage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [formData, setFormData] = useState({
    // Step 1: Business Details
    fullName: "",
    workEmail: "",
    phone: "",
    companyName: "",
    country: "United Kingdom",
    businessSize: "50-249 employees",
    // Step 2: Service Requirements
    selectedServices: ["Cloud Architecture & Ops"] as string[],
    primaryCloud: "Microsoft Azure",
    challenges: "",
    timeline: "Within 30 Days",
    meetingPreference: "Video Conference (Teams / Meet)",
    requestNda: true,
  });

  const toggleService = (svc: string) => {
    setFormData((prev) => {
      const exists = prev.selectedServices.includes(svc);
      return {
        ...prev,
        selectedServices: exists
          ? prev.selectedServices.filter((s) => s !== svc)
          : [...prev.selectedServices, svc],
      };
    });
  };

  const handleStep1Next = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!formData.fullName.trim()) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (!formData.workEmail.trim() || !/\S+@\S+\.\S+/.test(formData.workEmail)) {
      setErrorMsg("Please enter a valid corporate email.");
      return;
    }
    if (!formData.companyName.trim()) {
      setErrorMsg("Please enter your company name.");
      return;
    }

    setStep(2);
    // Smooth scroll down to form area if needed
    const formElem = document.getElementById("consultation-form");
    if (formElem) {
      formElem.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleStep2Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.selectedServices.length === 0) {
      setErrorMsg("Please select at least one service focus.");
      return;
    }

    try {
      setLoading(true);
      setErrorMsg("");
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "consultation",
          fullName: formData.fullName,
          workEmail: formData.workEmail,
          phone: formData.phone,
          companyName: formData.companyName,
          country: formData.country,
          businessSize: formData.businessSize,
          selectedServices: formData.selectedServices,
          primaryCloud: formData.primaryCloud,
          challenges: formData.challenges,
          timeline: formData.timeline,
          meetingPreference: formData.meetingPreference,
          requestNda: formData.requestNda,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || "Failed to dispatch consultation request. Please try again.");
      }

      setSubmitted(true);
      setErrorMsg("");
    } catch (err: any) {
      setErrorMsg(err.message || "An error occurred while submitting your consultation request.");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      fullName: "",
      workEmail: "",
      phone: "",
      companyName: "",
      country: "United Kingdom",
      businessSize: "50-249 employees",
      selectedServices: ["Cloud Architecture & Ops"],
      primaryCloud: "Microsoft Azure",
      challenges: "",
      timeline: "Within 30 Days",
      meetingPreference: "Video Conference (Teams / Meet)",
      requestNda: true,
    });
    setStep(1);
    setSubmitted(false);
    setErrorMsg("");
  };

  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-rose-500 selection:text-white space-y-24 sm:space-y-32 pb-24">
      {/* ─────────────────────────────────────────────────────────────
          SECTION 01: Consultation Hero (<Orb /> WebGL Background)
      ───────────────────────────────────────────────────────────── */}
      <div className="space-y-12">
        <ConsultationHero />

        {/* 3 High-Trust Indicators Strip */}
        <div className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 sm:p-8 rounded-3xl bg-zinc-950/70 border border-white/[0.08] backdrop-blur-xl">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500 shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-medium text-white">Direct Technical Access</h4>
                <p className="text-xs text-zinc-400 mt-0.5">Meet senior cloud architects, not junior sales reps.</p>
              </div>
            </div>

            <div className="flex items-center gap-4 border-t md:border-t-0 md:border-l border-white/[0.08] pt-4 md:pt-0 md:pl-6">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500 shrink-0">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-medium text-white">Confidential &amp; Mutual NDA</h4>
                <p className="text-xs text-zinc-400 mt-0.5">Your architecture and data remain 100% private.</p>
              </div>
            </div>

            <div className="flex items-center gap-4 border-t md:border-t-0 md:border-l border-white/[0.08] pt-4 md:pt-0 md:pl-6">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500 shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-medium text-white">No-Obligation Consultation</h4>
                <p className="text-xs text-zinc-400 mt-0.5">Honest scoping, transparent pricing, zero pressure.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 02: Why Consult Devopstrio? (4 Benefits)
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-rose-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Value &amp; Partnership</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">
            Why Consult <span className="font-normal text-rose-500">Devopstrio?</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-normal">
            Whether migrating legacy workloads, solving performance degradation, or scaling 24/7 security monitoring, here is what you gain from our discovery session.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-7 rounded-3xl bg-zinc-950/70 border border-white/[0.08] hover:border-rose-500/30 transition-all space-y-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-light text-white tracking-wide">Senior Engineering Leadership</h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
              Every discovery call is led by certified cloud architects and SRE leads who have orchestrated multi-region enterprise platforms.
            </p>
          </div>

          <div className="p-7 rounded-3xl bg-zinc-950/70 border border-white/[0.08] hover:border-rose-500/30 transition-all space-y-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-light text-white tracking-wide">Actionable Infrastructure Insights</h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
              We pinpoint operational bottlenecks, security blindspots, and cloud spend inefficiencies before proposing any commercial contract.
            </p>
          </div>

          <div className="p-7 rounded-3xl bg-zinc-950/70 border border-white/[0.08] hover:border-rose-500/30 transition-all space-y-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-light text-white tracking-wide">Transparent Scoping &amp; Pricing</h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
              Clear milestone roadmaps, fixed monthly managed services SLAs, and zero vendor lock-in. Full ownership of your architecture remains yours.
            </p>
          </div>

          <div className="p-7 rounded-3xl bg-zinc-950/70 border border-white/[0.08] hover:border-rose-500/30 transition-all space-y-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-light text-white tracking-wide">Follow-the-Sun SLA Governance</h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
              Global operations centers across the UK, US, and India providing contractual &lt; 15-minute P1 incident response and 99.99% uptime.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 03: Two-Step Consultation Request Form
      ───────────────────────────────────────────────────────────── */}
      <section id="consultation-form" className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-8 scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-rose-500 font-semibold block">
            Step {step} of 2 &bull; {step === 1 ? "Business Profile" : "Technical Scope"}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">
            Request a <span className="font-normal text-rose-500">Consultation</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 font-normal">
            Complete the two-step brief below. We review all inquiries within 2 hours during active business operations.
          </p>
        </div>

        <div className="p-8 sm:p-12 rounded-3xl bg-zinc-950/90 border border-white/[0.08] backdrop-blur-2xl shadow-2xl relative">
          {!submitted ? (
            <div>
              {/* Step Progress Bar */}
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/[0.08]">
                <div className="flex items-center gap-3">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-bold transition-all ${
                    step === 1 ? "bg-rose-500 text-white shadow-[0_0_12px_rgba(244,63,94,0.6)]" : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
                  }`}>
                    {step > 1 ? "✓" : "01"}
                  </span>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-zinc-400">Step 01</p>
                    <p className="text-sm font-medium text-white">Your Business Details</p>
                  </div>
                </div>

                <div className="h-0.5 w-16 sm:w-32 bg-white/[0.1] hidden sm:block" />

                <div className="flex items-center gap-3">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-bold transition-all ${
                    step === 2 ? "bg-rose-500 text-white shadow-[0_0_12px_rgba(244,63,94,0.6)]" : "bg-zinc-900 text-zinc-500 border border-white/[0.08]"
                  }`}>
                    02
                  </span>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-zinc-400">Step 02</p>
                    <p className={`text-sm font-medium ${step === 2 ? "text-white" : "text-zinc-500"}`}>
                      Service Requirements
                    </p>
                  </div>
                </div>
              </div>

              {/* STEP 1: BUSINESS DETAILS */}
              {step === 1 && (
                <form onSubmit={handleStep1Next} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-mono uppercase tracking-wider text-zinc-300 block">
                        Full Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="John Smith"
                        className="w-full px-4 py-3.5 rounded-xl bg-zinc-900/80 border border-white/[0.08] text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:border-rose-500 transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono uppercase tracking-wider text-zinc-300 block">
                        Work Email <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.workEmail}
                        onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                        placeholder="john@company.com"
                        className="w-full px-4 py-3.5 rounded-xl bg-zinc-900/80 border border-white/[0.08] text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:border-rose-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-mono uppercase tracking-wider text-zinc-300 block">
                        Company Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        placeholder="Acme Global Ltd"
                        className="w-full px-4 py-3.5 rounded-xl bg-zinc-900/80 border border-white/[0.08] text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:border-rose-500 transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono uppercase tracking-wider text-zinc-300 block">
                        Direct Phone <span className="text-zinc-500 font-normal">(Optional)</span>
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+44 20 ..."
                        className="w-full px-4 py-3.5 rounded-xl bg-zinc-900/80 border border-white/[0.08] text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:border-rose-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-mono uppercase tracking-wider text-zinc-300 block">
                        Location / Country
                      </label>
                      <select
                        value={formData.country}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl bg-zinc-900/80 border border-white/[0.08] text-white text-sm focus:outline-none focus:border-rose-500 transition-colors"
                      >
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="United States">United States</option>
                        <option value="European Union">European Union</option>
                        <option value="India">India</option>
                        <option value="Australia / APAC">Australia / APAC</option>
                        <option value="Other">Other Region</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono uppercase tracking-wider text-zinc-300 block">
                        Business Scale
                      </label>
                      <select
                        value={formData.businessSize}
                        onChange={(e) => setFormData({ ...formData, businessSize: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl bg-zinc-900/80 border border-white/[0.08] text-white text-sm focus:outline-none focus:border-rose-500 transition-colors"
                      >
                        <option value="10-49 employees">10 - 49 employees</option>
                        <option value="50-249 employees">50 - 249 employees (Mid-Market)</option>
                        <option value="250-999 employees">250 - 999 employees</option>
                        <option value="1000+ employees">1,000+ employees (Enterprise)</option>
                      </select>
                    </div>
                  </div>

                  {errorMsg && (
                    <p className="text-xs text-rose-400 font-mono tracking-wide">{errorMsg}</p>
                  )}

                  <div className="pt-4 flex items-center justify-between">
                    <span className="text-xs text-zinc-500 flex items-center gap-1.5 font-mono">
                      <Lock className="w-3.5 h-3.5 text-rose-500" /> All details held in strict confidence.
                    </span>

                    <button
                      type="submit"
                      className="px-8 py-3.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-semibold shadow-[0_0_20px_rgba(225,29,72,0.35)] transition-all flex items-center gap-2 group cursor-pointer"
                    >
                      Continue to Requirements
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </form>
              )}

              {/* STEP 2: SERVICE REQUIREMENTS */}
              {step === 2 && (
                <form onSubmit={handleStep2Submit} className="space-y-8">
                  {/* Service multi-select pills */}
                  <div className="space-y-3">
                    <label className="text-xs font-mono uppercase tracking-wider text-zinc-300 block">
                      Primary Services Required <span className="text-zinc-500 font-normal">(Select all that apply)</span>
                    </label>
                    <div className="flex flex-wrap gap-2.5">
                      {availableServices.map((svc) => {
                        const isSelected = formData.selectedServices.includes(svc);
                        return (
                          <button
                            type="button"
                            key={svc}
                            onClick={() => toggleService(svc)}
                            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                              isSelected
                                ? "bg-rose-500/15 border-rose-500/60 text-white shadow-[0_0_12px_rgba(244,63,94,0.3)]"
                                : "bg-zinc-900/60 border-white/[0.08] text-zinc-400 hover:text-white hover:border-zinc-700"
                            }`}
                          >
                            {isSelected && <span className="mr-1.5 text-rose-400 font-bold">✓</span>}
                            {svc}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-mono uppercase tracking-wider text-zinc-300 block">
                        Primary Cloud / Infrastructure
                      </label>
                      <select
                        value={formData.primaryCloud}
                        onChange={(e) => setFormData({ ...formData, primaryCloud: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl bg-zinc-900/80 border border-white/[0.08] text-white text-sm focus:outline-none focus:border-rose-500 transition-colors"
                      >
                        {cloudPlatforms.map((cp) => (
                          <option key={cp} value={cp}>{cp}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono uppercase tracking-wider text-zinc-300 block">
                        Target Engagement Timeline
                      </label>
                      <select
                        value={formData.timeline}
                        onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl bg-zinc-900/80 border border-white/[0.08] text-white text-sm focus:outline-none focus:border-rose-500 transition-colors"
                      >
                        <option value="Immediate / Critical">Immediate / Urgent Need</option>
                        <option value="Within 30 Days">Within 30 Days</option>
                        <option value="1-3 Months">1 - 3 Months</option>
                        <option value="Exploratory">Exploratory / Budget Planning</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-zinc-300 block">
                      Main Technology Challenges / Project Scope
                    </label>
                    <textarea
                      rows={4}
                      value={formData.challenges}
                      onChange={(e) => setFormData({ ...formData, challenges: e.target.value })}
                      placeholder="e.g. We are seeking 24/7 cloud infrastructure management for our Azure environment, Kubernetes migration support, and proactive SLA-backed monitoring."
                      className="w-full px-4 py-3.5 rounded-xl bg-zinc-900/80 border border-white/[0.08] text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:border-rose-500 transition-colors resize-none"
                    />
                  </div>

                  {/* Meeting preference & NDA toggle */}
                  <div className="p-5 rounded-2xl bg-zinc-900/50 border border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono uppercase tracking-wider text-zinc-300 block">
                        Meeting Format Preference
                      </label>
                      <select
                        value={formData.meetingPreference}
                        onChange={(e) => setFormData({ ...formData, meetingPreference: e.target.value })}
                        className="bg-transparent text-sm text-zinc-200 focus:outline-none font-medium"
                      >
                        <option value="Video Conference (Teams / Meet)" className="bg-zinc-900">Video Conference (Teams / Google Meet)</option>
                        <option value="Telephone Discovery Call" className="bg-zinc-900">Telephone Discovery Call</option>
                        <option value="In-Person at London HQ (128 City Road)" className="bg-zinc-900">In-Person at London HQ (128 City Road)</option>
                      </select>
                    </div>

                    <label className="flex items-center gap-3 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={formData.requestNda}
                        onChange={(e) => setFormData({ ...formData, requestNda: e.target.checked })}
                        className="w-4 h-4 rounded border-white/20 text-rose-600 focus:ring-rose-500 focus:ring-offset-0 bg-zinc-800"
                      />
                      <span className="text-xs text-zinc-300">
                        Request Mutual NDA prior to technical call
                      </span>
                    </label>
                  </div>

                  {errorMsg && (
                    <p className="text-xs text-rose-400 font-mono tracking-wide">{errorMsg}</p>
                  )}

                  <div className="pt-4 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Back to Business Details
                    </button>

                    <button
                      type="submit"
                      disabled={loading}
                      className="px-9 py-4 rounded-full bg-rose-600 hover:bg-rose-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-semibold shadow-[0_0_24px_rgba(225,29,72,0.4)] transition-all flex items-center gap-2 group cursor-pointer"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Dispatching Consultation...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Consultation Request</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          ) : (
            <div className="text-center py-12 space-y-6">
              <div className="w-16 h-16 rounded-3xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-500 mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2 max-w-lg mx-auto">
                <h3 className="text-2xl sm:text-3xl font-light text-white tracking-wide">
                  Consultation Request Dispatched
                </h3>
                <p className="text-sm text-zinc-400 font-normal leading-relaxed">
                  Thank you, <strong className="text-white font-medium">{formData.fullName}</strong>. Your inquiry has been routed to our Lead Architecture Team. A confirmation has been sent to <strong className="text-white">{formData.workEmail}</strong>.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-zinc-900/60 border border-white/[0.08] max-w-md mx-auto text-left space-y-2 text-xs font-mono text-zinc-400">
                <p><span className="text-zinc-500">Target Response:</span> Under 2 Hours (Operating Hours)</p>
                <p><span className="text-zinc-500">Assigned Hub:</span> London Head Office (128 City Road)</p>
                <p><span className="text-zinc-500">NDA Provision:</span> {formData.requestNda ? "Executed prior to call" : "Standard confidentiality"}</p>
              </div>

              <div className="pt-2">
                <button
                  onClick={resetForm}
                  className="text-xs font-mono text-rose-400 hover:text-rose-300 underline cursor-pointer"
                >
                  Submit another consultation inquiry &rarr;
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 04: What We'll Discuss (4 Consultation Topic Cards)
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-rose-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">
            <Layers className="w-4 h-4" />
            <span>Consultation Agenda</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">
            What We&apos;ll <span className="font-normal text-rose-500">Discuss</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-normal">
            Every consultation is structured around your specific operational priorities and technical hurdles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-7 rounded-3xl bg-zinc-950/70 border border-white/[0.08] hover:border-zinc-700 transition-all space-y-3">
            <span className="text-xs font-mono text-rose-500 uppercase tracking-wider block font-semibold">
              01 &bull; Workplace IT
            </span>
            <h3 className="text-xl font-light text-white tracking-wide">IT &amp; Infrastructure</h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
              IT operations, modern desktop management, 24/7 helpdesk response times, device security, and user provisioning workflows.
            </p>
          </div>

          <div className="p-7 rounded-3xl bg-zinc-950/70 border border-white/[0.08] hover:border-zinc-700 transition-all space-y-3">
            <span className="text-xs font-mono text-rose-500 uppercase tracking-wider block font-semibold">
              02 &bull; Cloud Strategy
            </span>
            <h3 className="text-xl font-light text-white tracking-wide">Cloud &amp; Modernisation</h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
              AWS, Azure, and Google Cloud workload migrations, multi-region high availability, database scaling, and FinOps cloud cost optimization.
            </p>
          </div>

          <div className="p-7 rounded-3xl bg-zinc-950/70 border border-white/[0.08] hover:border-zinc-700 transition-all space-y-3">
            <span className="text-xs font-mono text-rose-500 uppercase tracking-wider block font-semibold">
              03 &bull; Governance
            </span>
            <h3 className="text-xl font-light text-white tracking-wide">Security &amp; Compliance</h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
              SOC 2, ISO 27001, Cyber Essentials UK frameworks, managed threat detection (MDR), and zero-trust identity management.
            </p>
          </div>

          <div className="p-7 rounded-3xl bg-zinc-950/70 border border-white/[0.08] hover:border-zinc-700 transition-all space-y-3">
            <span className="text-xs font-mono text-rose-500 uppercase tracking-wider block font-semibold">
              04 &bull; Automation
            </span>
            <h3 className="text-xl font-light text-white tracking-wide">DevOps &amp; SRE</h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
              Kubernetes cluster operations, Terraform Infrastructure as Code, CI/CD automated deployment pipelines, and observability telemetry.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 05: Our Consultation Process (4-Step Horizontal Journey)
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-rose-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">
            <Calendar className="w-4 h-4" />
            <span>Engagement Pathway</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">
            Our Consultation <span className="font-normal text-rose-500">Process</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-normal">
            A structured, friction-free engagement designed to give you clarity without bureaucratic delay.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          <div className="p-7 rounded-3xl bg-zinc-950/70 border border-white/[0.08] space-y-4">
            <span className="text-3xl font-light text-rose-500 font-mono block">01</span>
            <h3 className="text-lg font-light text-white tracking-wide">Submit Your Request</h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
              Share your business details, environment profile, and technical priorities through our brief.
            </p>
          </div>

          <div className="p-7 rounded-3xl bg-zinc-950/70 border border-white/[0.08] space-y-4">
            <span className="text-3xl font-light text-rose-500 font-mono block">02</span>
            <h3 className="text-lg font-light text-white tracking-wide">Initial Architecture Review</h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
              Our engineering leadership reviews your inquiry within 2 hours and assigns the dedicated domain specialist.
            </p>
          </div>

          <div className="p-7 rounded-3xl bg-zinc-950/70 border border-white/[0.08] space-y-4">
            <span className="text-3xl font-light text-rose-500 font-mono block">03</span>
            <h3 className="text-lg font-light text-white tracking-wide">Technical Discovery Call</h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
              A collaborative 30–45 minute technical session to dive deep into architecture, SLAs, and operational pain points.
            </p>
          </div>

          <div className="p-7 rounded-3xl bg-zinc-950/70 border border-white/[0.08] space-y-4">
            <span className="text-3xl font-light text-rose-500 font-mono block">04</span>
            <h3 className="text-lg font-light text-white tracking-wide">Tailored Roadmap &amp; Scope</h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
              Receive a concrete architectural recommendation, SLA framework, transition milestones, and clear pricing options.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 06: Our Technology Expertise Ecosystem
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-rose-500 font-semibold block">
            Ecosystem Expertise
          </span>
          <h3 className="text-2xl sm:text-3xl font-light text-white tracking-wide">
            Multi-Cloud &amp; <span className="font-normal text-rose-500">DevOps Mastery</span>
          </h3>
        </div>

        <div className="p-8 sm:p-12 rounded-3xl bg-zinc-950/60 border border-white/[0.08] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
          <div className="p-4 rounded-2xl bg-zinc-900/40 border border-white/[0.04]">
            <Cloud className="w-6 h-6 text-rose-500 mx-auto mb-2" />
            <h4 className="text-sm font-medium text-white">AWS</h4>
            <p className="text-[11px] text-zinc-500 font-mono mt-0.5">Certified Partner</p>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-900/40 border border-white/[0.04]">
            <Server className="w-6 h-6 text-rose-500 mx-auto mb-2" />
            <h4 className="text-sm font-medium text-white">Azure</h4>
            <p className="text-[11px] text-zinc-500 font-mono mt-0.5">Solutions Partner</p>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-900/40 border border-white/[0.04]">
            <Cpu className="w-6 h-6 text-rose-500 mx-auto mb-2" />
            <h4 className="text-sm font-medium text-white">Google Cloud</h4>
            <p className="text-[11px] text-zinc-500 font-mono mt-0.5">Cloud Ops</p>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-900/40 border border-white/[0.04]">
            <Layers className="w-6 h-6 text-rose-500 mx-auto mb-2" />
            <h4 className="text-sm font-medium text-white">Kubernetes</h4>
            <p className="text-[11px] text-zinc-500 font-mono mt-0.5">Container Orch.</p>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-900/40 border border-white/[0.04]">
            <Terminal className="w-6 h-6 text-rose-500 mx-auto mb-2" />
            <h4 className="text-sm font-medium text-white">Terraform</h4>
            <p className="text-[11px] text-zinc-500 font-mono mt-0.5">IaC Automation</p>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-900/40 border border-white/[0.04]">
            <ShieldCheck className="w-6 h-6 text-rose-500 mx-auto mb-2" />
            <h4 className="text-sm font-medium text-white">ISO 27001</h4>
            <p className="text-[11px] text-zinc-500 font-mono mt-0.5">Aligned Security</p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 07: Trust & Confidentiality Commitments
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border border-white/[0.08] flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-rose-500 text-xs font-semibold uppercase tracking-wider">
              <Lock className="w-4 h-4" />
              <span>Commercial Confidence</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-light text-white tracking-wide">
              Your Infrastructure Details Are Protected
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
              We understand the sensitivity of production infrastructure. Devopstrio signs formal Mutual Non-Disclosure Agreements prior to reviewing architecture diagrams, access keys, or compliance data. Information is never shared with third parties.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Link
              href="/service-level-agreements"
              className="px-6 py-3 rounded-full bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-mono border border-white/10 transition-colors text-center"
            >
              Review SLA Commitments &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 08: Alternative Direct Channels & Office Dispatch
      ───────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-rose-500 font-semibold block">
            Immediate Channels
          </span>
          <h3 className="text-2xl sm:text-3xl font-light text-white tracking-wide">
            Prefer Direct Conversation?
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 font-normal">
            Reach our senior operations dispatch directly by telephone, email, or WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-7 rounded-3xl bg-zinc-950/70 border border-white/[0.08] space-y-3">
            <Phone className="w-6 h-6 text-rose-500" />
            <h4 className="text-base font-medium text-white">Telephone Hotline</h4>
            <p className="text-xs text-zinc-400">Direct connection to operations dispatch desk.</p>
            <a
              href={`tel:${companyData.phone}`}
              className="text-base font-mono font-medium text-rose-400 hover:text-rose-300 block pt-1"
            >
              {companyData.phoneDisplay}
            </a>
          </div>

          <div className="p-7 rounded-3xl bg-zinc-950/70 border border-white/[0.08] space-y-3">
            <Mail className="w-6 h-6 text-rose-500" />
            <h4 className="text-base font-medium text-white">Operations Email</h4>
            <p className="text-xs text-zinc-400">Rapid ticket generation &amp; discovery triage.</p>
            <a
              href={`mailto:${companyData.email}`}
              className="text-base font-mono font-medium text-rose-400 hover:text-rose-300 block pt-1"
            >
              {companyData.email}
            </a>
          </div>

          <div className="p-7 rounded-3xl bg-zinc-950/70 border border-white/[0.08] space-y-3">
            <MessageSquare className="w-6 h-6 text-emerald-400" />
            <h4 className="text-base font-medium text-white">WhatsApp Business</h4>
            <p className="text-xs text-zinc-400">Direct real-time message routing.</p>
            <a
              href={companyData.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-base font-mono font-medium text-emerald-400 hover:text-emerald-300 block pt-1"
            >
              {companyData.whatsapp}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
