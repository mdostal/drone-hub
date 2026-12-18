import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyButton } from "@/components/CopyButton";
import { Markdown } from "@/components/Markdown";
import { CATALOG_BY_SLUG } from "@/lib/component-catalog";

const KNOWN_SLUGS = [
  "video-tour",
  "video-annotator",
  "layer-viewer",
  "model3d",
  "land-overlay",
  "voxel-terrain",
  "content-engine",
  "minecraft-export",
  "file-upload",
  "file-list",
  "processing-status",
  "flight-coverage-analyzer",
  "tour-builder",
  "gallery",
] as const;

type KnownSlug = (typeof KNOWN_SLUGS)[number];

function isKnownSlug(slug: string): slug is KnownSlug {
  return (KNOWN_SLUGS as readonly string[]).includes(slug);
}

export function generateStaticParams() {
  return KNOWN_SLUGS.map((slug) => ({ slug }));
}

export default async function DocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  if (!isKnownSlug(slug)) {
    notFound();
  }

  const filePath = path.join(process.cwd(), "docs", "components", `${slug}.md`);
  const markdown = fs.readFileSync(filePath, "utf-8");
  const meta = CATALOG_BY_SLUG[slug];
  const wordCount = markdown.trim().split(/\s+/).length;

  return (
    <article className="min-w-0">
      {meta && (
        <section
          aria-label="Component reference summary"
          className="mb-8 flex flex-col gap-5 rounded-2xl border border-border bg-surface p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex min-w-0 flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-border bg-surface-raised px-2.5 py-0.5 font-mono text-xs font-medium text-secondary">
                  {meta.category}
                </span>
                <span className="rounded-full border border-border bg-background px-2.5 py-0.5 font-mono text-xs text-muted">
                  {meta.dataBadge}
                </span>
                <span className="rounded-full border border-border bg-background px-2.5 py-0.5 font-mono text-xs text-muted">
                  MIT · Client-side
                </span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{meta.name}</h1>
            </div>

            {meta.demoHref && (
              <Link
                href={meta.demoHref}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border border-accent-solid bg-accent-solid px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-accent-dark hover:bg-accent-dark"
              >
                Open Live Demo →
              </Link>
            )}
          </div>

          <p className="text-base leading-relaxed text-muted">{meta.description}</p>

          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
              Install Peer Dependencies
            </span>
            <div className="flex min-w-0 max-w-full items-center justify-between gap-2 overflow-hidden rounded-xl border border-border bg-background px-3.5 py-2.5">
              <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs text-foreground">
                {meta.installCmd}
              </code>
              <CopyButton text={meta.installCmd} className="shrink-0" />
            </div>
          </div>

          <dl className="grid gap-3 border-t border-border pt-4 text-xs sm:grid-cols-2">
            <div className="flex flex-col gap-1">
              <dt className="font-mono font-semibold uppercase tracking-wider text-muted">Source Location</dt>
              <dd className="font-mono text-foreground">{meta.componentPath}</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="font-mono font-semibold uppercase tracking-wider text-muted">Interactive Controls</dt>
              <dd className="text-foreground">{meta.controlsHint}</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="font-mono font-semibold uppercase tracking-wider text-muted">Runtime Boundary</dt>
              <dd className="text-foreground">100% browser-rendered React 19 component — zero server lock-in</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="font-mono font-semibold uppercase tracking-wider text-muted">Sample Data &amp; Privacy</dt>
              <dd className="text-foreground">Public, ungated sample assets only — bring your own CDN or storage</dd>
            </div>
          </dl>
        </section>
      )}

      <details className="rounded-2xl border border-border bg-surface/70 p-4 sm:p-5">
        <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-foreground transition-colors hover:text-accent">
          <span>Full Technical Specification, Architecture &amp; Design Notes</span>
          <span className="shrink-0 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs font-normal text-muted">
            ~{wordCount.toLocaleString()} words · Expand
          </span>
        </summary>
        <div className="mt-5 border-t border-border pt-5">
          <Markdown>{markdown}</Markdown>
        </div>
      </details>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-sm">
        <Link href="/" className="inline-flex min-h-[44px] items-center font-medium text-accent hover:underline">
          ← Back to all components
        </Link>
        {meta?.demoHref && (
          <Link href={meta.demoHref} className="inline-flex min-h-[44px] items-center font-medium text-accent hover:underline">
            Try {meta.name} live demo →
          </Link>
        )}
      </div>
    </article>
  );
}
