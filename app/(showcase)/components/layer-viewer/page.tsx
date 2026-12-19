"use client";

// Public showcase page for <LayerViewer> + <LayerControl>. This whole repo
// carries no gating of any kind (see CLAUDE.md's "Scope boundary" section).
//
// public/layer-viewer-samples/2806-prado/layers.json is synthetic sample
// data (not real property photogrammetry) — see docs/components/layer-viewer.md's
// "Sample data provenance" section for exactly what's real vs. synthetic in it.
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { ComponentShowcase } from "@/components/showcase";
import { CATALOG_BY_SLUG } from "@/lib/component-catalog";
import { LayerControl } from "@/components/LayerViewer";
import type { LayerDef, LayerViewerHandle } from "@/components/LayerViewer";
import { withBasePath } from "@/lib/base-path";

// <LayerViewer> is the heavy client-side viewer (MapLibre GL touches
// window/canvas at construction) — CLAUDE.md's "every heavy viewer =
// next/dynamic({ssr:false})" convention, same as app/properties/[slug]/page.tsx.
const LayerViewer = dynamic(() => import("@/components/LayerViewer").then((mod) => mod.LayerViewer), {
  ssr: false,
});
// <CompareSwipe>/<AlignControl> — layerviewer-phase2-tools epic's two
// SEPARATE sibling components (see docs/components/layer-viewer.md's "Phase
// 2 tools" section for why they're siblings rather than built into
// <LayerViewer> the way Measure/Annotate are). Each owns its own extra
// MapLibre `Map` instance(s) at construction, same "touches window/canvas"
// reasoning as <LayerViewer> itself — dynamic-imported the same way.
const CompareSwipe = dynamic(() => import("@/components/LayerViewer").then((mod) => mod.CompareSwipe), {
  ssr: false,
});
const AlignControl = dynamic(() => import("@/components/LayerViewer").then((mod) => mod.AlignControl), {
  ssr: false,
});

// Which of the two mutually-exclusive extra overlays (if any) is currently
// shown — mirrors <LayerViewer>'s OWN internal Measure/Annotate mutual
// exclusion (see LayerViewer.tsx's `annotationModeRef` comment): both
// <CompareSwipe> and <AlignControl> are full-bleed absolutely-positioned
// overlays, so showing both at once would visually collide (two divider/
// ghost-pane overlays stacked on top of each other) even though nothing
// about their own click-handling would technically conflict the way
// Measure/Annotate's did. "none" leaves <LayerViewer>'s own Measure/Annotate
// tools as the only interactive overlays, matching this page's pre-Phase-2
// default.
type ExtraTool = "none" | "compare" | "align";

const USAGE_CODE = `import { LayerViewer, LayerControl, CompareSwipe, AlignControl } from "@/components/LayerViewer";
import type { LayerDef, LayerViewerHandle } from "@/components/LayerViewer";

const viewerRef = useRef<LayerViewerHandle>(null);
const [layers, setLayers] = useState<LayerDef[]>([]);
const [isFullscreen, setIsFullscreen] = useState(false);

<LayerViewer
  ref={viewerRef}
  manifest="/layer-viewer-samples/2806-prado/layers.json"
  onLayersChange={setLayers}
  onFullscreenChange={setIsFullscreen}
/>
{/* Measure + Annotate are built into <LayerViewer> itself — their own
    floating panels (bottom-left / top-left) render automatically, no
    extra wiring needed. They're mutually exclusive: activating one
    turns the other off (see docs/components/layer-viewer.md's
    "Phase 2 tools" section for the click-ownership integration check
    behind that). */}
<LayerControl
  layers={layers}
  onToggle={(id, toggle) => viewerRef.current?.toggleLayer(id, toggle)}
  onOpacityChange={(id, opacity) => viewerRef.current?.setOpacity(id, opacity)}
/>
<button onClick={() => viewerRef.current?.toggleFullscreen()}>
  {isFullscreen ? "Exit fullscreen" : "Fullscreen"}
</button>

{/* Compare and Align are separate siblings — mount them only when a
    consumer wants that overlay, passing the SAME viewerRef + layers. */}
<CompareSwipe viewerRef={viewerRef} layers={layers} layerA="ortho" layerB="hillshade" />
<AlignControl viewerRef={viewerRef} layers={layers} />`;

