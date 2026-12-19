"use client";

import dynamic from "next/dynamic";
import { LazyViewerGate } from "@/components/showcase";

const VoxelTerrainDemo = dynamic(() => import("./VoxelTerrainDemo"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-background p-6 text-center">
      <div className="h-6 w-6 rounded-full border-2 border-accent border-t-transparent motion-safe:animate-spin" />
      <p className="text-xs font-medium text-muted">Loading voxel terrain engine…</p>
    </div>
  ),
});

export function VoxelTerrainGate() {
  return (
    <LazyViewerGate
      title="VoxelTerrain — 2806 Prado & Wilson Mountain (Sedona, AZ)"
      subtitle="Switch between a structure-on-terrain heightmap and 870m of real USGS 3DEP relief rendered as instanced Minecraft-style blocks."
      stats={["Instanced WebGL", "2 Real Samples", ".schem Export"]}
      launchLabel="Launch 3D Voxel Viewer"
      variant="voxel"
    >
      {() => <VoxelTerrainDemo />}
    </LazyViewerGate>
  );
}
