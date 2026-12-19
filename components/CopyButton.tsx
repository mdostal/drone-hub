"use client";

import { useEffect, useRef, useState } from "react";
import { cx } from "./showcase/cx";

type CopyStatus = "idle" | "copied" | "error";

export interface CopyButtonProps {
  text: string;
  className?: string;
}

const LABELS: Record<CopyStatus, string> = {
  idle: "Copy",
  copied: "Copied",
  error: "Couldn't copy",
};

export function CopyButton({ text, className }: CopyButtonProps) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
    timerRef.current = setTimeout(() => {
      setStatus("idle");
      timerRef.current = null;
    }, 1800);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className={cx(
        "inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors active:scale-[0.98]",
        status === "copied"
          ? "border-secondary/60 bg-secondary/15 text-secondary"
          : status === "error"
            ? "border-accent/60 bg-accent/15 text-accent"
            : "border-border bg-surface text-foreground hover:border-accent hover:text-accent",
        className,
      )}
    >
      {status === "copied" ? (
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
          <path
            d="M3 8.5 L6.5 12 L13 4.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="dh-check-path"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
          <rect x="5" y="5" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
          <path d="M11 5V3.5A1.5 1.5 0 0 0 9.5 2H3.5A1.5 1.5 0 0 0 2 3.5V9.5A1.5 1.5 0 0 0 3.5 11H5" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      )}
      <span>{LABELS[status]}</span>
    </button>
  );
}
