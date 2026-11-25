"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, BookOpen, AlertCircle, X, Download, ExternalLink } from "lucide-react";
import { insightsApi, TransformedPost, isPublishedPost } from "@/lib/insightsApi";

function getActualId(param: string): string {
  if (!param) return param;
  if (param.includes("-")) {
    const parts = param.split("-");
    const lastPart = parts[parts.length - 1];
    if (/^[a-f0-9]{24}$/i.test(lastPart)) {
      return lastPart;
    }
  }
  return param;
}

export default function DocumentReaderPage() {
  const params = useParams();
  const categorySlug = (params?.categorySlug as string) || "blogs";
  const postId = (params?.postId as string) || "";
  const actualId = getActualId(postId);

  const [post, setPost] = useState<TransformedPost | null>(null);
  const [docUrl, setDocUrl] = useState<string | null>(null);
  const [docTitle, setDocTitle] = useState<string>("Document Reader");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPostDoc() {
      try {
        setLoading(true);
        const raw = await insightsApi.getContentById(actualId);
        const data = raw?.item ?? raw;
        if (data && data.id && isPublishedPost(data)) {
          const transformed = insightsApi.transformContent(data);
          setPost(transformed);

          // Check if post has a document block
          if (transformed.rawBlocks) {
            const docBlock = transformed.rawBlocks.find((b) => b.type === "document");
            if (docBlock?.data) {
              const url = insightsApi.getDocumentUrl(docBlock.data.file_id, docBlock.data.url);
              setDocUrl(url || null);
              if (docBlock.data.title) setDocTitle(docBlock.data.title);
            }
          }

          // If no document block attached, check category or default sample document
          if (!docUrl) {
            const isWhitepaperOrOffering = [
              "white-paper",
              "white-papers",
              "case-studies",
              "our-offerings",
            ].includes(categorySlug.toLowerCase());

            if (isWhitepaperOrOffering) {
              setDocUrl("/uploads/pdf/1790068452581_IT_Helpdesk___Remote_Support.pdf");
              setDocTitle(`${transformed.title} — Executive Brief`);
            }
          }
        }
      } catch (err) {
        console.error("Failed to load publication for reader:", err);
      } finally {
        setLoading(false);
      }
    }
    loadPostDoc();
  }, [actualId, categorySlug]);

  const articleUrl = `/insights/${categorySlug}/${postId}`;
  const resolvedUrl = docUrl
    ? docUrl.startsWith("http")
      ? `/api/pdf-proxy?url=${encodeURIComponent(docUrl)}`
      : docUrl
    : null;

  return (
    <main className="fixed inset-0 z-50 bg-black flex flex-col text-white">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between p-4 bg-zinc-950 border-b border-zinc-900 shadow-md">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href={articleUrl}
            className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
            title="Return to Article"
          >
            <ArrowLeft size={16} />
          </Link>
          <div className="flex items-center gap-2 text-left min-w-0">
            <BookOpen className="text-rose-500 shrink-0" size={16} />
            <div className="min-w-0">
              <span className="text-xs font-semibold text-zinc-200 block max-w-xs md:max-w-md truncate">
                {post ? post.title : docTitle}
              </span>
              <span className="text-[10px] text-zinc-500 font-mono uppercase block">
                Devopstrio Fullscreen PDF Reader
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {resolvedUrl && (
            <a
              href={resolvedUrl}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-xs font-mono text-white transition-colors shadow-sm"
            >
              <Download size={14} />
              <span className="hidden sm:inline">Download PDF</span>
            </a>
          )}

          <Link
            href={articleUrl}
            className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
            title="Close Reader"
          >
            <X size={16} />
          </Link>
        </div>
      </div>

      {/* Frame content */}
      <div className="flex-1 bg-zinc-900/40 p-2 sm:p-4">
        {loading ? (
          <div className="w-full h-full flex flex-col items-center justify-center text-zinc-500 space-y-3">
            <div className="w-8 h-8 rounded-full border-2 border-zinc-800 border-t-rose-600 animate-spin" />
            <span className="text-xs font-mono uppercase tracking-widest">Opening PDF Document...</span>
          </div>
        ) : !resolvedUrl ? (
          <div className="w-full h-full flex flex-col items-center justify-center border border-dashed border-zinc-800 rounded-xl max-w-md mx-auto my-auto p-8 text-center bg-zinc-950/40 space-y-4">
            <AlertCircle className="text-zinc-600 mx-auto" size={36} />
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-zinc-300">No document attachment found</h3>
              <p className="text-xs text-zinc-500">
                This publication does not have a downloadable PDF blueprint attached.
              </p>
            </div>
            <Link
              href={articleUrl}
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg text-xs font-bold tracking-wider uppercase bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white transition-all shadow-md"
            >
              Back to Article
            </Link>
          </div>
        ) : (
          <iframe
            src={`${resolvedUrl}#toolbar=1`}
            className="w-full h-full border border-zinc-850 rounded-xl bg-zinc-950"
            title={docTitle}
          />
        )}
      </div>
    </main>
  );
}