// Mirrors the ref-handle wiring pattern from app/properties/[slug]/page.tsx:
// LayerViewer and LayerControl are independent siblings, wired together by
// the consumer via a ref handle + layers state (see
// components/LayerViewer/index.ts's header comment).
export default function LayerViewerShowcasePage() {
  const viewerRef = useRef<LayerViewerHandle>(null);
  const [layers, setLayers] = useState<LayerDef[]>([]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [layersOpen, setLayersOpen] = useState(false);
  // Compare/Align toggle — see ExtraTool's own comment above for why these
  // two (unlike Measure/Annotate, which are always-on inside <LayerViewer>
  // itself) are mounted conditionally by THIS page, mutually exclusive with
  // each other.
  const [extraTool, setExtraTool] = useState<ExtraTool>("none");

  // Dev-only test hook, same pattern/rationale as
  // app/(showcase)/components/land-overlay/page.tsx's own copy of this
  // effect: land-overlay-test-suite's GL-state-pollution regression
  // (lib/maplibre-model-layer.placement.test.ts) needs a "the model layer
  // never touched this map's GL context at all" reference render of the
  // ortho layer to compare against — THIS page (no `models` prop, ever) is
  // that reference. Gated out of production bundles.
  useEffect(() => {
    if (process.env.NODE_ENV === "production") return;
    (window as unknown as { __layerViewerHandle?: LayerViewerHandle | null }).__layerViewerHandle =
      viewerRef.current;
  });

  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col gap-8 px-4 py-6 sm:px-8 sm:py-8">
      <ComponentShowcase
        category={CATALOG_BY_SLUG["layer-viewer"].category}
        dataBadge={CATALOG_BY_SLUG["layer-viewer"].dataBadge}
        controlsHint={CATALOG_BY_SLUG["layer-viewer"].controlsHint}
        install={CATALOG_BY_SLUG["layer-viewer"].installCmd}
        componentPath={CATALOG_BY_SLUG["layer-viewer"].componentPath}
        docHref={CATALOG_BY_SLUG["layer-viewer"].docHref}
        title="LayerViewer"
        description="Toggleable, opacity-controlled georeferenced overlays draped on a satellite base map — plus click-to-measure, point/line/polygon annotation, a two-layer compare swipe, and a manual GPS-drift alignment nudge."
        demo={
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Compare or align tool">
                {(["compare", "align"] as const).map((tool) => (
                  <button
                    key={tool}
                    type="button"
                    onClick={() => setExtraTool((prev) => (prev === tool ? "none" : tool))}
                    aria-pressed={extraTool === tool}
                    className={`min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                      extraTool === tool
                        ? "border-accent-solid bg-accent-solid text-white"
                        : "border-border bg-surface-raised text-foreground hover:border-accent hover:text-accent"
                    }`}
                  >
                    {tool === "compare" ? "Swipe Compare" : "GPS Align"}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setLayersOpen((open) => !open)}
                  aria-expanded={layersOpen}
                  className="min-h-[36px] rounded-lg border border-border bg-surface-raised px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  Layers{layers.length > 0 ? ` (${layers.length})` : ""} · {layersOpen ? "Hide" : "Show"}
                </button>
              </div>
              <button
                type="button"
                onClick={() => viewerRef.current?.toggleFullscreen()}
                aria-pressed={isFullscreen}
                className="min-h-[36px] shrink-0 rounded-lg border border-border bg-surface-raised px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                {isFullscreen ? "Exit fullscreen" : "Fullscreen"}
              </button>
            </div>
            <div className="relative h-[380px] w-full max-w-full overflow-hidden rounded-xl border border-border bg-background sm:h-[480px]">
              <LayerViewer
                ref={viewerRef}
                manifest={withBasePath("/layer-viewer-samples/2806-prado/layers.json")}
                onLayersChange={setLayers}
                onFullscreenChange={setIsFullscreen}
              />
              {extraTool === "compare" && (
                <CompareSwipe viewerRef={viewerRef} layers={layers} layerA="ortho" layerB="hillshade" />
              )}
              {extraTool === "align" && <AlignControl viewerRef={viewerRef} layers={layers} />}
              {layersOpen && (
                <div className="pointer-events-auto absolute right-3 top-3">
                  <LayerControl
                    layers={layers}
                    onToggle={(id, toggle) => viewerRef.current?.toggleLayer(id, toggle)}
                    onOpacityChange={(id, opacity) => viewerRef.current?.setOpacity(id, opacity)}
                  />
                </div>
              )}
            </div>
          </div>
        }
        code={USAGE_CODE}
      />
    </main>
  );
}
