import Link from "next/link";
import type { ReactNode } from "react";
import { CopyButton } from "@/components/CopyButton";
import { cx } from "./cx";

export interface ComponentShowcaseProps {
  /** Component family name, e.g. "LayerViewer". */
  title: string;
  /** One-line summary of what the component does. */
  description: string;
  /** The live component instance being showcased — caller-supplied. */
  demo: ReactNode;
  /** Usage snippet, rendered verbatim (whitespace preserved). */
  code: string;
  /** Optional peer-dependency install command. */
  install?: string;
  /** Optional source folder path to copy shadcn-style. */
  componentPath?: string;
  /** Optional short guide to interacting with the live demo. */
  controlsHint?: string;
  /** Optional category badge. */
  category?: string;
  /** Optional data provenance badge. */
  dataBadge?: string;
  /** Optional link to this component's documentation page. */
  docHref?: string;
  className?: string;
}

export function ComponentShowcase({
  title,
  description,
  demo,
  code,
  install,
  componentPath,
  controlsHint,
  category,
  dataBadge,
  docHref,
  className,
}: ComponentShowcaseProps) {
  return (
    <article className={cx("flex min-w-0 flex-col gap-6", className)}>
      <header className="flex flex-col gap-3">
        {(category || dataBadge) && (
          <div className="flex flex-wrap items-center gap-2">
            {category && (
              <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-xs font-medium text-secondary">
                {category}
              </span>
            )}
            {dataBadge && (
              <span className="rounded-full border border-border bg-surface-raised px-2.5 py-0.5 font-mono text-xs text-muted">
                {dataBadge}
              </span>
            )}
          </div>
        )}

        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{title}</h1>
            <p className="text-base leading-relaxed text-muted">{description}</p>
          </div>

          {docHref && (
            <Link
              href={docHref}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-medium text-accent transition-colors hover:border-accent"
            >
              Read {title} docs →
            </Link>
          )}
        </div>
      </header>

      <section
        aria-label={`${title} demo`}
        className="min-w-0 max-w-full overflow-hidden rounded-xl border border-border bg-surface"
      >
        {controlsHint && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-raised/60 px-4 py-2 text-xs text-muted">
            <span>
              <strong className="font-medium text-foreground">Controls:</strong> {controlsHint}
            </span>
          </div>
        )}
        <div className="min-w-0 max-w-full overflow-hidden p-3 sm:p-4">{demo}</div>
      </section>

      <section aria-label={`${title} usage`} className="flex min-w-0 flex-col gap-4">
        {install && (
          <div className="flex min-w-0 flex-col gap-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-sm font-semibold text-foreground">Install</h2>
                {componentPath && (
                  <span className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-xs text-muted">
                    copy {componentPath}
                  </span>
                )}
              </div>
              <CopyButton text={install} />
            </div>
            <div className="overflow-x-auto rounded-xl border border-border bg-surface px-4 py-3">
              <code className="whitespace-nowrap font-mono text-xs text-foreground sm:text-sm">{install}</code>
            </div>
          </div>
        )}

        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-foreground">Usage</h2>
            <CopyButton text={code} />
          </div>
          <pre className="max-w-full overflow-x-auto rounded-xl border border-border bg-surface p-4 font-mono text-xs leading-relaxed text-foreground sm:text-sm">
            <code>{code}</code>
          </pre>
        </div>
      </section>
    </article>
  );
}
