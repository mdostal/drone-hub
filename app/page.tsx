import Link from "next/link";
import { CopyButton } from "@/components/CopyButton";
import { HeroSchematic } from "@/components/showcase/CardPreview";
import { GalleryExplorer } from "@/components/showcase/GalleryExplorer";
import { COMPONENT_CATALOG } from "@/lib/component-catalog";

const QUICKSTART_CMD = "git clone https://github.com/mdostal/drone-hub && cd drone-hub && npm install && npm run dev";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-10 overflow-x-clip px-4 py-8 sm:px-8 sm:py-10">
      <header className="grid min-w-0 items-center gap-6 lg:grid-cols-[1.25fr_1fr]">
        <div className="flex min-w-0 flex-col gap-4">
          <span className="inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs font-medium text-secondary">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" aria-hidden="true" />
            <span className="truncate">Own the viewer · Buy only compute · MIT</span>
          </span>

          <div className="flex min-w-0 flex-col gap-2">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Drone Hub</h1>
            <p className="max-w-xl text-base leading-relaxed text-muted">
              Plug-and-play React components for drone property intelligence — maps, 3D meshes, walkthrough tours, and
              Minecraft terrain exporters you drop directly into your own Next.js or React app.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/components/layer-viewer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-accent-solid bg-accent-solid px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-accent-dark hover:bg-accent-dark"
            >
              Try LayerViewer Demo
            </Link>
            <Link
              href="/docs"
              className="inline-flex min-h-[44px] items-center rounded-xl border border-border bg-surface px-4 py-2 text-sm font-medium text-accent transition-colors hover:border-accent"
            >
              Read the Introduction →
            </Link>
          </div>

          <div className="flex min-w-0 max-w-full items-center justify-between gap-2 overflow-hidden rounded-xl border border-border bg-surface px-3 py-2">
            <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs text-foreground">
              {QUICKSTART_CMD}
            </code>
            <CopyButton text={QUICKSTART_CMD} className="shrink-0" />
          </div>
        </div>

        <HeroSchematic />
      </header>

      <section
        aria-label="How Drone Hub fits into your stack"
        className="grid min-w-0 gap-3 rounded-2xl border border-border bg-surface p-4 sm:grid-cols-3 sm:p-5"
      >
        <div className="flex min-w-0 flex-col gap-1">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-secondary">
            1 · Bring Your Assets
          </span>
          <p className="text-sm font-semibold text-foreground">GeoTIFFs, glTF meshes &amp; flight logs</p>
          <p className="text-xs leading-relaxed text-muted">
            Run photogrammetry anywhere (OpenDroneMap, LiDAR, or stock samples) and serve static files from your CDN.
          </p>
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-secondary">
            2 · Copy the Viewers
          </span>
          <p className="text-sm font-semibold text-foreground">MapLibre GL · Three.js · React 19</p>
          <p className="text-xs leading-relaxed text-muted">
            Copy individual components into your repo — heavy 3D demos load WebGL lazily on demand with zero vendor SaaS.
          </p>
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-secondary">
            3 · Ship With Full Control
          </span>
          <p className="text-sm font-semibold text-foreground">MIT licensed · 100% client-side</p>
          <p className="text-xs leading-relaxed text-muted">
            No auth wall, no telemetry lock-in, and full TypeScript source you own and customize alongside your app.
          </p>
        </div>
      </section>

      <GalleryExplorer entries={COMPONENT_CATALOG} />
    </main>
  );
}
