"use client";

import React, { useState } from "react";
import Link from "next/link";
import OriginkitLabelInput from "@/components/originkit/ui/label-input";
import { 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  Send, 
  Video, 
  PhoneCall, 
  ShieldCheck, 
  RotateCcw,
  ChevronDown
} from "lucide-react";

// Comprehensive International Dial Codes (50+ Countries)
const COUNTRY_CODES = [
  // Primary & Common Enterprise Markets
  { code: "+44", country: "GB", name: "United Kingdom" },
  { code: "+1", country: "US", name: "United States" },
  { code: "+1", country: "CA", name: "Canada" },
  { code: "+91", country: "IN", name: "India" },
  { code: "+61", country: "AU", name: "Australia" },
  { code: "+49", country: "DE", name: "Germany" },
  { code: "+33", country: "FR", name: "France" },
  { code: "+31", country: "NL", name: "Netherlands" },
  { code: "+353", country: "IE", name: "Ireland" },
  { code: "+971", country: "AE", name: "United Arab Emirates" },
  { code: "+65", country: "SG", name: "Singapore" },
  // Europe
  { code: "+41", country: "CH", name: "Switzerland" },
  { code: "+46", country: "SE", name: "Sweden" },
  { code: "+47", country: "NO", name: "Norway" },
  { code: "+45", country: "DK", name: "Denmark" },
  { code: "+358", country: "FI", name: "Finland" },
  { code: "+32", country: "BE", name: "Belgium" },
  { code: "+43", country: "AT", name: "Austria" },
  { code: "+34", country: "ES", name: "Spain" },
  { code: "+39", country: "IT", name: "Italy" },
  { code: "+351", country: "PT", name: "Portugal" },
  { code: "+48", country: "PL", name: "Poland" },
  { code: "+420", country: "CZ", name: "Czech Republic" },
  { code: "+30", country: "GR", name: "Greece" },
  { code: "+36", country: "HU", name: "Hungary" },
  { code: "+40", country: "RO", name: "Romania" },
  // Middle East
  { code: "+966", country: "SA", name: "Saudi Arabia" },
  { code: "+974", country: "QA", name: "Qatar" },
  { code: "+965", country: "KW", name: "Kuwait" },
  { code: "+973", country: "BH", name: "Bahrain" },
  { code: "+968", country: "OM", name: "Oman" },
  { code: "+972", country: "IL", name: "Israel" },
  { code: "+90", country: "TR", name: "Turkey" },
  // Asia-Pacific
  { code: "+81", country: "JP", name: "Japan" },
  { code: "+82", country: "KR", name: "South Korea" },
  { code: "+852", country: "HK", name: "Hong Kong" },
  { code: "+60", country: "MY", name: "Malaysia" },
  { code: "+62", country: "ID", name: "Indonesia" },
  { code: "+63", country: "PH", name: "Philippines" },
  { code: "+66", country: "TH", name: "Thailand" },
  { code: "+84", country: "VN", name: "Vietnam" },
  { code: "+886", country: "TW", name: "Taiwan" },
  { code: "+64", country: "NZ", name: "New Zealand" },
  // Americas
  { code: "+55", country: "BR", name: "Brazil" },
  { code: "+52", country: "MX", name: "Mexico" },
  { code: "+54", country: "AR", name: "Argentina" },
  { code: "+56", country: "CL", name: "Chile" },
  { code: "+57", country: "CO", name: "Colombia" },
  // Africa
  { code: "+27", country: "ZA", name: "South Africa" },
  { code: "+234", country: "NG", name: "Nigeria" },
  { code: "+254", country: "KE", name: "Kenya" },
  { code: "+20", country: "EG", name: "Egypt" },
];

// Curated Services List (Short, User-Friendly Names)
const SERVICES = [
  "Managed Cloud",
  "Managed DevOps",
  "Managed IT Support",
  "Azure Cloud",
  "AWS Cloud",
  "Google Cloud",
  "Kubernetes & Containers",
  "CI/CD & Terraform",
  "Cybersecurity & SOC",
  "FinOps & Cost Optimization",
  "SRE & Observability",
  "Backup & Disaster Recovery",
  "Server & Database",
  "Security Audit",
  "Other",
];

