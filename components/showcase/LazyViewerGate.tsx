"use client";

import { useState, type ReactNode } from "react";
import { cx } from "./cx";

export interface LazyViewerGateProps {
  title: string;
  subtitle: string;
  stats: readonly string[];
  launchLabel?: string;
  variant: "mesh" | "voxel";
  className?: string;
  children: () => ReactNode;
}

function hasWebGLSupport(): boolean {
  if (typeof document === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function LazyViewerGate({
  title,
  subtitle,
  stats,
  launchLabel = "Launch Interactive 3D Viewer",
  variant,
  className,
  children,
}: LazyViewerGateProps) {
  const [launched, setLaunched] = useState(false);
  const [webglError, setWebglError] = useState(false);

  function handleLaunch() {
    if (!hasWebGLSupport()) {
      setWebglError(true);
      return;
    }
    setWebglError(false);
    setLaunched(true);
  }

  if (launched) {
    return (
      <div className={cx("flex h-full w-full min-w-0 flex-col overflow-hidden", className)}>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-raised/80 px-3 py-2 text-xs">
          <span className="inline-flex items-center gap-2 font-medium text-foreground">
            <span className="h-2 w-2 rounded-full bg-secondary" aria-hidden="true" />
            WebGL active · {title}
          </span>
          <button
            type="button"
            onClick={() => setLaunched(false)}
            className="min-h-[36px] rounded-lg border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            Unload 3D
          </button>
        </div>
        <div className="min-h-0 min-w-0 flex-1 overflow-hidden">{children()}</div>
      </div>
    );
  }

  return (
    <div
      className={cx(
        "relative flex h-full w-full min-w-0 flex-col items-center justify-center gap-4 overflow-hidden bg-background p-5 text-center sm:p-8",
        className,
      )}
    >
      {/* Lightweight spatial preview graphic — 0 KB WebGL until launched */}
      <svg viewBox="0 0 280 120" className="h-28 w-full max-w-[280px]" fill="none" aria-hidden="true">
        {variant === "mesh" ? (
          <>
            <ellipse cx="140" cy="94" rx="92" ry="18" stroke="var(--color-border-strong)" strokeDasharray="4 4" />
            <polygon
              points="140,14 202,42 202,82 140,104 78,82 78,42"
              fill="var(--color-accent)"
              fillOpacity="0.14"
              stroke="var(--color-accent)"
              strokeWidth="1.8"
            />
            <path d="M140 14 V104 M78 42 L140 66 L202 42" stroke="var(--color-accent)" strokeWidth="1.3" />
            <circle cx="100" cy="58" r="4" fill="var(--color-secondary)" />
            <circle cx="182" cy="66" r="4" fill="var(--color-secondary)" />
            <line x1="100" y1="58" x2="182" y2="66" stroke="var(--color-secondary)" strokeWidth="1.6" strokeDasharray="4 3" />
          </>
        ) : (
          <>
            {[
              [70, 68, "var(--color-secondary)"],
              [105, 56, "var(--color-secondary)"],
              [140, 40, "var(--color-accent)"],
              [175, 52, "var(--color-secondary)"],
              [210, 66, "var(--color-muted)"],
            ].map(([x, y, c], i) => (
              <g key={i} transform={`translate(${x},${y})`}>
                <polygon points="0,-16 22,-5 0,6 -22,-5" fill={c as string} fillOpacity="0.88" />
                <polygon points="-22,-5 0,6 0,30 -22,19" fill={c as string} fillOpacity="0.45" />
                <polygon points="22,-5 0,6 0,30 22,19" fill={c as string} fillOpacity="0.65" />
              </g>
            ))}
          </>
        )}
      </svg>

      <div className="flex max-w-md flex-col gap-1.5">
        <p className="text-base font-semibold text-foreground">{title}</p>
        <p className="text-sm text-muted">{subtitle}</p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        {stats.map((stat) => (
          <span
            key={stat}
            className="rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-xs text-muted"
          >
            {stat}
          </span>
        ))}
      </div>

      {webglError && (
        <p role="alert" className="max-w-sm rounded-lg border border-border bg-surface px-3 py-2 text-xs text-foreground">
          WebGL appears unavailable in this browser context. Enable hardware acceleration and try again.
        </p>
      )}

      <button
        type="button"
        data-launch="true"
        onClick={handleLaunch}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-accent-solid bg-accent-solid px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:border-accent-dark hover:bg-accent-dark active:scale-[0.98]"
      >
        <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor" aria-hidden="true">
          <polygon points="4,2.5 13.5,8 4,13.5" />
        </svg>
        {webglError ? "Retry 3D Launch" : launchLabel}
      </button>

      <p className="text-xs text-muted">
        Loads Three.js &amp; sample mesh on demand so initial page paint stays instant.
      </p>
    </div>
  );
}
