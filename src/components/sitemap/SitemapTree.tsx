"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronRight, Folder, FolderOpen, FileText, Search, X, ChevronsDownUp, ChevronsUpDown } from "lucide-react";
import type { TreeNode } from "@/lib/siteTree";

function countPages(nodes: TreeNode[]): number {
  return nodes.reduce((n, node) => n + (node.href ? 1 : 0) + countPages(node.children ?? []), 0);
}

function allFolderIds(nodes: TreeNode[], out: string[] = []): string[] {
  for (const n of nodes) {
    if (n.children?.length) {
      out.push(n.id);
      allFolderIds(n.children, out);
    }
  }
  return out;
}

/** Keeps nodes whose label or path matches, plus the folders leading to them. */
function filterTree(nodes: TreeNode[], q: string): TreeNode[] {
  if (!q) return nodes;
  const out: TreeNode[] = [];
  for (const n of nodes) {
    const selfMatch = n.label.toLowerCase().includes(q) || (n.href ?? "").toLowerCase().includes(q);
    const kids = n.children ? filterTree(n.children, q) : [];
    if (selfMatch && n.children) out.push(n);
    else if (selfMatch || kids.length) out.push({ ...n, children: n.children ? kids : undefined });
  }
  return out;
}

function Highlight({ text, q }: { text: string; q: string }) {
  if (!q) return <>{text}</>;
  const i = text.toLowerCase().indexOf(q);
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark className="bg-rose-500/25 text-white rounded-sm px-0.5">{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

interface RowProps {
  node: TreeNode;
  depth: number;
  open: Set<string>;
  toggle: (id: string) => void;
  q: string;
  isLast: boolean;
}

function TreeRow({ node, depth, open, toggle, q, isLast }: RowProps) {
  const isFolder = !!node.children?.length;
  const expanded = isFolder && (q ? true : open.has(node.id));
  // Count includes the folder's own page (e.g. the /managed-services hub)
  const pages = isFolder ? countPages(node.children!) + (node.href ? 1 : 0) : 0;

  return (
    <li className="relative">
      {/* Tree guide: horizontal elbow into this row */}
      {depth > 0 && (
        <span aria-hidden="true" className="absolute -left-[13px] top-[21px] w-3 border-t border-white/10" />
      )}
      {/* Hide the parent's vertical guide below the last child */}
      {depth > 0 && isLast && (
        <span aria-hidden="true" className="absolute -left-[14px] top-[22px] bottom-0 w-[3px] bg-[#070707]" />
      )}

      <div className="group flex items-center gap-1.5 rounded-lg pr-2 hover:bg-white/[0.03] transition-colors">
        {isFolder ? (
          <button
            type="button"
            onClick={() => toggle(node.id)}
            aria-expanded={expanded}
            aria-label={`${expanded ? "Collapse" : "Expand"} ${node.label}`}
            className="flex h-10 w-6 shrink-0 items-center justify-center text-zinc-500 hover:text-white cursor-pointer"
          >
            <ChevronRight className={`h-4 w-4 transition-transform duration-200 ${expanded ? "rotate-90" : ""}`} />
          </button>
        ) : (
          <span className="w-6 shrink-0" aria-hidden="true" />
        )}

        {isFolder ? (
          expanded ? (
            <FolderOpen className="h-5 w-5 shrink-0 text-rose-500" aria-hidden="true" />
          ) : (
            <Folder className="h-5 w-5 shrink-0 text-rose-500" aria-hidden="true" />
          )
        ) : (
          <FileText className="h-[18px] w-[18px] shrink-0 text-zinc-500 group-hover:text-zinc-300" aria-hidden="true" />
        )}

        <div className="flex min-w-0 flex-1 items-center gap-2.5 py-2">
          {node.href ? (
            <Link
              href={node.href}
              className={`truncate transition-colors hover:text-rose-400 ${
                isFolder ? "text-base sm:text-[17px] font-medium text-white" : "text-[15px] sm:text-base font-normal text-zinc-300"
              }`}
            >
              <Highlight text={node.label} q={q} />
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => toggle(node.id)}
              className="truncate text-left text-base sm:text-[17px] font-medium text-white cursor-pointer"
            >
              <Highlight text={node.label} q={q} />
            </button>
          )}
          {isFolder && (
            <span className="shrink-0 rounded-full bg-rose-500/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-rose-300">
              {pages}
            </span>
          )}
        </div>

      </div>

      {/* Children stay in the HTML when collapsed (hidden), so crawlers see every link */}
      {isFolder && (
        <ul
          hidden={!expanded}
          className="relative ml-[23px] border-l border-white/10 pl-[13px]"
        >
          {node.children!.map((child, i) => (
            <TreeRow
              key={child.id}
              node={child}
              depth={depth + 1}
              open={open}
              toggle={toggle}
              q={q}
              isLast={i === node.children!.length - 1}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

export function SitemapTree({ tree }: { tree: TreeNode[] }) {
  const folderIds = useMemo(() => allFolderIds(tree), [tree]);
  // Top-level sections start open
  const [open, setOpen] = useState<Set<string>>(() => new Set(tree.map((n) => n.id)));
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const visible = useMemo(() => filterTree(tree, q), [tree, q]);
  const matchCount = q ? countPages(visible) : null;
  const allOpen = open.size >= folderIds.length;

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#070707] shadow-[0_30px_80px_rgba(0,0,0,0.6)] overflow-hidden">
      {/* Toolbar: window dots, search, expand/collapse */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 border-b border-white/[0.08] bg-white/[0.02] px-4 py-3">
        <div className="hidden sm:flex items-center gap-1.5 pr-2" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-rose-500/80" />
          <span className="h-3 w-3 rounded-full bg-amber-400/70" />
          <span className="h-3 w-3 rounded-full bg-emerald-500/70" />
        </div>
        <label className="relative flex-1">
          <span className="sr-only">Search pages</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, e.g. Azure, London, pricing…"
            className="w-full rounded-lg border border-white/10 bg-black py-2 pl-9 pr-9 text-sm text-white placeholder-zinc-500 outline-none focus:border-rose-500/60 focus:ring-2 focus:ring-rose-500/15 transition"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-500 hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </label>
        <div className="flex items-center justify-between sm:justify-end gap-3">
          <span className="font-mono text-sm font-semibold text-zinc-200" aria-live="polite">
            {matchCount === null ? `${countPages(tree)} pages` : `${matchCount} match${matchCount === 1 ? "" : "es"}`}
          </span>
          <button
            type="button"
            onClick={() => setOpen(allOpen ? new Set() : new Set(folderIds))}
            disabled={!!q}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:border-white/30 hover:text-white disabled:opacity-40 transition cursor-pointer"
          >
            {allOpen ? <ChevronsDownUp className="h-3.5 w-3.5" /> : <ChevronsUpDown className="h-3.5 w-3.5" />}
            {allOpen ? "Collapse all" : "Expand all"}
          </button>
        </div>
      </div>

      {/* Root path */}
      <div className="px-4 sm:px-5 pt-4 font-mono text-sm text-zinc-400">
        <span className="text-rose-500">~</span>/msp.devopstrio.co.uk
      </div>

      <nav aria-label="All pages" className="px-2 sm:px-3 pb-5 pt-1">
        {visible.length ? (
          <ul className="space-y-0.5">
            {visible.map((node, i) => (
              <TreeRow
                key={node.id}
                node={node}
                depth={0}
                open={open}
                toggle={toggle}
                q={q}
                isLast={i === visible.length - 1}
              />
            ))}
          </ul>
        ) : (
          <p className="px-4 py-10 text-center text-sm text-zinc-500">
            No pages match &ldquo;{query}&rdquo;.
          </p>
        )}
      </nav>
    </div>
  );
}

export default SitemapTree;
