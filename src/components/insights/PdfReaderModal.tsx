"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BookOpen, X, Download, Maximize2, ExternalLink, Loader2, AlertCircle } from "lucide-react";

interface PdfReaderModalProps {
  isOpen: boolean;
  onClose: () => void;
  pdfUrl: string;
  title: string;
  fullscreenUrl?: string;
}

export function PdfReaderModal({
  isOpen,
  onClose,
  pdfUrl,
  title,
  fullscreenUrl,
}: PdfReaderModalProps) {
  const [loading, setLoading] = useState(true);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !pdfUrl) return null;

  // Format proxy url if needed for browser CORS safety
  const resolvedUrl = pdfUrl.startsWith("http")
    ? `/api/pdf-proxy?url=${encodeURIComponent(pdfUrl)}`
    : pdfUrl;

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex flex-col text-white animate-fadeIn"
    >
      {/* Top Header Bar */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-zinc-950 border-b border-white/[0.1] shadow-lg">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-500 shrink-0">
            <BookOpen className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-medium text-white truncate max-w-sm sm:max-w-md lg:max-w-xl">
              {title}
            </h3>
            <span className="text-[10px] font-mono uppercase tracking-wider text-rose-400 block">
              Devopstrio Document Reader
            </span>
          </div>
        </div>

        {/* Right Toolbar Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {fullscreenUrl && (
            <Link
              href={fullscreenUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-xs font-mono text-zinc-300 hover:text-white border border-white/[0.08] transition-colors"
              title="Open Fullscreen Reader Tab"
            >
              <Maximize2 className="w-3.5 h-3.5 text-rose-500" />
              <span>Fullscreen</span>
            </Link>
          )}

          <a
            href={resolvedUrl}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-xs font-mono text-white transition-colors shadow-sm"
            title="Download Document"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Download</span>
          </a>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-white/[0.08] transition-colors cursor-pointer"
            aria-label="Close document reader"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Frame Container */}
      <div className="flex-1 relative bg-zinc-900/60 p-2 sm:p-4">
        {loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 z-10 space-y-3">
            <Loader2 className="w-8 h-8 text-rose-500 animate-spin" />
            <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
              Loading Document Viewer...
            </span>
          </div>
        )}

        <iframe
          src={`${resolvedUrl}#toolbar=1&navpanes=0`}
          title={title}
          onLoad={() => setLoading(false)}
          className="w-full h-full rounded-xl border border-white/[0.08] bg-zinc-950"
        />
      </div>
    </div>
  );
}
