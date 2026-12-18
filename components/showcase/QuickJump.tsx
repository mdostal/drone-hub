"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { COMPONENT_CATALOG } from "@/lib/component-catalog";

interface JumpItem {
  id: string;
  label: string;
  subtitle: string;
  href: string;
  badge: string;
}

const JUMP_ITEMS: readonly JumpItem[] = [
  { id: "home", label: "Component Gallery", subtitle: "All 14 components & demos", href: "/", badge: "Home" },
  { id: "intro", label: "Introduction & Quickstart", subtitle: "Architecture and copy-paste setup", href: "/docs", badge: "Docs" },
  ...COMPONENT_CATALOG.flatMap((c): JumpItem[] => {
    const out: JumpItem[] = [];
    if (c.demoHref) {
      out.push({
        id: `demo-${c.slug}`,
        label: `${c.name} — Live Demo`,
        subtitle: c.description,
        href: c.demoHref,
        badge: "Demo",
      });
    }
    out.push({
      id: `doc-${c.slug}`,
      label: `${c.name} — Docs`,
      subtitle: `${c.componentPath} · ${c.dataBadge}`,
      href: c.docHref,
      badge: "Docs",
    });
    return out;
  }),
];

export function QuickJump() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelected(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return JUMP_ITEMS.slice(0, 12);
    return JUMP_ITEMS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q),
    ).slice(0, 12);
  }, [query]);

  function navigateTo(href: string) {
    setOpen(false);
    router.push(href);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Quick jump to any component or doc (Command K)"
        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-border bg-surface px-2.5 text-xs font-medium text-muted transition-colors hover:border-accent hover:text-foreground"
      >
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="7" cy="7" r="4.5" />
          <path d="M10.5 10.5 L14 14" strokeLinecap="round" />
        </svg>
        <span className="hidden md:inline">Jump</span>
        <kbd className="hidden rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted md:inline">
          ⌘K
        </kbd>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quick jump palette"
          className="fixed inset-0 z-50 flex items-start justify-center bg-background/75 p-4 pt-16 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 border-b border-border px-3.5 py-2.5">
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelected(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setSelected((s) => Math.min(s + 1, Math.max(matches.length - 1, 0)));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setSelected((s) => Math.max(s - 1, 0));
                  } else if (e.key === "Enter" && matches[selected]) {
                    e.preventDefault();
                    navigateTo(matches[selected].href);
                  }
                }}
                placeholder="Jump to demo or docs (e.g. Model3D, LayerViewer)…"
                className="min-h-[36px] flex-1 bg-transparent text-sm text-foreground placeholder:text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md border border-border bg-background px-2 py-1 font-mono text-[11px] text-muted hover:text-foreground"
              >
                Esc
              </button>
            </div>

            <ul className="max-h-80 divide-y divide-border/60 overflow-y-auto p-1.5">
              {matches.length === 0 ? (
                <li className="px-3 py-6 text-center text-sm text-muted">No matching components or docs.</li>
              ) : (
                matches.map((item, idx) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => navigateTo(item.href)}
                      onMouseEnter={() => setSelected(idx)}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                        idx === selected ? "bg-accent/12 text-foreground" : "text-foreground hover:bg-surface-raised"
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">{item.label}</p>
                        <p className="truncate text-xs text-muted">{item.subtitle}</p>
                      </div>
                      <span className="shrink-0 rounded-full border border-border bg-background px-2 py-0.5 font-mono text-[11px] font-medium text-secondary">
                        {item.badge}
                      </span>
                    </button>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
