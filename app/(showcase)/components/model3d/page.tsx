"use client";

import dynamic from "next/dynamic";
import { ComponentShowcase, LazyViewerGate } from "@/components/showcase";
import { withBasePath } from "@/lib/base-path";
import { CATALOG_BY_SLUG } from "@/lib/component-catalog";

const Model3D = dynamic(() => import("@/components/Model3D").then((mod) => mod.Model3D), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-background p-6 text-center">
      <div className="h-6 w-6 rounded-full border-2 border-accent border-t-transparent motion-safe:animate-spin" />
      <p className="text-xs font-medium text-muted">Loading Three.js &amp; photogrammetry mesh…</p>
    </div>
  ),
});

const USAGE_CODE = `import { Model3D } from "@/components/Model3D";

<Model3D
  model={{
    id: "prado",
    url: "/model3d-samples/prado/model.glb",
    title: "2806 Prado (real photogrammetry mesh)",
    fixWinding: true,
    terrainUrl: "/model3d-samples/prado/terrain.glb",
  }}
/>`;

const META = CATALOG_BY_SLUG["model3d"];

export default function Model3DShowcasePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col gap-8 px-4 py-6 sm:px-8 sm:py-8">
      <ComponentShowcase
        title="Model3D"
        description={META.description}
        category={META.category}
        dataBadge={META.dataBadge}
        controlsHint={META.controlsHint}
        install={META.installCmd}
        componentPath={META.componentPath}
        docHref={META.docHref}
        demo={
          <div className="h-[380px] w-full max-w-full overflow-hidden rounded-xl border border-border bg-background sm:h-[480px]">
            <LazyViewerGate
              title="2806 Prado — Photogrammetry Mesh + DSM Terrain"
              subtitle="Real OpenDroneMap textured mesh composited over a DSM terrain floor with interactive orbit and two-point distance measurement."
              stats={["~10.4 MB GLB", "WebGL / R3F", "Orbit + Measure"]}
              launchLabel="Launch 3D Mesh Viewer"
              variant="mesh"
            >
              {() => (
                <Model3D
                  model={{
                    id: "prado",
                    url: withBasePath("/model3d-samples/prado/model.glb"),
                    title: "2806 Prado (real photogrammetry mesh)",
                    fixWinding: true,
                    terrainUrl: withBasePath("/model3d-samples/prado/terrain.glb"),
                  }}
                />
              )}
            </LazyViewerGate>
          </div>
        }
        code={USAGE_CODE}
      />
    </main>
  );
}
