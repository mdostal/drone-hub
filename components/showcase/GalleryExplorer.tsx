"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { ComponentCatalogEntry, ComponentCategory } from "@/lib/component-catalog";
import { CardPreview } from "./CardPreview";
import { cx } from "./cx";

const CATEGORIES: readonly ("All" | ComponentCategory)[] = [
  "All",
  "Spatial & 3D",
  "Video & Media",
  "Pipeline & Ops",
];

type ViewMode = "grid" | "compact";

export function GalleryExplorer({ entries }: { entries: readonly ComponentCatalogEntry[] }) {
  const [category, setCategory] = useState<"All" | ComponentCategory>("All");
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const inputRef = useRef<HTMLInputElement>(null);

  // Hydrate initial filter state from URL query params if present
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const catParam = params.get("cat");
      const qParam = params.get("q");
      if (catParam && (CATEGORIES as readonly string[]).includes(catParam)) {
        setCategory(catParam as "All" | ComponentCategory);
      }
      if (qParam) setQuery(qParam);
    } catch {
      // Ignore in non-browser environments
    }
  }, []);

  // Sync filter state back to URL without adding history noise
  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      if (category === "All") url.searchParams.delete("cat");
      else url.searchParams.set("cat", category);
      if (!query.trim()) url.searchParams.delete("q");
      else url.searchParams.set("q", query.trim());
      window.history.replaceState(null, "", url.toString());
    } catch {
      // Ignore in test environments
    }
  }, [category, query]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (
        e.key === "/" &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((entry) => {
      if (category !== "All" && entry.category !== category) return false;
      if (!q) return true;
      return (
        entry.name.toLowerCase().includes(q) ||
        entry.description.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q) ||
        entry.dataBadge.toLowerCase().includes(q)
      );
    });
  }, [entries, category, query]);

  return (
    <section aria-label="Component directory" className="flex min-w-0 flex-col gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            const count = cat === "All" ? entries.length : entries.filter((e) => e.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(cat)}
                className={cx(
                  "min-h-[40px] rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "border-accent-solid bg-accent-solid text-white"
                    : "border-border bg-surface text-foreground hover:border-accent hover:text-accent",
                )}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex min-w-0 items-center gap-2">
          <label className="relative flex min-w-0 flex-1 items-center sm:w-56 sm:flex-initial">
            <span className="sr-only">Filter components</span>
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter components… (/)"
              className="min-h-[40px] w-full rounded-xl border border-border bg-surface px-3.5 py-1.5 text-sm text-foreground placeholder:text-muted focus:border-accent"
            />
          </label>
          <div
            role="group"
            aria-label="Layout density"
            className="inline-flex shrink-0 rounded-xl border border-border bg-surface p-0.5"
          >
            {(["grid", "compact"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                aria-pressed={viewMode === mode}
                onClick={() => setViewMode(mode)}
                className={cx(
                  "min-h-[36px] rounded-lg px-2.5 text-xs font-medium capitalize transition-colors",
                  viewMode === mode
                    ? "bg-accent-solid text-white"
                    : "text-muted hover:text-foreground",
                )}
              >
                {mode === "grid" ? "Cards" : "List"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {filtered.length} of {entries.length} components
      </p>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-border bg-surface p-8 text-center">
          <p className="text-sm font-medium text-foreground">No components match &ldquo;{query}&rdquo;.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="min-h-[44px] rounded-lg border border-border bg-surface-raised px-4 py-2 text-xs font-medium text-foreground hover:border-accent hover:text-accent"
          >
            Reset filters
          </button>
        </div>
      ) : viewMode === "compact" ? (
        <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface">
          {filtered.map((entry) => (
            <li
              key={entry.name}
              className="flex flex-col gap-3 px-4 py-3.5 transition-colors hover:bg-surface-raised/60 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-foreground">{entry.name}</span>
                  <span className="rounded-full border border-border bg-surface-raised px-2 py-0.5 font-mono text-[11px] font-medium text-secondary">
                    {entry.category}
                  </span>
                  <span className="rounded-full border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted">
                    {entry.dataBadge}
                  </span>
                </div>
                <span className="text-xs leading-relaxed text-muted">{entry.description}</span>
                {entry.note && (
                  <p className="text-xs text-muted">
                    {entry.note.text}{" "}
                    <Link href={entry.note.href} className="font-medium text-accent underline hover:text-accent-dark">
                      {entry.note.label}
                    </Link>
                    .
                  </p>
                )}
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {entry.demoHref && (
                  <Link
                    href={entry.demoHref}
                    aria-label={`${entry.demoLabel}: ${entry.name}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-accent/40 bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent transition-colors hover:border-accent-solid hover:bg-accent-solid hover:text-white"
                  >
                    {entry.demoLabel}
                  </Link>
                )}
                <Link
                  href={entry.docHref}
                  aria-label={`Docs: ${entry.name}`}
                  className="inline-flex min-h-[40px] items-center rounded-lg border border-border bg-surface-raised px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  Docs
                </Link>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((entry, idx) => (
            <li
              key={entry.name}
              style={{ animationDelay: `${Math.min(idx * 22, 190)}ms` }}
              className="dh-card-reveal dh-card-hover flex h-full min-w-0 flex-col gap-3 rounded-xl border border-border bg-surface p-4 hover:border-accent/60 hover:shadow-sm"
            >
              <CardPreview slug={entry.slug} />

              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-base font-semibold text-foreground">{entry.name}</span>
                <span className="shrink-0 rounded-full border border-border bg-surface-raised px-2 py-0.5 font-mono text-[11px] font-medium text-muted">
                  {entry.dataBadge}
                </span>
              </div>

              <span className="flex-1 text-sm leading-relaxed text-muted">{entry.description}</span>

              <div className="mt-1 flex flex-wrap items-center gap-2 pt-2 text-sm">
                {entry.demoHref && (
                  <Link
                    href={entry.demoHref}
                    aria-label={`${entry.demoLabel}: ${entry.name}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-accent/40 bg-accent/12 px-3.5 py-2 text-xs font-semibold text-accent transition-colors hover:border-accent-solid hover:bg-accent-solid hover:text-white"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                    {entry.demoLabel}
                  </Link>
                )}
                <Link
                  href={entry.docHref}
                  aria-label={`Docs: ${entry.name}`}
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-border bg-surface-raised px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  Docs
                </Link>
              </div>

              {entry.note && (
                <p className="text-xs text-muted">
                  {entry.note.text}{" "}
                  <Link href={entry.note.href} className="font-medium text-accent underline hover:text-accent-dark">
                    {entry.note.label}
                  </Link>
                  .
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
