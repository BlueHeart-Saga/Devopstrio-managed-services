"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Headphones,
  X,
  Mic,
  ArrowRight,
  ExternalLink,
  Play,
} from "lucide-react";

interface MessageItem {
  role: "assistant" | "user";
  text: string;
}

export function SupportWidget() {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [inputVal, setInputVal] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState<MessageItem[]>([
    {
      role: "assistant",
      text: "Devopstrio not only speeds up ticket resolution but also improves service reliability and offers clear ROI benefits. What IT service goals are you aiming to achieve with AI-driven automation?",
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize and handle non-intrusive launcher / optional desktop auto-open
  useEffect(() => {
    setMounted(true);

    let isDismissed = false;
    try {
      isDismissed = sessionStorage.getItem("msp_assistant_dismissed") === "true";
    } catch {
      // Ignore security restriction
    }

    if (isDismissed) return;

    // Only auto-open on desktop screens (> 768px) after 30s or 50% scroll
    if (typeof window !== "undefined" && window.innerWidth >= 768) {
      let timer: NodeJS.Timeout | null = null;

      const triggerOpen = () => {
        setIsOpen((prev) => {
          if (!prev) return true;
          return prev;
        });
        if (timer) clearTimeout(timer);
        window.removeEventListener("scroll", handleScroll);
      };

      timer = setTimeout(triggerOpen, 30000);

      const handleScroll = () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        if (scrollHeight > 0 && scrollTop / scrollHeight >= 0.5) {
          triggerOpen();
        }
      };

      window.addEventListener("scroll", handleScroll, { passive: true });

      return () => {
        if (timer) clearTimeout(timer);
        window.removeEventListener("scroll", handleScroll);
      };
    }
  }, []);

  // Handle ESC key to minimize widget
  useEffect(() => {
    if (!mounted) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        handleClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mounted, isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    try {
      sessionStorage.setItem("msp_assistant_dismissed", "true");
    } catch {
      // Ignore
    }
  };

  // Auto scroll messages container
  useEffect(() => {
    if (messages.length > 1) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const query = inputVal.trim();
    if (!query) return;

    // Add user message
    const updated = [...messages, { role: "user" as const, text: query }];
    setMessages(updated);
    setInputVal("");

    // Simulated intelligent MSP Assistant reply
    setTimeout(() => {
      const q = query.toLowerCase();
      let reply =
        "Thank you! Our on-duty senior engineering pod has received your request. We guarantee a response under our 15-minute P1 contractual SLA.";

      if (q.includes("sla") || q.includes("response time") || q.includes("time")) {
        reply =
          "We provide contractual SLAs: < 15-min P1 critical outage triage and 24/7/365 follow-the-sun monitoring by UK & global engineers.";
      } else if (q.includes("cloud") || q.includes("azure") || q.includes("aws") || q.includes("gcp")) {
        reply =
          "We manage full multi-cloud infrastructure across AWS, Azure, and GCP with automated FinOps cost optimization (typically 20–40% reduction).";
      } else if (q.includes("price") || q.includes("cost") || q.includes("quote")) {
        reply =
          "Our managed services are structured as predictable fixed monthly tiers tailored to your endpoints and workload scale. Click 'Book a demo' to receive an exact quotation.";
      } else if (q.includes("security") || q.includes("soc") || q.includes("cyber")) {
        reply =
          "We operate a 24/7 human-led SOC with automated MDR containment, SIEM correlation, and full UK Cyber Essentials Plus certification support.";
      }

      setMessages((prev) => [...prev, { role: "assistant", text: reply }]);
    }, 600);
  };

  const handleToggleSpeak = () => {
    setIsListening((prev) => !prev);
    if (!isListening) {
      setTimeout(() => {
        setIsListening(false);
        setInputVal("What are your contractual SLA response times?");
      }, 1500);
    }
  };

  if (!mounted) return null;

  return (
    <aside aria-label="Devopstrio MSP Assistant" className="relative z-50">
      {/* ========================================================= */}
      {/* COMPACT RECTANGULAR MSP HELPER WIDGET (Freshworks Style)  */}
      {/* ========================================================= */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="AI Operations Assistant"
          aria-modal="true"
          className="fixed bottom-20 right-4 sm:right-5 w-[280px] sm:w-[315px] max-h-[86vh] sm:max-h-[82vh] bg-white text-zinc-900 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.45)] border border-zinc-200/90 z-50 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 transition-all duration-300 font-sans"
        >
          {/* Header */}
          <div className="px-3.5 py-3 flex items-start justify-between border-b border-zinc-100 bg-white">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-zinc-900 tracking-tight leading-tight">
                AI Assistant
              </h3>
              <p className="text-[11px] text-zinc-500 font-medium mt-0.5">
                MSP Operations Desk
              </p>
            </div>
            <button
              onClick={handleClose}
              className="p-1 rounded-full text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 transition-colors cursor-pointer"
              aria-label="Close Assistant"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable Body Container */}
          <div className="p-3 sm:p-3.5 pt-2.5 overflow-y-auto flex-1 space-y-3">
            {/* Rectangular Video / Poster Container (< 1MB compressed help-desk.mp4 on click) */}
            <div className="relative w-full h-36 sm:h-40 rounded-xl overflow-hidden bg-zinc-900 shadow-sm group">
              {isVideoLoaded ? (
                <video
                  src="/assets/help-desk.mp4"
                  autoPlay
                  controls
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <div
                  onClick={() => setIsVideoLoaded(true)}
                  className="relative w-full h-full cursor-pointer group"
                >
                  <Image
                    src="/assets/help-desk-poster.jpg"
                    alt="Devopstrio AI Operations Desk Video Preview"
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {/* Subtle dark gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/30 group-hover:from-black/70 transition-colors" />

                  {/* Play Button Indicator */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-white/90 text-zinc-900 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-white transition-all">
                      <Play className="w-4 h-4 fill-zinc-900 ml-0.5" />
                    </div>
                  </div>

                  <span className="absolute top-2 left-2 text-[10px] font-semibold tracking-wider uppercase text-white/90 bg-black/50 px-2 py-0.5 rounded backdrop-blur-sm">
                    Watch Overview
                  </span>
                </div>
              )}

              {/* Centered 'Speak now' Glassic Overlay Button */}
              <button
                type="button"
                onClick={handleToggleSpeak}
                className={`absolute bottom-2.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide text-white flex items-center gap-1.5 transition-all shadow-md backdrop-blur-md cursor-pointer z-10 ${
                  isListening
                    ? "bg-rose-600 ring-2 ring-rose-400 animate-pulse"
                    : "bg-zinc-900/85 hover:bg-zinc-900 border border-white/20"
                }`}
              >
                <Mic className="w-3 h-3" />
                <span>{isListening ? "Listening..." : "Speak now"}</span>
              </button>
            </div>

            {/* Conversational Message Content */}
            <div className="space-y-2.5">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`text-xs leading-relaxed ${
                    msg.role === "assistant"
                      ? "text-zinc-700 font-normal"
                      : "text-zinc-900 font-medium p-2.5 rounded-xl bg-zinc-100 self-end ml-3"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Primary Action Button: 'Book a demo' */}
            <div className="pt-0.5">
              <Link
                href="/request-consultation"
                onClick={handleClose}
                className="w-full py-2.5 px-3 rounded-lg bg-[#1e2530] hover:bg-[#151a22] text-white text-xs font-semibold text-center block transition-all shadow-sm active:scale-[0.98]"
              >
                Book a demo
              </Link>
            </div>

            {/* Interactive Search / Ask Input Box */}
            <form onSubmit={handleSendMessage} className="relative pt-0.5">
              <div className="flex items-center rounded-lg border border-zinc-200 bg-white px-3 py-2 focus-within:border-zinc-400 focus-within:ring-2 focus-within:ring-zinc-100 transition-all shadow-sm">
                <input
                  type="text"
                  placeholder="Ask a question..."
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  className="w-full bg-transparent text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none pr-1.5"
                />
                <button
                  type="button"
                  onClick={handleToggleSpeak}
                  aria-label="Voice input"
                  className={`p-1 text-zinc-400 hover:text-zinc-700 transition-colors mr-1 cursor-pointer ${
                    isListening ? "text-rose-600 animate-pulse" : ""
                  }`}
                >
                  <Mic className="w-3.5 h-3.5" />
                </button>
                <button
                  type="submit"
                  disabled={!inputVal.trim()}
                  aria-label="Submit question"
                  className="p-1 rounded-md bg-zinc-100 hover:bg-zinc-200 disabled:opacity-40 disabled:hover:bg-zinc-100 text-zinc-600 hover:text-zinc-900 transition-all cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>

            {/* Footer Disclaimer */}
            <p className="text-[10px] text-zinc-400 text-center leading-relaxed px-1">
              Information entered into this AI enabled chat will be processed according to our{" "}
              <Link
                href="/about"
                className="underline hover:text-zinc-600 transition-colors inline-flex items-center gap-0.5"
              >
                Privacy Notice
                <ExternalLink className="w-2.5 h-2.5 inline" />
              </Link>{" "}
              and Cookie Policy.
            </p>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* ICON-ONLY FLOATING LAUNCHER BUTTON (Bottom-Right Corner)  */}
      {/* ========================================================= */}
      <button
        onClick={() => {
          if (isOpen) {
            handleClose();
          } else {
            setIsOpen(true);
          }
        }}
        aria-label={isOpen ? "Close Assistant" : "Open Assistant"}
        aria-expanded={isOpen}
        className={`fixed bottom-5 right-5 z-50 w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-300 shadow-[0_8px_30px_rgba(225,29,72,0.45)] hover:shadow-[0_12px_35px_rgba(225,29,72,0.6)] hover:scale-105 active:scale-95 cursor-pointer ${
          isOpen
            ? "bg-zinc-900 text-white"
            : "bg-gradient-to-r from-rose-600 to-rose-700 text-white"
        }`}
      >
        {isOpen ? (
          <X className="w-5 h-5 text-white" />
        ) : (
          <Headphones className="w-5 h-5 text-white" />
        )}
      </button>
    </aside>
  );
}

export default SupportWidget;
