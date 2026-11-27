"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";

/**
 * Bottom-left cookie consent popup.
 *
 * - Accept / Reject are stored in localStorage (and a first-party cookie so the
 *   server can read it later) for 180 days; the popup then stays hidden.
 * - Close (X) records no choice: it hides the popup for this browser session
 *   only, and it shows again on the next visit (UK GDPR: dismissing ≠ consent).
 * - Any non-essential script added later should check `getCookieConsent()`
 *   or listen for the "cookie-consent" window event before loading.
 */

export type CookieConsentValue = "accepted" | "rejected";

const STORAGE_KEY = "devopstrio-cookie-consent";
const SESSION_DISMISS_KEY = "devopstrio-cookie-consent-dismissed";
const MAX_AGE_DAYS = 180;

export function getCookieConsent(): CookieConsentValue | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const { value, at } = JSON.parse(raw) as { value: CookieConsentValue; at: number };
    if (Date.now() - at > MAX_AGE_DAYS * 864e5) return null;
    return value === "accepted" || value === "rejected" ? value : null;
  } catch {
    return null;
  }
}

function saveConsent(value: CookieConsentValue) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ value, at: Date.now() }));
  } catch {
    /* storage blocked: choice still applies for this page view */
  }
  document.cookie = `cookie_consent=${value}; Max-Age=${MAX_AGE_DAYS * 86400}; Path=/; SameSite=Lax`;
  window.dispatchEvent(new CustomEvent("cookie-consent", { detail: value }));
}

function CookieIllustration() {
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
      <circle cx="32" cy="33" r="27" fill="#C98552" />
      <circle cx="31" cy="31" r="27" fill="#EBA97A" />
      {[
        [21, 18, 3.2], [36, 14, 2.6], [44, 24, 3], [27, 28, 3.4], [14, 33, 2.8],
        [40, 37, 3.4], [24, 42, 3], [50, 36, 2.2], [33, 49, 2.8], [15, 22, 2],
      ].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="#6B2E2A" />
      ))}
    </svg>
  );
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = window.sessionStorage.getItem(SESSION_DISMISS_KEY) === "1";
    } catch {
      /* ignore */
    }
    if (dismissed || getCookieConsent()) return;
    const t = window.setTimeout(() => setVisible(true), 800);
    return () => window.clearTimeout(t);
  }, []);

  if (!visible) return null;

  const choose = (value: CookieConsentValue) => {
    saveConsent(value);
    setVisible(false);
  };

  const close = () => {
    try {
      window.sessionStorage.setItem(SESSION_DISMISS_KEY, "1");
    } catch {
      /* ignore */
    }
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-desc"
      className="fixed z-[60] bottom-4 left-4 right-4 sm:right-auto sm:bottom-6 sm:left-6 sm:w-[460px] cookie-pop"
    >
      <div className="relative flex items-center gap-4 sm:gap-5 rounded-2xl bg-white text-zinc-900 border border-zinc-900/90 shadow-[0_20px_60px_rgba(0,0,0,0.45)] p-5 sm:p-6 pr-10 sm:pr-11 font-sans">
        <button
          type="button"
          onClick={close}
          aria-label="Close cookie notice"
          className="absolute top-3 right-3 p-1.5 rounded-md text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
        >
          <X className="w-5 h-5 stroke-[2.5]" />
        </button>

        <div className="hidden min-[380px]:block shrink-0 w-16 h-16 sm:w-24 sm:h-24">
          <CookieIllustration />
        </div>

        <div className="min-w-0 flex-1 space-y-3">
          <h2 id="cookie-consent-title" className="text-xl sm:text-2xl font-bold tracking-tight leading-tight">
            We use Cookies
          </h2>
          <p id="cookie-consent-desc" className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
            We use essential cookies to run this site and, with your consent, analytics cookies to improve it. Read our{" "}
            <Link href="/cookie-policy" className="font-semibold text-zinc-900 underline underline-offset-2 hover:text-rose-600">
              Cookie Policy
            </Link>
            .
          </p>
          <div className="flex gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => choose("rejected")}
              className="flex-1 rounded-lg border-2 border-zinc-900 bg-white px-4 py-2 text-sm sm:text-base font-semibold text-zinc-900 hover:bg-zinc-100 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2"
            >
              Reject
            </button>
            <button
              type="button"
              onClick={() => choose("accepted")}
              className="flex-1 rounded-lg border-2 border-zinc-900 bg-zinc-900 px-4 py-2 text-sm sm:text-base font-semibold text-white hover:bg-zinc-700 hover:border-zinc-700 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2"
            >
              Accept
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
