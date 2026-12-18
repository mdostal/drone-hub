import Link from "next/link";
import { ComponentShowcase } from "@/components/showcase";
import { CATALOG_BY_SLUG } from "@/lib/component-catalog";
import { VoxelTerrainGate } from "./VoxelTerrainGate";

const USAGE_CODE = `import { VoxelTerrain, VoxelStructure } from "@/components/VoxelTerrain";
import sampleGrid from "@/public/minecraft-samples/2806-prado/heightmap.json";

<VoxelTerrain grid={sampleGrid}>
  <VoxelStructure grid={sampleGrid} gridX={16} gridZ={16} />
</VoxelTerrain>`;

const META = CATALOG_BY_SLUG["voxel-terrain"];

export default function VoxelTerrainShowcasePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col gap-8 px-4 py-6 sm:px-8 sm:py-8">
      <ComponentShowcase
        title="VoxelTerrain"
        description="Blocky, Minecraft-style terrain renderer — a VoxelGrid of stacked, height-banded cubes, orbit-controllable. Two real samples: 2806 Prado (structure resting on terrain) and Wilson Mountain, Sedona AZ (real USGS 3DEP elevation, land only)."
        category={META.category}
        dataBadge={META.dataBadge}
        controlsHint={META.controlsHint}
        install={META.installCmd}
        componentPath={META.componentPath}
        docHref={META.docHref}
        demo={
          <div className="flex flex-col gap-3">
            <div className="h-[380px] w-full max-w-full overflow-hidden rounded-xl border border-border bg-background sm:h-[480px]">
              <VoxelTerrainGate />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Link
                href="/api/minecraft-export?slug=2806-prado"
                download
                className="inline-flex min-h-[44px] w-fit items-center gap-2 rounded-xl border border-accent-solid bg-accent-solid px-4 py-2 text-sm font-semibold text-white transition hover:border-accent-dark hover:bg-accent-dark"
              >
                Download for Minecraft (.schem)
              </Link>
              <Link href="/docs/components/minecraft-export" className="text-xs font-medium text-accent hover:underline">
                About Sponge Schematic export →
              </Link>
            </div>
          </div>
        }
        code={USAGE_CODE}
      />
    </main>
  );
}
