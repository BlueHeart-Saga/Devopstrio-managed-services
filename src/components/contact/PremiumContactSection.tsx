"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, ChevronDown, Loader2 } from "lucide-react";

const COUNTRY_CODES = [
  { code: "+91", label: "IN +91 (IN)", country: "India" },
  { code: "+44", label: "GB +44 (UK)", country: "United Kingdom" },
  { code: "+1", label: "US +1 (US)", country: "United States" },
  { code: "+49", label: "DE +49 (DE)", country: "Germany" },
  { code: "+65", label: "SG +65 (SG)", country: "Singapore" },
  { code: "+971", label: "AE +971 (AE)", country: "UAE" },
  { code: "+61", label: "AU +61 (AU)", country: "Australia" },
  { code: "+1", label: "CA +1 (CA)", country: "Canada" },
];

const COUNTRIES = [
  "India",
  "United Kingdom",
  "United States",
  "Germany",
  "Singapore",
  "United Arab Emirates",
  "Australia",
  "Canada",
  "Netherlands",
  "France",
  "Switzerland",
  "Ireland",
  "Other",
];

export default function PremiumContactSection() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneCountryCode: "+91",
    phone: "",
    country: "India",
    service: "",
    otherService: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errorMsg) setErrorMsg("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.service) {
      setErrorMsg("Please select a service you are interested in.");
      return;
    }
    if (formData.service === "Other" && !formData.otherService.trim()) {
      setErrorMsg("Please specify the service or requirement.");
      return;
    }
    if (!formData.firstName.trim()) {
      setErrorMsg("Please enter your first name.");
      return;
    }
    if (!formData.lastName.trim()) {
      setErrorMsg("Please enter your last name.");
      return;
    }
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      setErrorMsg("Please enter a valid corporate email.");
      return;
    }
    if (!formData.phone.trim()) {
      setErrorMsg("Please enter your contact phone number.");
      return;
    }
    if (!formData.message.trim()) {
      setErrorMsg("Please tell us how we can help you.");
      return;
    }

    const fullName = `${formData.firstName.trim()} ${formData.lastName.trim()}`;
    const fullPhone = `${formData.phoneCountryCode} ${formData.phone.trim()}`;
    const finalService =
      formData.service === "Other"
        ? formData.otherService.trim()
          ? `Other: ${formData.otherService.trim()}`
          : "Other (Custom Inquiry)"
        : formData.service;

    try {
      setLoading(true);
      setErrorMsg("");
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fullName,
          fullName,
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: fullPhone,
          country: formData.country,
          message: formData.message,
          selectedServices: [finalService],
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || "Failed to dispatch message. Please try again.");
      }

      setSubmitted(true);
      setErrorMsg("");
    } catch (err: any) {
      setErrorMsg(err.message || "An unexpected error occurred while sending your inquiry.");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phoneCountryCode: "+91",
      phone: "",
      country: "India",
      service: "",
      otherService: "",
      message: "",
    });
    setSubmitted(false);
    setErrorMsg("");
  };

  return (
    <div className="w-full relative bg-transparent text-white pt-2 sm:pt-4 pb-0 overflow-hidden">
      {/* Subtle ambient lighting */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-rose-500/[0.03] rounded-full blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* LEFT COLUMN: Editorial Typography & Modernist Geometry */}
        <div className="lg:col-span-5 relative pr-0 lg:pr-6 select-none">
          <div className="relative inline-block">
            <h2 className="font-editorial text-6xl sm:text-7xl md:text-8xl lg:text-[7.5rem] text-white font-normal leading-[0.88] tracking-tight uppercase">
              <span className="block">LET&apos;S</span>
              <span className="block">GET IN</span>
              <span className="block text-zinc-100">TOUCH</span>
            </h2>

            {/* Modernist Geometric Graphic */}
            <div className="absolute top-2 -right-4 sm:right-6 md:right-10 lg:-right-6 w-20 h-24 pointer-events-none">
              <svg
                viewBox="0 0 100 120"
                className="w-16 h-20 sm:w-20 sm:h-24 overflow-visible"
              >
                <circle cx="50" cy="22" r="14" fill="#f4f4f5" />
                <path
                  d="M 20 40 L 92 84 A 42 42 0 0 1 20 40 Z"
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.4)"
                  strokeWidth="1.25"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Contact Form Styled Exactly per Reference */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div className="mb-6">
            <h3 className="text-2xl sm:text-3xl font-medium text-white tracking-tight">
              Write a Message
            </h3>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-7">
              {/* FIELD 1: SERVICES * */}
              <div className="space-y-1.5 border-b border-zinc-800 focus-within:border-zinc-300 transition-colors pb-2">
                <label
                  htmlFor="service"
                  className="block text-xs font-semibold tracking-wider uppercase text-zinc-300 cursor-pointer"
                >
                  SERVICES <span className="text-rose-500 font-bold">*</span>
                </label>
                <div className="relative">
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-transparent text-white text-base sm:text-lg focus:outline-none font-normal tracking-wide pt-1 cursor-pointer appearance-none pr-8 [&>option]:bg-zinc-950 [&>option]:text-white [&>optgroup]:bg-zinc-900 [&>optgroup]:text-zinc-400"
                  >
                    <option value="" disabled className="text-zinc-500">
                      SELECT SERVICE
                    </option>

                    <optgroup label="Managed IT & Workplace">
                      <option value="Managed IT Services">Managed IT Services (Proactive Operations)</option>
                      <option value="IT Support Services">IT Support Services & 24/7 Helpdesk</option>
                      <option value="Outsourced IT Support">Outsourced IT Support (Augmentation / Full Dept)</option>
                      <option value="Device Lifecycle Management">Device Lifecycle & MDM Endpoint Management</option>
                    </optgroup>

                    <optgroup label="Cloud & Platform Operations">
                      <option value="Managed Cloud Services">Managed Cloud Services (Hybrid & Multi-Cloud)</option>
                      <option value="Azure Managed Services">Microsoft Azure Managed Services</option>
                      <option value="AWS Managed Services">AWS Managed Services</option>
                      <option value="Google Cloud Managed Services">Google Cloud Platform (GCP) Managed Services</option>
                      <option value="Microsoft 365 Management">Microsoft 365 & Digital Workplace</option>
                      <option value="Managed FinOps">Managed FinOps & Cloud Cost Optimization</option>
                    </optgroup>

                    <optgroup label="Cybersecurity & SOC">
                      <option value="Managed Cybersecurity">Managed Cybersecurity & Zero-Trust Architecture</option>
                      <option value="Managed Detection & Response">Managed Detection & Response (24/7 SOC)</option>
                      <option value="Cyber Essentials Certification">Cyber Essentials & Plus Certification</option>
                      <option value="Vulnerability Management">Continuous Vulnerability Management</option>
                    </optgroup>

                    <optgroup label="DevOps & Reliability (SRE)">
                      <option value="Managed DevOps Services">Managed DevOps & GitOps Automation</option>
                      <option value="Kubernetes Management">Kubernetes Fleet Management (EKS, AKS, GKE)</option>
                      <option value="CI/CD Pipeline Management">CI/CD Pipeline Engineering & Security</option>
                      <option value="Infrastructure as Code">Infrastructure as Code (Terraform, OpenTofu, Ansible)</option>
                      <option value="SRE & Observability">Site Reliability Engineering (SRE) & Observability</option>
                    </optgroup>

                    <optgroup label="Infrastructure & Continuity">
                      <option value="Server Fleet Management">Server Fleet Management (Linux & Windows)</option>
                      <option value="Enterprise Network Management">Enterprise Network & SD-WAN Management</option>
                      <option value="Database Management">Database Administration & High Availability</option>
                      <option value="Backup & Disaster Recovery">Backup & Disaster Recovery (DRaaS)</option>
                    </optgroup>

                    <optgroup label="Strategic Advisory & Custom">
                      <option value="vCIO / Strategic Advisory">vCIO / Strategic Technology Advisory</option>
                      <option value="IT Infrastructure Audit">Comprehensive IT Infrastructure Audit</option>
                      <option value="Other">Other (Please specify below)</option>
                    </optgroup>
                  </select>
                  <ChevronDown className="w-4 h-4 text-zinc-400 absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Conditional Specification if "Other" is selected */}
              {formData.service === "Other" && (
                <div className="space-y-1.5 border-b border-rose-500/50 focus-within:border-rose-400 transition-colors pb-2 animate-in fade-in slide-in-from-top-1 duration-200">
                  <label
                    htmlFor="otherService"
                    className="block text-xs font-semibold tracking-wider uppercase text-rose-300"
                  >
                    PLEASE SPECIFY YOUR SERVICE OR REQUIREMENT <span className="text-rose-500 font-bold">*</span>
                  </label>
                  <input
                    id="otherService"
                    type="text"
                    name="otherService"
                    value={formData.otherService}
                    onChange={handleChange}
                    placeholder="e.g. Specialized Multi-Cloud Architecture, Compliance Readiness..."
                    className="w-full bg-transparent text-white text-base focus:outline-none font-normal tracking-wide pt-1 placeholder:text-zinc-600"
                    autoFocus
                  />
                </div>
              )}

              {/* ROW 2: FIRST NAME * & LAST NAME * */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {/* FIRST NAME */}
                <div className="space-y-1.5 border-b border-zinc-800 focus-within:border-zinc-300 transition-colors pb-2">
                  <label
                    htmlFor="firstName"
                    className="block text-xs font-semibold tracking-wider uppercase text-zinc-300 cursor-pointer"
                  >
                    FIRST NAME <span className="text-rose-500 font-bold">*</span>
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="e.g. Alex"
                    autoComplete="given-name"
                    className="w-full bg-transparent text-white text-base focus:outline-none font-normal tracking-wide pt-1 placeholder:text-zinc-600"
                  />
                </div>

                {/* LAST NAME */}
                <div className="space-y-1.5 border-b border-zinc-800 focus-within:border-zinc-300 transition-colors pb-2">
                  <label
                    htmlFor="lastName"
                    className="block text-xs font-semibold tracking-wider uppercase text-zinc-300 cursor-pointer"
                  >
                    LAST NAME <span className="text-rose-500 font-bold">*</span>
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="e.g. Morgan"
                    autoComplete="family-name"
                    className="w-full bg-transparent text-white text-base focus:outline-none font-normal tracking-wide pt-1 placeholder:text-zinc-600"
                  />
                </div>
              </div>

              {/* ROW 3: E-MAIL * & PHONE NUMBER * */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {/* E-MAIL */}
                <div className="space-y-1.5 border-b border-zinc-800 focus-within:border-zinc-300 transition-colors pb-2">
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold tracking-wider uppercase text-zinc-300 cursor-pointer"
                  >
                    E-MAIL <span className="text-rose-500 font-bold">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="alex.morgan@company.com"
                    autoComplete="email"
                    className="w-full bg-transparent text-white text-base focus:outline-none font-normal tracking-wide pt-1 placeholder:text-zinc-600"
                  />
                </div>

                {/* PHONE NUMBER (with Country Code Selector) */}
                <div className="space-y-1.5 border-b border-zinc-800 focus-within:border-zinc-300 transition-colors pb-2">
                  <label
                    htmlFor="phone"
                    className="block text-xs font-semibold tracking-wider uppercase text-zinc-300 cursor-pointer"
                  >
                    PHONE NUMBER <span className="text-rose-500 font-bold">*</span>
                  </label>
                  <div className="flex items-center gap-2 pt-1">
                    <div className="relative shrink-0 flex items-center">
                      <select
                        name="phoneCountryCode"
                        value={formData.phoneCountryCode}
                        onChange={handleChange}
                        className="bg-transparent text-rose-500 hover:text-rose-400 text-sm font-semibold focus:outline-none cursor-pointer appearance-none pr-5 [&>option]:bg-zinc-950 [&>option]:text-white"
                        aria-label="Country Dial Code"
                      >
                        {COUNTRY_CODES.map((item, idx) => (
                          <option key={idx} value={item.code}>
                            {item.label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-rose-500 absolute right-0 pointer-events-none" />
                    </div>
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="1784 640216"
                      autoComplete="tel"
                      className="w-full bg-transparent text-white text-base focus:outline-none font-normal tracking-wide placeholder:text-zinc-600"
                    />
                  </div>
                </div>
              </div>

              {/* FIELD 4: COUNTRY * */}
              <div className="space-y-1.5 border-b border-zinc-800 focus-within:border-zinc-300 transition-colors pb-2">
                <label
                  htmlFor="country"
                  className="block text-xs font-semibold tracking-wider uppercase text-zinc-300 cursor-pointer"
                >
                  COUNTRY <span className="text-rose-500 font-bold">*</span>
                </label>
                <div className="relative">
                  <select
                    id="country"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className="w-full bg-transparent text-white text-base focus:outline-none font-normal tracking-wide pt-1 cursor-pointer appearance-none pr-8 [&>option]:bg-zinc-950 [&>option]:text-white"
                  >
                    {COUNTRIES.map((c, idx) => (
                      <option key={idx} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-zinc-400 absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* FIELD 5: HOW CAN WE HELP YOU? * */}
              <div className="space-y-2 pt-2">
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold tracking-wider uppercase text-zinc-300 cursor-pointer"
                >
                  HOW CAN WE HELP YOU? <span className="text-rose-500 font-bold">*</span>
                </label>
                <div className="rounded-2xl border border-zinc-800/80 bg-zinc-950/50 p-4 focus-within:border-zinc-600 transition-colors">
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project requirements, scope, timeline, architecture goals, or specific challenges..."
                    className="w-full bg-transparent text-white text-base focus:outline-none font-normal tracking-wide placeholder:text-zinc-600 resize-none leading-relaxed"
                  />
                </div>
              </div>

              {/* Error message */}
              {errorMsg && (
                <p className="text-sm font-mono text-rose-400 tracking-wide">
                  {errorMsg}
                </p>
              )}

              {/* Submit Button */}
              <div className="flex items-center justify-end pt-3">
                <button
                  type="submit"
                  disabled={loading}
                  aria-label="Send message"
                  className="group flex items-center gap-3 text-white focus:outline-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="text-sm sm:text-base font-mono tracking-wider uppercase text-zinc-300 group-hover:text-white transition-colors font-medium">
                    {loading ? "Dispatching..." : "Submit Message"}
                  </span>
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:border-rose-500 group-hover:bg-rose-500 transition-all shadow-md">
                    {loading ? (
                      <Loader2 className="w-5 h-5 animate-spin text-rose-500 group-hover:text-white" />
                    ) : (
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    )}
                  </div>
                </button>
              </div>
            </form>
          ) : (
            <div className="p-8 rounded-2xl bg-zinc-950/80 border border-rose-500/30 space-y-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-8 h-8 text-rose-500 shrink-0" />
                <div>
                  <h4 className="text-xl font-light text-white tracking-wide">
                    Inquiry Dispatched
                  </h4>
                  <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed mt-1">
                    Thank you, <strong className="text-white font-medium">{formData.firstName} {formData.lastName}</strong>. Our senior engineers will follow up within 15 minutes.
                  </p>
                </div>
              </div>
              <div className="pt-2 flex justify-end">
                <button
                  onClick={resetForm}
                  className="text-sm font-mono text-rose-400 hover:text-rose-300 underline cursor-pointer"
                >
                  Send another inquiry &rarr;
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
