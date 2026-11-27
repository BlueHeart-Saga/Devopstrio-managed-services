"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Mic, ArrowRight, ExternalLink, Play, RotateCcw, Quote } from "lucide-react";
import { answerQuestion, SUPPORT_SUGGESTIONS, type KbLink } from "@/data/supportKnowledge";

interface MessageItem {
  id: number;
  role: "assistant" | "user";
  text: string;
  quote?: { text: string; source: string };
  link?: KbLink;
  followUps?: string[];
  intentId?: string;
  /** Assistant message still being typed out. */
  streaming?: boolean;
}

const WELCOME: MessageItem = {
  id: 0,
  role: "assistant",
  text: "Hi! I'm the Devopstrio assistant. Ask me anything about our pricing, SLAs, cloud, security or onboarding, or pick a question below.",
  followUps: SUPPORT_SUGGESTIONS,
};

const CHAT_STORAGE_KEY = "msp_assistant_chat";

// Minimal typing for the browser Speech Recognition API (Chrome/Edge/Safari).
interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
}
type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechRecognition(): SpeechRecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: SpeechRecognitionCtor; webkitSpeechRecognition?: SpeechRecognitionCtor };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

/** Assistant mascot: a friendly robot head (rose shell, white face, blinking eyes, smile). */
function AssistantIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      {/* antenna */}
      <line x1="32" y1="7" x2="32" y2="15" stroke="#f43f5e" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="32" cy="6" r="3" fill="#f43f5e" />
      {/* ear posts + ear pieces */}
      <line x1="9.5" y1="22" x2="9.5" y2="28" stroke="#f43f5e" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="54.5" y1="22" x2="54.5" y2="28" stroke="#f43f5e" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="4" y="27" width="8" height="17" rx="3" fill="#f43f5e" />
      <rect x="52" y="27" width="8" height="17" rx="3" fill="#f43f5e" />
      {/* head shell */}
      <rect x="9" y="14" width="46" height="41" rx="20" fill="#f43f5e" />
      {/* face screen */}
      <rect x="14" y="21.5" width="36" height="27" rx="13.5" fill="#ffffff" />
      {/* eyes */}
      <g className="assistant-blink" fill="#18181b">
        <circle cx="24.5" cy="33.5" r="4.2" />
        <circle cx="39.5" cy="33.5" r="4.2" />
      </g>
      {/* smile */}
      <path d="M29 40.2 q3 2.6 6 0" fill="none" stroke="#18181b" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function SupportWidget() {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [inputVal, setInputVal] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<MessageItem[]>([WELCOME]);
  const [speechSupported, setSpeechSupported] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const timersRef = useRef<number[]>([]);
  const nextId = useRef(1);

  const chatStarted = messages.some((m) => m.role === "user");
  const busy = isTyping || messages.some((m) => m.streaming);

  // Mount, restore this session's chat, and the non-intrusive desktop auto-open
  useEffect(() => {
    setMounted(true);
    setSpeechSupported(!!getSpeechRecognition());

    try {
      const saved = sessionStorage.getItem(CHAT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as MessageItem[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed.map((m) => ({ ...m, streaming: false })));
          nextId.current = Math.max(...parsed.map((m) => m.id)) + 1;
        }
      }
    } catch {
      /* ignore */
    }

    let isDismissed = false;
    try {
      isDismissed = sessionStorage.getItem("msp_assistant_dismissed") === "true";
    } catch {
      /* ignore */
    }
    if (isDismissed) return;

    // Only auto-open on desktop screens (> 768px) after 30s or 50% scroll
    if (window.innerWidth >= 768) {
      let timer: ReturnType<typeof setTimeout> | null = null;
      const triggerOpen = () => {
        setIsOpen(true);
        if (timer) clearTimeout(timer);
        window.removeEventListener("scroll", handleScroll);
      };
      const handleScroll = () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        if (scrollHeight > 0 && scrollTop / scrollHeight >= 0.5) triggerOpen();
      };
      timer = setTimeout(triggerOpen, 30000);
      window.addEventListener("scroll", handleScroll, { passive: true });
      return () => {
        if (timer) clearTimeout(timer);
        window.removeEventListener("scroll", handleScroll);
      };
    }
  }, []);

  // Persist the conversation for this browser session (survives page navigation)
  useEffect(() => {
    if (!mounted || messages.some((m) => m.streaming)) return;
    try {
      sessionStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages));
    } catch {
      /* ignore */
    }
  }, [messages, mounted]);

  // Clear pending timers on unmount
  useEffect(() => () => timersRef.current.forEach((t) => window.clearTimeout(t)), []);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    recognitionRef.current?.stop();
    try {
      sessionStorage.setItem("msp_assistant_dismissed", "true");
    } catch {
      /* ignore */
    }
  }, []);

  // ESC minimises the widget
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, handleClose]);

  // Keep the latest message in view
  useEffect(() => {
    const el = scrollRef.current;
    if (el && chatStarted) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, isTyping, chatStarted]);

  const later = (fn: () => void, ms: number) => {
    timersRef.current.push(window.setTimeout(fn, ms));
  };

  /** Types the assistant reply out word by word. */
  const streamReply = (reply: Omit<MessageItem, "id" | "role" | "text"> & { text: string }) => {
    const id = nextId.current++;
    const words = reply.text.split(" ");
    setMessages((prev) => [...prev, { id, role: "assistant", text: "", streaming: true, intentId: reply.intentId }]);
    const step = Math.max(18, Math.min(45, 1800 / words.length));
    words.forEach((_, i) => {
      later(() => {
        setMessages((prev) =>
          prev.map((m) => (m.id === id ? { ...m, text: words.slice(0, i + 1).join(" ") } : m))
        );
      }, step * (i + 1));
    });
    later(() => {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === id
            ? { ...m, text: reply.text, quote: reply.quote, link: reply.link, followUps: reply.followUps, streaming: false }
            : m
        )
      );
    }, step * words.length + 80);
  };

  const ask = (raw: string) => {
    const query = raw.trim();
    if (!query || busy) return;

    const askedIds = messages.map((m) => m.intentId).filter((x): x is string => !!x);
    setMessages((prev) => [
      // Old suggestion chips disappear once a new question is asked
      ...prev.map((m) => ({ ...m, followUps: undefined })),
      { id: nextId.current++, role: "user", text: query },
    ]);
    setInputVal("");
    setIsTyping(true);

    const reply = answerQuestion(query, askedIds);
    // "Thinking" time scales a little with answer length, like a real reply
    const thinkMs = 650 + Math.min(900, reply.answer.length * 3);
    later(() => {
      setIsTyping(false);
      streamReply({
        text: reply.answer,
        quote: reply.quote,
        link: reply.link,
        followUps: reply.followUps,
        intentId: reply.intentId,
      });
    }, thinkMs);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    ask(inputVal);
  };

  const handleReset = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
    setIsTyping(false);
    setMessages([WELCOME]);
    try {
      sessionStorage.removeItem(CHAT_STORAGE_KEY);
    } catch {
      /* ignore */
    }
  };

  const handleToggleSpeak = () => {
    const Ctor = getSpeechRecognition();
    if (!Ctor) {
      inputRef.current?.focus();
      return;
    }
    if (isListening) {
      recognitionRef.current?.stop();
      return;
    }
    const rec = new Ctor();
    rec.lang = "en-GB";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (e) => {
      const transcript = e.results[0]?.[0]?.transcript ?? "";
      if (transcript) ask(transcript);
    };
    rec.onend = () => setIsListening(false);
    rec.onerror = () => setIsListening(false);
    recognitionRef.current = rec;
    setIsListening(true);
    try {
      rec.start();
    } catch {
      setIsListening(false);
    }
  };

  if (!mounted) return null;

  return (
    <aside aria-label="Devopstrio MSP Assistant" className="relative z-50">
      {isOpen && (
        <div
          role="dialog"
          aria-label="AI Operations Assistant"
          aria-modal="false"
          className="fixed bottom-[84px] sm:bottom-24 right-4 sm:right-5 w-[calc(100vw-2rem)] max-w-[340px] sm:w-[340px] h-[min(560px,80vh)] bg-white text-zinc-900 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.45)] border border-zinc-200/90 z-50 flex flex-col overflow-hidden cookie-pop font-sans"
        >
          {/* Header */}
          <div className="px-3.5 py-3 flex items-start justify-between border-b border-zinc-100 bg-white shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="relative w-9 h-9 flex items-center justify-center shrink-0">
                <AssistantIcon className="w-9 h-9" />
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-zinc-900 tracking-tight leading-tight">AI Assistant</h3>
                <p className="text-[11px] text-zinc-500 font-medium mt-0.5">
                  MSP Operations Desk · <span className="text-emerald-600">Online</span>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-0.5">
              {chatStarted && (
                <button
                  onClick={handleReset}
                  className="p-1.5 rounded-full text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 transition-colors cursor-pointer"
                  aria-label="Start a new chat"
                  title="New chat"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                onClick={handleClose}
                className="p-1.5 rounded-full text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 transition-colors cursor-pointer"
                aria-label="Close Assistant"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Scrollable body */}
          <div ref={scrollRef} className="p-3 sm:p-3.5 pt-2.5 overflow-y-auto flex-1 space-y-3" aria-live="polite">
            {/* Video intro: only before the chat starts, to give the conversation room */}
            {!chatStarted && (
              <div className="relative w-full h-36 sm:h-40 rounded-xl overflow-hidden bg-zinc-900 shadow-sm group">
                {isVideoLoaded ? (
                  <video src="/assets/help-desk.mp4" autoPlay controls playsInline className="w-full h-full object-cover" />
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsVideoLoaded(true)}
                    className="relative w-full h-full cursor-pointer group block"
                    aria-label="Play overview video"
                  >
                    <Image
                      src="/assets/help-desk-poster.jpg"
                      alt="Devopstrio AI Operations Desk video preview"
                      fill
                      sizes="340px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/30 group-hover:from-black/70 transition-colors" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-white/90 text-zinc-900 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-white transition-all">
                        <Play className="w-4 h-4 fill-zinc-900 ml-0.5" />
                      </div>
                    </div>
                    <span className="absolute top-2 left-2 text-[10px] font-semibold tracking-wider uppercase text-white/90 bg-black/50 px-2 py-0.5 rounded backdrop-blur-sm">
                      Watch Overview
                    </span>
                  </button>
                )}
                {speechSupported && (
                  <button
                    type="button"
                    onClick={handleToggleSpeak}
                    className={`absolute bottom-2.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide text-white flex items-center gap-1.5 transition-all shadow-md backdrop-blur-md cursor-pointer z-10 ${
                      isListening ? "bg-rose-600 ring-2 ring-rose-400 animate-pulse" : "bg-zinc-900/85 hover:bg-zinc-900 border border-white/20"
                    }`}
                  >
                    <Mic className="w-3 h-3" />
                    <span>{isListening ? "Listening..." : "Speak now"}</span>
                  </button>
                )}
              </div>
            )}

            {/* Conversation */}
            <div className="flex flex-col gap-2.5">
              {messages.map((msg) =>
                msg.role === "user" ? (
                  <div
                    key={msg.id}
                    className="self-end max-w-[85%] text-xs leading-relaxed text-white font-medium px-3 py-2 rounded-2xl rounded-br-md bg-zinc-900"
                  >
                    {msg.text}
                  </div>
                ) : (
                  <div key={msg.id} className="self-start max-w-[95%] space-y-2">
                    <div className="text-xs leading-relaxed text-zinc-700 px-3 py-2 rounded-2xl rounded-bl-md bg-zinc-100">
                      {msg.text}
                      {msg.streaming && <span className="inline-block w-1.5 h-3 ml-0.5 align-middle bg-zinc-400 animate-pulse" />}
                    </div>

                    {!msg.streaming && msg.quote && (
                      <figure className="ml-1 border-l-2 border-rose-500 pl-2.5 py-0.5">
                        <blockquote className="text-[11px] italic text-zinc-800 leading-snug flex gap-1">
                          <Quote className="w-3 h-3 text-rose-500 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{msg.quote.text}</span>
                        </blockquote>
                        <figcaption className="text-[10px] text-zinc-400 mt-0.5">{msg.quote.source}</figcaption>
                      </figure>
                    )}

                    {!msg.streaming && msg.link && (
                      <Link
                        href={msg.link.href}
                        className="ml-1 inline-flex items-center gap-1 text-[11px] font-semibold text-rose-600 hover:text-rose-700"
                      >
                        {msg.link.label}
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    )}

                    {!msg.streaming && msg.followUps && msg.followUps.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {msg.followUps.map((f) => (
                          <button
                            key={f}
                            type="button"
                            onClick={() => ask(f)}
                            disabled={busy}
                            className="text-[11px] text-left px-2.5 py-1 rounded-full border border-zinc-200 text-zinc-700 hover:border-zinc-900 hover:text-zinc-900 bg-white transition-colors cursor-pointer disabled:opacity-50"
                          >
                            {f}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )
              )}

              {isTyping && (
                <div className="self-start flex items-center gap-1 px-3 py-2.5 rounded-2xl rounded-bl-md bg-zinc-100" aria-label="Assistant is typing">
                  {[0, 150, 300].map((d) => (
                    <span
                      key={d}
                      className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce"
                      style={{ animationDelay: `${d}ms` }}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Footer: input always; Book a demo + terms only before the chat starts */}
          <div className="p-3 sm:p-3.5 pt-2 border-t border-zinc-100 space-y-2.5 shrink-0 bg-white">
            {!chatStarted && (
              <Link
                href="/request-consultation"
                onClick={handleClose}
                className="w-full py-2.5 px-3 rounded-lg bg-[#1e2530] hover:bg-[#151a22] text-white text-xs font-semibold text-center block transition-all shadow-sm active:scale-[0.98]"
              >
                Book a demo
              </Link>
            )}

            <form onSubmit={handleSubmit}>
              <div className="flex items-center rounded-lg border border-zinc-200 bg-white px-3 py-2 focus-within:border-zinc-400 focus-within:ring-2 focus-within:ring-zinc-100 transition-all shadow-sm">
                <input
                  ref={inputRef}
                  type="text"
                  placeholder={isListening ? "Listening..." : "Ask a question..."}
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  maxLength={300}
                  aria-label="Ask a question"
                  className="w-full bg-transparent text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none pr-1.5"
                />
                {speechSupported && (
                  <button
                    type="button"
                    onClick={handleToggleSpeak}
                    aria-label={isListening ? "Stop voice input" : "Voice input"}
                    className={`p-1 transition-colors mr-1 cursor-pointer ${isListening ? "text-rose-600 animate-pulse" : "text-zinc-400 hover:text-zinc-700"}`}
                  >
                    <Mic className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="submit"
                  disabled={!inputVal.trim() || busy}
                  aria-label="Send question"
                  className="p-1 rounded-md bg-zinc-100 hover:bg-zinc-200 disabled:opacity-40 disabled:hover:bg-zinc-100 text-zinc-600 hover:text-zinc-900 transition-all cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>

            {!chatStarted && (
              <p className="text-[10px] text-zinc-400 text-center leading-relaxed px-1">
                Information entered into this AI enabled chat will be processed according to our{" "}
                <Link href="/privacy-policy" className="underline hover:text-zinc-600 transition-colors inline-flex items-center gap-0.5">
                  Privacy Policy
                  <ExternalLink className="w-2.5 h-2.5 inline" />
                </Link>{" "}
                and{" "}
                <Link href="/cookie-policy" className="underline hover:text-zinc-600 transition-colors">
                  Cookie Policy
                </Link>
                .
              </p>
            )}
          </div>
        </div>
      )}

      {/* Floating launcher (bottom-right) */}
      <button
        onClick={() => (isOpen ? handleClose() : setIsOpen(true))}
        aria-label={isOpen ? "Close Assistant" : "Open Assistant"}
        aria-expanded={isOpen}
        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center bg-transparent text-rose-500 transition-transform duration-300 hover:scale-110 active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 rounded-full"
      >
        {isOpen ? <X className="w-8 h-8 sm:w-9 sm:h-9 text-white stroke-[2.5]" /> : <AssistantIcon className="w-14 h-14 sm:w-16 sm:h-16" />}
      </button>
    </aside>
  );
}

export default SupportWidget;