export default function EnterpriseConsultationForm() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submissionRef, setSubmissionRef] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [otherServiceText, setOtherServiceText] = useState("");
  const [isSelectFocused, setIsSelectFocused] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    workEmail: "",
    phoneCountryCode: "+44",
    phoneCountry: "GB",
    phone: "",
    companyName: "",
    jobTitle: "",
    selectedServices: ["Managed Cloud"] as string[],
    meetingPreference: "Video Conference",
    projectRequirements: "",
    requestNda: true,
  });

  const currentCountry =
    COUNTRY_CODES.find(
      (c) => c.country === formData.phoneCountry && c.code === formData.phoneCountryCode
    ) || COUNTRY_CODES[0];

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errorMsg) setErrorMsg("");
  };

  const toggleService = (service: string) => {
    setFormData((prev) => {
      const exists = prev.selectedServices.includes(service);
      const updated = exists
        ? prev.selectedServices.filter((s) => s !== service)
        : [...prev.selectedServices, service];
      return { ...prev, selectedServices: updated.length > 0 ? updated : [service] };
    });
    if (errorMsg) setErrorMsg("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.firstName.trim()) {
      setErrorMsg("Please provide your first name.");
      return;
    }
    if (!formData.lastName.trim()) {
      setErrorMsg("Please provide your last name.");
      return;
    }
    if (!formData.workEmail.trim() || !/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/.test(formData.workEmail.trim())) {
      setErrorMsg("Please enter a valid work email address.");
      return;
    }
    if (!formData.phone.trim()) {
      setErrorMsg("Please enter your contact number.");
      return;
    }
    if (!formData.companyName.trim()) {
      setErrorMsg("Please provide your company name.");
      return;
    }

    setLoading(true);
    setErrorMsg("");

    try {
      const fullName = `${formData.firstName.trim()} ${formData.lastName.trim()}`;
      const fullPhone = `${formData.phoneCountryCode} ${formData.phone.trim()}`;

      const finalServices = formData.selectedServices.map((s) => {
        if (s === "Other" && otherServiceText.trim()) {
          return `Other: ${otherServiceText.trim()}`;
        }
        return s;
      });

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "consultation",
          name: fullName,
          fullName,
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          email: formData.workEmail.trim(),
          workEmail: formData.workEmail.trim(),
          phone: fullPhone,
          companyName: formData.companyName.trim(),
          jobTitle: formData.jobTitle.trim() || "Not specified",
          selectedServices: finalServices,
          meetingPreference: formData.meetingPreference,
          projectRequirements: formData.projectRequirements.trim(),
          requestNda: formData.requestNda,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit request. Please try again.");
      }

      const randomRef = `MSP-REQ-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmissionRef(randomRef);
      setSubmitted(true);
    } catch (err: any) {
      setErrorMsg(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      firstName: "",
      lastName: "",
      workEmail: "",
      phoneCountryCode: "+44",
      phoneCountry: "GB",
      phone: "",
      companyName: "",
      jobTitle: "",
      selectedServices: ["Managed Cloud"],
      meetingPreference: "Video Conference",
      projectRequirements: "",
      requestNda: true,
    });
    setOtherServiceText("");
    setIsSelectFocused(false);
    setSubmitted(false);
    setErrorMsg("");
  };

  const isOtherSelected = formData.selectedServices.includes("Other");

  return (
    <section className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-2 sm:py-6">
      {/* Translucent Glassmorphic Form Container (Borderless) allowing SwarmCursor particles to drift through */}
      <div className="bg-zinc-950/70 backdrop-blur-md rounded-3xl text-white p-4 sm:p-8 md:p-10 transition-all shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Centered Heading (No subtext/desc) */}
            <div className="text-center pb-6 border-b border-white/[0.08]">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-light text-white tracking-tight leading-tight">
                &ldquo;Connect &amp; consult with our senior <span className="font-light text-rose-500">architects&rdquo;</span>
              </h2>
            </div>

            {/* Error Message Alert */}
            {errorMsg && (
              <div className="p-4 rounded-2xl bg-rose-950/40 border border-rose-500/30 text-rose-300 text-sm font-light flex items-start gap-3 animate-in fade-in duration-200">
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                <p>{errorMsg}</p>
              </div>
            )}

            {/* Section 1: Contact Information */}
            <div className="space-y-4">
              <h3 className="text-lg sm:text-xl font-light text-white tracking-wide">
                Contact Information
              </h3>

              {/* Row 1: Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <OriginkitLabelInput
                    kind="text"
                    label="First Name"
                    value={formData.firstName}
                    onChange={(v: string) => handleInputChange("firstName", v)}
                    required
                    width={480}
                    corner={14}
                    font={{ fontWeight: 300, fontSize: 16 }}
                  />
                </div>
                <div>
                  <OriginkitLabelInput
                    kind="text"
                    label="Last Name"
                    value={formData.lastName}
                    onChange={(v: string) => handleInputChange("lastName", v)}
                    required
                    width={480}
                    corner={14}
                    font={{ fontWeight: 300, fontSize: 16 }}
                  />
                </div>
              </div>

              {/* Row 2: Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <OriginkitLabelInput
                    kind="email"
                    label="Work Email"
                    value={formData.workEmail}
                    onChange={(v: string) => handleInputChange("workEmail", v)}
                    required
                    width={480}
                    corner={14}
                    font={{ fontWeight: 300, fontSize: 16 }}
                  />
                </div>
                <div>
                  <OriginkitLabelInput
                    kind="tel"
                    label="Contact Number"
                    value={formData.phone}
                    onChange={(v: string) => handleInputChange("phone", v)}
                    required
                    width={480}
                    corner={14}
                    font={{ fontWeight: 300, fontSize: 16 }}
                    isPrefixActive={isSelectFocused}
                    prefixWidth={110}
                    prefix={
                      <div className="relative w-full h-full flex items-center justify-between px-3 group/prefix">
                        <span className="text-sm font-light text-white tracking-wide select-none">
                          {currentCountry.country} {currentCountry.code}
                        </span>
                        <ChevronDown className="w-3.5 h-3.5 text-zinc-400 group-hover/prefix:text-rose-400 transition-colors pointer-events-none shrink-0" />
                        <select
                          value={`${currentCountry.country}|${currentCountry.code}`}
                          onChange={(e) => {
                            const [cCountry, cCode] = e.target.value.split("|");
                            setFormData((prev) => ({
                              ...prev,
                              phoneCountry: cCountry,
                              phoneCountryCode: cCode,
                            }));
                          }}
                          onFocus={() => setIsSelectFocused(true)}
                          onBlur={() => setIsSelectFocused(false)}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer [&>option]:bg-zinc-950 [&>option]:text-white"
                          aria-label="Country Dial Code"
                        >
                          {COUNTRY_CODES.map((item, idx) => (
                            <option key={`${item.country}-${item.code}-${idx}`} value={`${item.country}|${item.code}`}>
                              {item.country} {item.code} — {item.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    }
                  />
                </div>
              </div>

              {/* Row 3: Company & Job Title */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <OriginkitLabelInput
                    kind="text"
                    label="Company Name"
                    value={formData.companyName}
                    onChange={(v: string) => handleInputChange("companyName", v)}
                    required
                    width={480}
                    corner={14}
                    font={{ fontWeight: 300, fontSize: 16 }}
                  />
                </div>
                <div>
                  <OriginkitLabelInput
                    kind="text"
                    label="Job Title"
                    value={formData.jobTitle}
                    onChange={(v: string) => handleInputChange("jobTitle", v)}
                    width={480}
                    corner={14}
                    font={{ fontWeight: 300, fontSize: 16 }}
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Services of Interest */}
            <div className="space-y-4 pt-2">
              <h3 className="text-lg sm:text-xl font-light text-white tracking-wide">
                <Link href="/managed-services" className="contextual-internal-link">Services of Interest</Link>
              </h3>
              
              {/* Services Grid (User-Friendly Short Names & Improved Viewable Thin Font) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {SERVICES.map((srv) => {
                  const selected = formData.selectedServices.includes(srv);
                  return (
                    <button
                      key={srv}
                      type="button"
                      onClick={() => toggleService(srv)}
                      className={`text-left text-sm sm:text-base p-3.5 sm:p-4 rounded-2xl border transition-all flex items-start gap-3 cursor-pointer ${
                        selected
                          ? "bg-rose-950/30 border-rose-500/80 text-white font-normal ring-1 ring-rose-500/30"
                          : "bg-zinc-950 text-zinc-300 font-light border-white/[0.08] hover:border-zinc-700 hover:text-white"
                      }`}
                    >
                      <span className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center shrink-0 text-xs transition-colors ${
                        selected ? "bg-rose-600 text-white font-medium" : "border border-zinc-700 bg-zinc-900"
                      }`}>
                        {selected ? "✓" : ""}
                      </span>
                      <span className="leading-snug tracking-wide">{srv}</span>
                    </button>
                  );
                })}
              </div>

              {/* Other Typing Box */}
              {isOtherSelected && (
                <div className="pt-2 animate-in fade-in duration-200">
                  <input
                    type="text"
                    value={otherServiceText}
                    onChange={(e) => setOtherServiceText(e.target.value)}
                    placeholder="Specify custom requirement or service..."
                    className="w-full h-12 bg-zinc-950 text-white font-light placeholder:text-zinc-500 border border-white/[0.12] focus:border-rose-500 rounded-2xl px-4 text-sm sm:text-base focus:outline-none transition-colors"
                  />
                </div>
              )}
            </div>

            {/* Section 3: Consultation Notes */}
            <div className="space-y-4 pt-2">
              <h3 className="text-lg sm:text-xl font-light text-white tracking-wide">
                Consultation Notes
              </h3>

              {/* Textarea */}
              <div>
                <textarea
                  rows={3}
                  value={formData.projectRequirements}
                  onChange={(e) => handleInputChange("projectRequirements", e.target.value)}
                  placeholder="Brief architecture context or requirements (optional)..."
                  className="w-full rounded-2xl bg-zinc-950 text-white font-light placeholder:text-zinc-500 border border-white/[0.12] p-4 text-sm sm:text-base focus:border-rose-500 focus:outline-none transition-colors resize-y leading-relaxed"
                />
              </div>

              {/* Meeting Mode (Short, no descriptions) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => handleInputChange("meetingPreference", "Video Conference")}
                  className={`flex items-center gap-3 p-3.5 sm:p-4 rounded-2xl border text-sm sm:text-base transition-all cursor-pointer ${
                    formData.meetingPreference.includes("Video")
                      ? "bg-rose-950/30 border-rose-500/80 text-white font-normal ring-1 ring-rose-500/30"
                      : "bg-zinc-950 text-zinc-300 font-light border-white/[0.08] hover:border-zinc-700 hover:text-white"
                  }`}
                >
                  <Video className="w-5 h-5 text-rose-500 shrink-0" />
                  <span className="tracking-wide">Video Conference</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleInputChange("meetingPreference", "Phone Call")}
                  className={`flex items-center gap-3 p-3.5 sm:p-4 rounded-2xl border text-sm sm:text-base transition-all cursor-pointer ${
                    formData.meetingPreference.includes("Phone")
                      ? "bg-rose-950/30 border-rose-500/80 text-white font-normal ring-1 ring-rose-500/30"
                      : "bg-zinc-950 text-zinc-300 font-light border-white/[0.08] hover:border-zinc-700 hover:text-white"
                  }`}
                >
                  <PhoneCall className="w-5 h-5 text-rose-500 shrink-0" />
                  <span className="tracking-wide">Phone Call</span>
                </button>
              </div>

              {/* NDA Checkbox (Short text) */}
              <div className="pt-1">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={formData.requestNda}
                    onChange={(e) => handleInputChange("requestNda", e.target.checked)}
                    className="w-4 h-4 rounded border-zinc-700 bg-zinc-900 text-rose-600 focus:ring-rose-500 cursor-pointer"
                  />
                  <div className="flex items-center gap-2 text-sm sm:text-base text-zinc-300 font-light group-hover:text-white transition-colors">
                    <ShieldCheck className="w-4 h-4 text-rose-500 shrink-0" />
                    <span>Request Mutual NDA before discovery</span>
                  </div>
                </label>
              </div>
            </div>

            {/* Submit Action (Centered & Clean) */}
            <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <span className="text-xs sm:text-sm text-zinc-400 font-light">
                15-min response • <Link href="/privacy-policy" className="contextual-internal-link">Confidential</Link> &amp; Zero obligation
              </span>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2.5 px-9 py-4 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-light text-base tracking-wide transition-all shadow-lg shadow-rose-950/40 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Request</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        ) : (
          /* Success / Confirmation State */
          <div className="text-center py-12 px-4 max-w-lg mx-auto space-y-6 animate-in fade-in duration-300">
            <div className="w-16 h-16 rounded-2xl bg-emerald-950/50 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                Request Received
              </span>
              <h3 className="text-2xl sm:text-3xl font-light text-white tracking-tight">
                Thank You, {formData.firstName}!
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed font-light">
                Our <Link href="/cloud-managed-services" className="contextual-internal-link">cloud operations</Link> lead will review your submission and connect with you within 15 minutes.
              </p>
            </div>

            {submissionRef && (
              <div className="inline-block px-4 py-2 rounded-xl bg-zinc-950 border border-white/[0.08] font-mono text-xs text-zinc-300">
                Reference ID: <span className="text-white font-bold">{submissionRef}</span>
              </div>
            )}

            <div className="pt-4">
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Submit Another Inquiry</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
