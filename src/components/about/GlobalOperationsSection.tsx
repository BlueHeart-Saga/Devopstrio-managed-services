"use client";

import React, { useState } from "react";
import { MapPin, ExternalLink, ChevronDown, Building2, Eye, EyeOff } from "lucide-react";
import { companyData } from "@/data/companyData";
import { GlobalPresenceMap } from "./GlobalPresenceMap";

export const GlobalOperationsSection: React.FC = () => {
  // Dropdown filter state: 'none' (hidden), 'all', or specific office key (`city-role`)
  const [selectedOffice, setSelectedOffice] = useState<string>("none");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const offices = companyData.offices;
  const getOfficeId = (o: (typeof offices)[number]) => `${o.city}-${o.role}`.toLowerCase();

  const filteredOffices =
    selectedOffice === "none"
      ? []
      : selectedOffice === "all"
      ? offices
      : offices.filter((o) => getOfficeId(o) === selectedOffice);

  const selectedMatch = offices.find((o) => getOfficeId(o) === selectedOffice);
  const currentLabel =
    selectedOffice === "none"
      ? "Explore Our Office Addresses"
      : selectedOffice === "all"
      ? `All Office Addresses (${offices.length} Hubs)`
      : selectedMatch
      ? `${selectedMatch.city} (${selectedMatch.role})`
      : "Explore Our Office Addresses";

  return (
    <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto !mt-4 sm:!mt-6 md:!mt-8 space-y-0 bg-black text-white relative">
      {/* Heading only - Tightened spacing */}
      <div className="relative z-10 text-center max-w-4xl mx-auto pb-2 mb-0">
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-snug">
          &ldquo;Follow-the-sun operations centers across the <span className="font-light text-rose-500">globe&rdquo;</span>
        </h2>
      </div>

      {/* World Map with Pins (Pulled up to eliminate transparent PNG top padding) */}
      <div className="relative z-0 w-full -mt-4 sm:-mt-10 md:-mt-14 lg:-mt-16">
        <GlobalPresenceMap />
      </div>

      {/* Dropdown Menu to Explore Office Addresses */}
      <div className="flex flex-col items-center justify-center pt-1">
        <div className="relative inline-block text-left z-20">
          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-widest text-zinc-400 font-light">
              Locations View:
            </span>
            <button
              type="button"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="inline-flex items-center justify-between gap-3 px-5 py-2.5 rounded-full bg-zinc-950 border border-zinc-800 text-sm font-light text-zinc-200 hover:text-white hover:border-zinc-700 transition-all shadow-md focus:outline-none"
            >
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-rose-500" />
                <span>{currentLabel}</span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-zinc-400 transition-transform duration-200 ${
                  isDropdownOpen ? "rotate-180 text-rose-500" : ""
                }`}
              />
            </button>
          </div>

          {/* Dropdown Menu Options */}
          {isDropdownOpen && (
            <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-72 rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl p-1.5 z-30 animate-fadeIn">
              <button
                type="button"
                onClick={() => {
                  setSelectedOffice("none");
                  setIsDropdownOpen(false);
                }}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-light flex items-center justify-between transition-colors ${
                  selectedOffice === "none"
                    ? "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                }`}
              >
                <span>Map Overview Only</span>
                <MapPin className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedOffice("all");
                  setIsDropdownOpen(false);
                }}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-light flex items-center justify-between transition-colors ${
                  selectedOffice === "all"
                    ? "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                }`}
              >
                <span>All Office Addresses (3 Hubs)</span>
                <Building2 className="w-4 h-4" />
              </button>

              <div className="my-1 border-t border-zinc-900" />

              {offices.map((office) => {
                const officeId = getOfficeId(office);
                const isSelected = selectedOffice === officeId;
                const duplicateCity = offices.filter((o) => o.city === office.city).length > 1;
                return (
                  <button
                    key={officeId}
                    type="button"
                    onClick={() => {
                      setSelectedOffice(officeId);
                      setIsDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-light flex items-center justify-between transition-colors ${
                      isSelected
                        ? "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                        : "text-zinc-300 hover:bg-zinc-900 hover:text-white"
                    }`}
                  >
                    <span className="truncate">
                      {duplicateCity ? `${office.city} (${office.role}), ${office.country}` : `${office.city}, ${office.country}`}
                    </span>
                    <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Office Cards Grid (Rendered only when not hidden via dropdown) */}
      {filteredOffices.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn pt-4">
          {filteredOffices.map((office, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-zinc-950 border border-zinc-800/80 hover:border-zinc-700 hover:bg-zinc-900/60 transition-all flex flex-col justify-between group shadow-xl"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xl font-normal text-white group-hover:text-rose-400 transition-colors flex items-center gap-2 tracking-wide">
                    <MapPin className="w-4 h-4 text-rose-500" />
                    {office.city}, {office.country}
                  </span>
                  {office.isHeadquarters && (
                    <span className="text-xs px-3 py-1 rounded-full font-medium bg-rose-500/15 text-rose-400 border border-rose-500/30">
                      Global HQ
                    </span>
                  )}
                </div>

                <p className="text-sm font-normal text-rose-400 uppercase tracking-wider">
                  {office.role}
                </p>

                <p className="text-base text-zinc-300 leading-relaxed font-light whitespace-pre-line pt-1">
                  {office.address}
                </p>
              </div>

              <div className="pt-6 border-t border-zinc-800/80 mt-4 flex items-center justify-between">
                <span className="text-sm font-mono text-zinc-400 font-light">{office.phone}</span>
                <a
                  href={office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-normal text-zinc-300 hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  View on Map <ExternalLink className="w-4 h-4 text-rose-500" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default GlobalOperationsSection;
