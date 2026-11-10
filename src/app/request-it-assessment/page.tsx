"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  ShieldCheck, 
  CheckCircle2, 
  Send, 
  FileText, 
  ArrowRight,
  TrendingDown,
  Lock,
  Server
} from "lucide-react";

export default function RequestITAssessmentPage() {
  const [submitted, setSubmitted] = useState(false);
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#09090b] min-h-screen py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-red/10 border border-brand-red/30 text-brand-red text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            Zero-Obligation Infrastructure Audit
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Request a Free Comprehensive IT & Cloud Assessment
          </h1>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            Gain complete visibility into your technology estate. Our senior architects inspect your cloud architecture, network security, endpoint patch levels, and monthly cloud spend to identify vulnerabilities and waste.
          </p>
        </div>

        {/* 3 Value Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-card border border-border-subtle space-y-2">
            <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red mb-3">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">Vulnerability & Risk Audit</h3>
            <p className="text-xs text-text-secondary leading-relaxed">
              External perimeter scan checking for exposed open ports, unpatched software CVEs, and compliance gaps.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border-subtle space-y-2">
            <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red mb-3">
              <TrendingDown className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">FinOps Cloud Cost Review</h3>
            <p className="text-xs text-text-secondary leading-relaxed">
              Identify oversized virtual machines, forgotten snapshots, and idle cloud compute to pinpoint 20-40% savings.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border-subtle space-y-2">
            <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red mb-3">
              <Server className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">Disaster Recovery Readiness</h3>
            <p className="text-xs text-text-secondary leading-relaxed">
              Validate your backup immutability, RTO/RPO metrics, and recovery viability against modern ransomware tactics.
            </p>
          </div>
        </div>

        {/* The Form */}
        <div className="p-8 sm:p-12 rounded-2xl bg-card border border-border-subtle shadow-2xl relative">
          {submitted ? (
            <div className="text-center py-12 space-y-4 animate-in fade-in">
              <div className="w-16 h-16 rounded-full bg-brand-red/10 border border-brand-red/30 flex items-center justify-center mx-auto text-brand-red">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white">
                Assessment Request Submitted
              </h3>
              <p className="text-sm text-text-secondary max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-white">{formData.fullName}</strong>. Our senior solutions architect has received your assessment specifications and will connect with you to arrange the non-intrusive discovery phase.
              </p>
              <div className="pt-4">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 text-xs font-bold text-brand-red hover:text-brand-red-hover"
                >
                  Return to Homepage <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="border-b border-border-subtle pb-4">
                <h3 className="text-lg font-bold text-white">
                  Assessment Intake Questionnaire
                </h3>
                <p className="text-xs text-text-secondary mt-1">
                  Provide high-level details about your current technology estate to help us prepare your assessment scope.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-medium text-text-secondary block mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-card-surface border border-border-subtle text-white text-xs placeholder:text-text-muted focus:border-brand-red focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-text-secondary block mb-1.5">
                    Corporate Email *
                  </label>
                  <input
                    type="email"
                    name="workEmail"
                    required
                    value={formData.workEmail}
                    onChange={handleChange}
                    placeholder="sarah@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-card-surface border border-border-subtle text-white text-xs placeholder:text-text-muted focus:border-brand-red focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-medium text-text-secondary block mb-1.5">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    required
                    value={formData.companyName}
                    onChange={handleChange}
                    placeholder="Company Name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-card-surface border border-border-subtle text-white text-xs placeholder:text-text-muted focus:border-brand-red focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-text-secondary block mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+44 20 7000 0000"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-card-surface border border-border-subtle text-white text-xs placeholder:text-text-muted focus:border-brand-red focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label className="text-xs font-medium text-text-secondary block mb-1.5">
                    Number of Users
                  </label>
                  <select
                    name="numUsers"
                    value={formData.numUsers}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-card-surface border border-border-subtle text-white text-xs focus:border-brand-red focus:outline-none"
                  >
                    <option value="1-24">1 - 24 Users</option>
                    <option value="25-100">25 - 100 Users</option>
                    <option value="101-300">101 - 300 Users</option>
                    <option value="300+">300+ Users</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium text-text-secondary block mb-1.5">
                    Cloud Platforms
                  </label>
                  <select
                    name="cloudPlatforms"
                    value={formData.cloudPlatforms}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-card-surface border border-border-subtle text-white text-xs focus:border-brand-red focus:outline-none"
                  >
                    <option value="Azure">Microsoft Azure & M365</option>
                    <option value="AWS">Amazon Web Services (AWS)</option>
                    <option value="GCP">Google Cloud Platform</option>
                    <option value="Multi-Cloud">Multi-Cloud (AWS + Azure)</option>
                    <option value="On-Premise">Primarily On-Premise / Hybrid</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium text-text-secondary block mb-1.5">
                    Primary Assessment Goal
                  </label>
                  <select
                    name="assessmentObjective"
                    value={formData.assessmentObjective}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-card-surface border border-border-subtle text-white text-xs focus:border-brand-red focus:outline-none"
                  >
                    <option value="cost-and-security">Cost Reduction & Security</option>
                    <option value="cyber-essentials">Cyber Essentials Readiness</option>
                    <option value="cloud-modernization">Cloud Modernization & SRE</option>
                    <option value="it-helpdesk">Workplace IT & Device Management</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-text-secondary block mb-1.5">
                  Current IT Setup, Pain Points or Special Focus
                </label>
                <textarea
                  name="details"
                  rows={4}
                  value={formData.details}
                  onChange={handleChange}
                  placeholder="Describe your current IT provider arrangement, current pain points, and what you hope to achieve from this assessment."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-card-surface border border-border-subtle text-white text-xs placeholder:text-text-muted focus:border-brand-red focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 px-6 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold shadow-red-glow transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Request Free Assessment
              </button>

              <div className="flex items-center justify-center gap-6 text-[11px] text-text-muted pt-2">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-red" />
                  100% Free & Zero Obligation
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-red" />
                  NDA Covered
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-red" />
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
